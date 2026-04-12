from src.retriever import get_relevant_chunks

def build_context(question, applicant_data):
    docs = get_relevant_chunks(question)

    doc_text = "\n\n".join([
        f"[{d['source']}]: {d['text']}"
        for d in docs
    ])

    return f"""
Applicant Details:
{applicant_data}

Relevant Policies:
{doc_text}
"""