import os
import chromadb
from chromadb.utils import embedding_functions

DOCS_PATH = os.path.join(os.path.dirname(__file__), "../documents")
STORE_PATH = os.path.join(os.path.dirname(__file__), "../vectorstore")

client = chromadb.PersistentClient(path=STORE_PATH)

embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

collection = client.get_or_create_collection(
    name="credit_docs",
    embedding_function=embedding_function
)

for filename in os.listdir(DOCS_PATH):
    path = os.path.join(DOCS_PATH, filename)

    with open(path, "r", encoding="utf-8") as f:
        text = f.read()

    collection.add(
        documents=[text],
        ids=[filename],
        metadatas=[{"source": filename}]
    )

print("Documents embedded successfully")