from langchain_chroma import Chroma

def get_retriever(embedding_model):
    vector_db = Chroma(
        persist_directory="vector_store",
        embedding_function=embedding_model
    )

    return vector_db.as_retriever(
        search_kwargs={"k": 2}
    )