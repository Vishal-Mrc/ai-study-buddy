import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard({ onLogout }) {
  const [prompt, setPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [answer, setAnswer] = useState("");
  const navigate = useNavigate();

  const askAI = async () => {
    if (!prompt.trim()) return;

    const updatedHistory = [
      ...chatHistory,
      { role: "user", content: prompt }
    ];

    try {
      const res = await fetch("https://ai-study-buddy-backend-783181616350.us-central1.run.app/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedHistory }),
      });

      const data = await res.json();
      const aiReply = data.answer || "No response received.";

      setChatHistory([
        ...updatedHistory,
        { role: "assistant", content: aiReply }
      ]);
      setAnswer(aiReply);
      setPrompt("");
    } catch {
      setAnswer("Error: Unable to reach the server.");
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <img src="/logo.jpg" alt="Logo" className="dashboard-logo" />
        <h1>A.I Study Buddy</h1>
        <p className="tagline">Your personalized learning assistant</p>
      </header>

      <main className="dashboard-main">
        {/* AI Q&A Section */}
        <section className="ai-section">
          <h2>Give it a Try!</h2>
          <textarea
            className="prompt-box"
            placeholder="Ask your AI anything..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button className="ask-button" onClick={askAI}>
            Ask A.I
          </button>

          {chatHistory.length > 0 && (
            <div className="response-box">
              <h3>Conversation</h3>
              {chatHistory.map((msg, index) => (
                <p key={index} className={msg.role}>
                  <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.content}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* Navigation to PDF Upload Page */}
        <section className="upload-nav-section">
          <h2>Need Flashcards or a Mock Exam?</h2>
          <p>Upload a PDF to generate study materials.</p>
          <button
            className="ask-button"
            onClick={() => navigate("/upload")}
          >
            Go to PDF Upload
          </button>
        </section>
      </main>

      <footer className="dashboard-footer">
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </footer>
    </div>
  );
}
