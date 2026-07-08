import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  async function reviewCode() {
    if (!code.trim()) {
      setReview("## ⚠️ Please paste some code first.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/ai/get-review",
        { code }
      );

      setReview(response.data);
    } catch (err) {
      console.error(err);
      setReview("## ❌ Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* LEFT PANEL */}

      <div className="left">

        {/* Editor Header */}

        <div className="editor-header">

          <div className="editor-dots">
            <span className="red"></span>
            <span className="yellow"></span>
            <span className="green"></span>
          </div>

          <div className="editor-title">
            AI Code Editor
          </div>

        </div>

        {/* Code Editor */}

        <div className="code">

          {code.trim() === "" && (
            <div className="editor-placeholder">

              <div className="placeholder-icon">
                {"</>"}
              </div>

              <h2>Paste Your Code</h2>

              <p>
                Paste your Java, Python, JavaScript, C++ or any source code
                here and let AI analyze bugs, optimize performance and suggest
                improvements.
              </p>

            </div>
          )}

          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              minimap: {
                enabled: false,
              },

              automaticLayout: true,

              fontSize: 15,

              fontFamily: "JetBrains Mono",

              wordWrap: "on",

              smoothScrolling: true,

              scrollBeyondLastLine: false,

              cursorBlinking: "smooth",

              cursorSmoothCaretAnimation: "on",

              renderLineHighlight: "all",

              roundedSelection: true,

              padding: {
                top: 20,
              },
            }}
          />

        </div>

        {/* Review Button */}

        <button
          className="review"
          onClick={reviewCode}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "🚀 Review Code"}
        </button>

      </div>

      {/* RIGHT PANEL */}

      <div className="right">

        <div className="review-header">

          <h2>🤖 AI Code Review</h2>

          <p>
            Get AI-powered suggestions, bug detection and optimization tips.
          </p>

        </div>

        <div className="review-content">

          {loading ? (

            <div className="loading">

              <div className="loader"></div>

              <h3>Analyzing your code...</h3>

            </div>

          ) : review ? (

            <ReactMarkdown>
              {review}
            </ReactMarkdown>

          ) : (

            <div className="empty-review">

              <div className="review-icon">
                🤖
              </div>

              <h3>No Review Yet</h3>

              <p>
                Paste your code on the left and click
                <strong> Review Code </strong>
                to get an AI-powered review.
              </p>

            </div>

          )}

        </div>

      </div>
    </main>
  );
}

export default App;