import chromadb

client = chromadb.PersistentClient(
    path="chroma_db"
)

collection = client.get_or_create_collection(
    name="documents"
)


def store_chunks(
    user_id,
    document_id,
    chunks
):

    for index, chunk in enumerate(chunks):

        collection.add(

            documents=[chunk],

            ids=[
                f"{document_id}_{index}"
            ],

            metadatas=[
                {
                    "user_id": user_id,
                    "document_id": document_id
                }
            ]

        )


def search_chunks(
    question,
    user_id,
    n_results=3
):

    results = collection.query(

        query_texts=[question],

        n_results=n_results,

        where={
            "user_id": user_id
        }

    )

    print(results)

    return results["documents"][0]