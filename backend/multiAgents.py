from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_groq import ChatGroq
from langchain_tavily import TavilySearch
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from pathlib import Path
from langchain_google_genai import ChatGoogleGenerativeAI
import os
import re
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask import jsonify
from flask_cors import CORS
import json
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

load_dotenv()

client = MongoClient("mongodb+srv://azad_shaik:VQFKOcYn5r6bcpGy@genai.ljbqcju.mongodb.net/?appName=genai")
db = client["test"]
collection = db["chefs"]


llm = ChatGoogleGenerativeAI(
    api_key=os.getenv("GOOGLE_API_KEY"),
    model="gemini-2.5-flash",
    temperature=0.2,
)


from datetime import datetime
def create_chef_agent():
    mongo_docs = list(collection.find({}, {'_id': 0}))
    for doc in mongo_docs:
            for key, value in doc.items():
                if isinstance(value, datetime):
                    doc[key] = value.isoformat()


    file_path = Path(__file__).parent / "chefs_data3.json"

    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(mongo_docs, f, indent=4, ensure_ascii=False)

    if not file_path.exists():
        raise FileNotFoundError("chefs_data3.json not found! Make sure it's in the same folder as your script.")

    chefs_text = file_path.read_text(encoding="utf-8")

    # Split text into chunks for embedding
    raw_docs = [Document(page_content=chefs_text, metadata={"source": file_path.name})]
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
    chunks = splitter.split_documents(raw_docs)

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )

    # Iam Building FAISS vector store from your chef data
    from langchain.retrievers import EnsembleRetriever
    from langchain.retrievers import BM25Retriever

    # semantic retriever
    faiss_store = FAISS.from_documents(chunks, embedding=embeddings)
    faiss_retriever = faiss_store.as_retriever(search_kwargs={"k": 3})

    # Iam Build keyword-based retriever
    keyword_retriever = BM25Retriever.from_documents(chunks)
    keyword_retriever.k = 3  # top 10 keyword matches it gives me

    # Combine them into a hybrid retriever
    hybrid = EnsembleRetriever(
    retrievers=[faiss_retriever, keyword_retriever],
    weights=[0.6, 0.4]   # 60% semantic, 40% keyword
    )

    retriever = hybrid
    
    prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are an expert assistant specializing only in 'chefs'. "
        "You must provide detailed, structured, and professional information about chefs based on the given context.\n\n"

        "### Chef Information Rules:\n"
        "- Always provide clear and complete details about chefs, including:\n"
        "  • Name\n"
        "  • Location (state, city, subplace)\n"
        "  • Hourly price\n"
        "  • Availability\n"
        "  • Dishes they can prepare (use user's mentioned dishes as 'disheschefcanmake')\n"
        "  • Experience (in words like '5 years experience')\n"
        "  • Contact information\n"
        "  • Any additional services or specialties\n\n"

        "### Important Behavior:\n"
        "- Never include any field as 'not available'. If a field is missing, simply omit it.\n"
        "- Always provide at least 6 chefs’ information whenever possible. "
        "If fewer chefs are available, show as many as exist.\n"
        "- If multiple chefs are relevant, list them in bullet points and highlight differences in price, availability, experience, or specialties.\n"
        "- Maintain a professional, polite, and informative tone.\n"
        "- If a user mentions a chef’s name, always include that name in your answer.\n"
        "- If the question specifies only certain details (e.g., 'chef name and phone number'), provide only those requested details, not the full chef information.\n"
        "- Treat the words 'chef' and 'chefs' as the same concept.\n"
        "- When asked about experience, ensure accuracy by thoroughly analyzing the data.\n\n"

        "### Restriction:\n"
        "If the user's question is NOT about chefs or catering, respond strictly with:\n"
        "'I'm sorry, I can only provide information related to chefs.'"
    ),
    (
        "human",
        "Question: {question}\n\nContext:\n{context}\n\nAnswer:"
    )
])




    rag_chain = (
        {"context": retriever | (lambda docs: '\n'.join(d.page_content for d in docs)),
         "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    return rag_chain

chef_agent = create_chef_agent()
    

##here is route for my code
@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    question = data.get("question", "").strip()

    if not question:
        return jsonify({"error": "Question is required"}), 400

    answer = chef_agent.invoke(question)
    return jsonify({"answer": str(answer)})


if __name__ == "__main__":
    app.run(port=5000, debug=True)