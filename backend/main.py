from fastapi import FastAPI
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from fastapi import HTTPException
from fastapi import UploadFile
from fastapi import File
from fastapi.middleware.cors import CORSMiddleware

import os

from sqlalchemy.orm import Session

from ai_utils import ask_gemini

from database import engine
from database import SessionLocal

from models import Base
from models import User
from models import Document

from schemas import UserRegister
from schemas import UserLogin
from schemas import ChatRequest

from auth import hash_password
from auth import verify_password
# from jwt_handler import create_access_token
from jwt_handler import (
    create_access_token,
    verify_token
)

from document_processor import extract_text
from document_processor import chunk_text

from vector_store import store_chunks
from vector_store import search_chunks

import google.generativeai as genai

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Knowledge Assistant"
)

app.add_middleware(
  
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
oauth2_scheme = OAuth2PasswordBearer(
tokenUrl="/auth/login"
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    email = verify_token(token)

    if email is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    user = db.query(User).filter(
        User.email == email
    ).first()

    if user is None:

        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user
@app.get("/")
def home():
    return {
        "message": "Backend is running successfully"
    }


@app.post("/auth/register")
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "User registered successfully"
    }


@app.post("/auth/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):
    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    if not verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    # Create JWT token
    access_token = create_access_token(
        data={
            "sub": db_user.email
        }
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer"
    }

@app.get("/me")
def get_me(
    current_user: User = Depends(get_current_user)
):
    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email
    }

@app.post("/documents/upload")
async def upload_document(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    os.makedirs("upload", exist_ok=True)

    file_path = f"upload/{file.filename}"

    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)

    document = Document(
        filename=file.filename,
        filepath=file_path,
        user_id=current_user.id

    )

    db.add(document)
    db.commit()
    db.refresh(document)

    # Extract text
    text = extract_text(file_path)

    # Chunk text
    chunks = chunk_text(text)

    # Store in ChromaDB
    store_chunks(
    current_user.id,
    document.id,
    chunks
)

    return {
        "message": "Document uploaded successfully",
        "filename": file.filename,
        "chunks_created": len(chunks)
    }


@app.get("/documents")
def get_documents(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    documents = db.query(Document).filter(
        Document.user_id == current_user.id
    ).all()

    return documents


@app.delete("/documents/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    if os.path.exists(document.filepath):
        os.remove(document.filepath)

    db.delete(document)
    db.commit()

    return {
        "message": "Document deleted successfully"
    }


@app.post("/chat")
def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user)
):

    # Search related document chunks
    results = search_chunks(
    request.question,
    current_user.id
)

    # Join all retrieved chunks into one context
    context = "\n\n".join(results)

    # Create prompt for Gemini
    prompt = f"""
You are an AI Knowledge Assistant.

Answer the user's question ONLY using the information provided below.

If the answer is not present in the context, say:

"I couldn't find that information in the uploaded documents."

Context:
{context}

Question:
{request.question}
"""

    try:

        answer = ask_gemini(prompt)

        return {
            "question": request.question,
            "answer": answer
        }

    except Exception as e:

        return {
            "error": str(e)
        }


@app.get("/models")
def list_models():
    models = []

    for model in genai.list_models():
        models.append(model.name)

    return models


@app.get("/test-ai")
def test_ai():
    try:
        answer = ask_gemini(
            "What is the capital of Nepal?"
        )

        return {
            "answer": answer
        }

    except Exception as e:
        return {
            "error": str(e)
        }