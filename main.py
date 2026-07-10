from src.loaders.pdf_loader import load_pdf
from src.utils.text_splitter import split_documents
from src.embeddings.huggingface_embedding import get_embedding_model
from src.vector_store.chroma_store import create_vector_store
from src.retriever.retriever import get_retriever
from src.llm.ollama_llm import get_llm

# Load PDF
docs = load_pdf("data/python_notes (2).pdf")

# Split into chunks
chunks = split_documents(docs)

# Embedding model
embedding_model = get_embedding_model()

# Create Vector DB
create_vector_store(chunks, embedding_model)

# Retriever
retriever = get_retriever(embedding_model)

# LLM
llm = get_llm()

# Ask Question
query = input("Ask a Question: ")

# Retrieve Relevant Chunks
results = retriever.invoke(query)

context = "\n\n".join([doc.page_content for doc in results])

print("\nContext Ready:\n")
print(context)
prompt = f"""
You are a helpful AI assistant.

Answer the user's question ONLY using the context below.

Context:
{context}

Question:
{query}

Answer:
"""
response = llm.invoke(prompt)

print("\nAI Answer:\n")
print(response.content)

#print("\nRetrieved Context:\n")
#for doc in results:
#    print(doc.page_content)
#    print("-" * 50)