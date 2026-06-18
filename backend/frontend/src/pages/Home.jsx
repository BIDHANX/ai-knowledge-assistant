import Layout from "../components/Layout";

function Home() {
  return (
    <Layout>
      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
        }}
      >
        <h1>AI Knowledge Assistant</h1>

        <h3>
          Upload documents, search information,
          and chat with your AI assistant.
        </h3>

        <br />

        <p>🚀 FastAPI Backend</p>

        <p>⚛️ React Frontend</p>

        <p>🧠 Gemini AI</p>

        <p>📚 ChromaDB Vector Database</p>

        <p>📄 PDF & DOCX Support</p>
      </div>
    </Layout>
  );
}

export default Home;