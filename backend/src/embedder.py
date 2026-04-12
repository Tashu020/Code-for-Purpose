import os
import chromadb
from chromadb.utils import embedding_functions
from pypdf import PdfReader

# Paths
BASE_DIR = os.path.dirname(__file__)
DOCS_PATH = os.path.join(BASE_DIR, "../documents")
STORE_PATH = os.path.join(BASE_DIR, "../vectorstore")

# Initialize ChromaDB
client = chromadb.PersistentClient(path=STORE_PATH)

embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

collection = client.get_or_create_collection(
    name="credit_docs",
    embedding_function=embedding_function
)


# -------------------------------
# SAFE DOCUMENT READER
# -------------------------------
def read_document(path):
    print(f"Reading: {path}")

    # TXT FILE
    if path.endswith(".txt"):
        try:
            with open(path, "r", encoding="utf-8") as f:
                return f.read()
        except UnicodeDecodeError:
            print("UTF-8 failed, using latin-1 fallback")
            with open(path, "r", encoding="latin-1") as f:
                return f.read()

    # PDF FILE
    elif path.endswith(".pdf"):
        reader = PdfReader(path)
        text = ""

        for page in reader.pages:
            try:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            except:
                continue

        return text

    # IGNORE OTHER FILES
    return ""


# -------------------------------
# CHUNK TEXT
# -------------------------------
def chunk_text(text, chunk_size=300):
    words = text.split()
    chunks = []

    for i in range(0, len(words), chunk_size):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)

    return chunks


# -------------------------------
# BUILD VECTOR STORE
# -------------------------------
def build_vectorstore():
    print("\nStarting embedding process...\n")

    # Clear old data (IMPORTANT)
    try:
        collection.delete(where={})
        print(" Old vectorstore cleared\n")
    except:
        pass

    # Only process valid files
    files = [
        f for f in os.listdir(DOCS_PATH)
        if f.endswith((".txt", ".pdf"))
    ]

    if not files:
        print(" No valid documents found in /documents")
        return

    for file in files:
        path = os.path.join(DOCS_PATH, file)

        text = read_document(path)

        if not text.strip():
            print(f"Skipping empty file: {file}")
            continue

        chunks = chunk_text(text)

        for i, chunk in enumerate(chunks):
            collection.add(
                documents=[chunk],
                ids=[f"{file}_{i}"],
                metadatas=[{"source": file}]
            )

        print(f"{file}: {len(chunks)} chunks added\n")

    print(" Embedding complete!")


# -------------------------------
# RUN SCRIPT
# -------------------------------
if __name__ == "__main__":
    build_vectorstore()