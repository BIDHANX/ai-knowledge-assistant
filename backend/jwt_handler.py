import os
from dotenv import load_dotenv
from datetime import datetime, timedelta

from jose import JWTError, jwt

# Secret key for signing JWTs
SECRET_KEY = os.getenv("JWT_SECRET_KEY")
# Algorithm used to sign the token
ALGORITHM = "HS256"

# Token expires after 60 minutes
ACCESS_TOKEN_EXPIRE_MINUTES = 60


def create_access_token(data: dict):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update(
        {
            "exp": expire
        }
    )

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt
def verify_token(token: str):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        email = payload.get("sub")

        if email is None:
            return None

        return email

    except JWTError:

        return None