from pypdf import PdfReader
from docx import Document


def extract_text(file_path):

    if file_path.endswith(".pdf"):
        reader = PdfReader(file_path)

        text = ""

        for page in reader.pages:
            text += page.extract_text() or ""

        return text

    elif file_path.endswith(".docx"):
        doc = Document(file_path)

        text = "\n".join(
            paragraph.text
            for paragraph in doc.paragraphs
        )

        return text

    elif file_path.endswith(".txt"):
        with open(
            file_path,
            "r",
            encoding="utf-8"
        ) as file:
            return file.read()

    return ""
def chunk_text(
    text,
    chunk_size=500
):

    chunks = []

    for i in range(
        0,
        len(text),
        chunk_size
    ):
        chunks.append(
            text[i:i + chunk_size]
        )

    return chunks