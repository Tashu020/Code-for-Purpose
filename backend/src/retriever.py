import os
import chromadb
from chromadb.utils import embedding_functions

STORE_PATH = os.path.join(os.path.dirname(__file__), "../vectorstore")

client = chromadb.PersistentClient(path=STORE_PATH)

embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

collection = client.get_or_create_collection(
    name="credit_docs",
    embedding_function=embedding_function
)

def get_relevant_chunks(question):
    results = collection.query(
        query_texts=[question],
        n_results=1
    )

    return results["documents"][0][0]