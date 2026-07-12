from langchain_community.document_loaders import PyPDFLoader
import os

def load_pdf(pdf_path):
    """
    Load a PDF and return LangChain Documents.
    """

    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"{pdf_path} not found.")

    loader = PyPDFLoader(pdf_path)
    documents = loader.load()

    return documents