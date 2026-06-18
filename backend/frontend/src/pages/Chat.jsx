import { useState, useRef, useEffect } from "react";
import Layout from "../components/Layout";
import { chatWithAI } from "../services/api";
import "../styles/chat.css";

function Chat() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const askQuestion = async (e) => {

    e.preventDefault();

    if (!question.trim()) return;

    const userQuestion = question;

    // Show user's message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");

    setLoading(true);

    try {

      const response = await chatWithAI(userQuestion);

      // Get answer returned by backend
      const aiAnswer =
        response.data.answer || response.data.error;

      // Show AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiAnswer,
        },
      ]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Something went wrong.",
        },
      ]);

    }

    setLoading(false);

  };

  return (

    <Layout>

      <div className="chat-container">

        <h1>🤖 AI Knowledge Assistant</h1>

        <div className="chat-box">

          {messages.map((message, index) => (

            <div
              key={index}
              className={
                message.sender === "user"
                  ? "message-user"
                  : "message-ai"
              }
            >

              <strong>
                {message.sender === "user"
                  ? "You"
                  : "AI"}
              </strong>

              <br />

              {message.text}

            </div>

          ))}

          {loading && (

            <div className="message-ai">

              <strong>AI</strong>

              <br />

              Thinking...

            </div>

          )}

          <div ref={bottomRef}></div>

        </div>

        <form
          className="chat-input"
          onSubmit={askQuestion}
        >

          <textarea
            rows="3"
            placeholder="Ask anything..."
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <button
            className="btn-primary"
            type="submit"
          >
            Send
          </button>

        </form>

      </div>

    </Layout>

  );

}

export default Chat;