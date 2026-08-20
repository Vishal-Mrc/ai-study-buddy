import { useState } from "react";
import "./PdfUpload.css";; // Reuse your existing styles

export default function PdfUpload() {
  const [outputType, setOutputType] = useState("flashcards");
  const [flashcards, setFlashcards] = useState([]);
  const [exam, setExam] = useState([]);
  const [uploadMessage, setUploadMessage] = useState("");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("output_type", outputType);

    try {
      setUploadMessage("Processing PDF...");
      const res = await fetch("https://ai-study-buddy-backend-783181616350.us-central1.run.app/upload-pdf", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setFlashcards([]);
      setExam([]);
      setCurrentCardIndex(0);
      setFlipped(false);
      if (outputType === "flashcards" && data.flashcards) {
        setFlashcards(data.flashcards);
      } else if (outputType === "exam") {
  if (Array.isArray(data.exam) && data.exam.length > 0) {
    setExam(data.exam);
  } else {
    setUploadMessage("Failed to generate exam questions. Try another PDF.");
  }
}

      setUploadMessage("PDF processed successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      setUploadMessage("Failed to process PDF.");
    }
  };

  const nextCard = () => {
    setCurrentCardIndex((prev) => (prev + 1) % flashcards.length);
    setFlipped(false);
  };

  const prevCard = () => {
    setCurrentCardIndex((prev) =>
      prev === 0 ? flashcards.length - 1 : prev - 1
    );
    setFlipped(false);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <img src="/logo.jpg" alt="Logo" className="dashboard-logo" />
        <h1>PDF Learning Tools</h1>
        <p className="tagline">Generate flashcards or mock exams from your PDFs</p>
      </header>

      <main className="dashboard-main">
        <section className="upload-section">
          <h2>Upload a PDF</h2>
          <label htmlFor="pdf-upload" className="upload-label">
            Choose what to generate:
          </label>
          <div className="output-choice">
            <label>
              <input
                type="radio"
                name="outputType"
                value="flashcards"
                checked={outputType === "flashcards"}
                onChange={(e) => setOutputType(e.target.value)}
              />
              Flashcards
            </label>
            <label style={{ marginLeft: "20px" }}>
              <input
                type="radio"
                name="outputType"
                value="exam"
                checked={outputType === "exam"}
                onChange={(e) => setOutputType(e.target.value)}
              />
              Mock Exam
            </label>
          </div>
          <input
            type="file"
            id="pdf-upload"
            accept="application/pdf"
            onChange={handleFileUpload}
          />
          <p className="upload-message">{uploadMessage}</p>
        </section>

        {flashcards.length > 0 && outputType === "flashcards" && (
          <section className="flashcard-section">
            <h2>Flashcard {currentCardIndex + 1} of {flashcards.length}</h2>
            <div
              className={`flashcard ${flipped ? "flipped" : ""}`}
              onClick={() => setFlipped(!flipped)}
            >
              <div className="flashcard-inner">
                <div className="flashcard-front">
                  <p><strong>Q:</strong> {flashcards[currentCardIndex].question}</p>
                  <p className="flip-hint">Click to reveal answer</p>
                </div>
                <div className="flashcard-back">
                  <p><strong>A:</strong> {flashcards[currentCardIndex].answer}</p>
                  <p className="flip-hint">Click to go back</p>
                </div>
              </div>
            </div>
            <div className="flashcard-nav">
              <button onClick={prevCard} className="nav-button">Previous</button>
              <button onClick={nextCard} className="nav-button">Next</button>
            </div>
          </section>
        )}

        {exam.length > 0 && outputType === "exam" && (
          <section className="exam-section">
            <h2>Mock Exam</h2>
            <div className="response-box">
              <ol>
                {exam.map((q, index) => (
  <li key={index} style={{ marginBottom: "20px" }}>
    <p><strong>Q{index + 1}:</strong> {q.question}</p>
    <ul>
  {Array.isArray(q.options)
    ? q.options.map((opt, i) => <li key={i}>{opt}</li>)
    : <li>No options generated</li>}
</ul>

    <p><strong>Answer:</strong> {q.answer}</p>
  </li>
))}

              </ol>
            </div>
          </section>
        )}
      </main>

      <footer className="dashboard-footer">
        <button
          className="logout-button"
          onClick={() => (window.location.href = "/")}
        >
          Back to AI Chat
        </button>
      </footer>
    </div>
  );
}
