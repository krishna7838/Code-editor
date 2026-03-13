import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";

const Editor = () => {
  const [code, setCode] = useState("");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [language, setLanguage] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput("Running...");
    try {
      const res = await fetch("http://localhost:8000/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, input, lang: language }),
      });
      const data = await res.json();
      setOutput(data.output || "Error running code");
    } catch (err) {
      console.error("Error:", err);
      setOutput("Server error — check backend");
    }
    setIsRunning(false);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "10px",
        height: "100vh",
        width: "100%",
        margin: 0,
        padding: "10px",
        backgroundColor: "#1e1e1e",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Left Side — Code Editor */}
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "8px",
          }}
        >
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              background: "white",
              color: "black",
              border: "1px solid #444",
              width: "175px",
          
              cursor: "pointer",
              appearance: "none",
              
              
              padding: "4px 8px",
            }}
          >
            <option value="" disabled>Choose...</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
          </select>

          <button
            onClick={handleRun}
            disabled={isRunning}
            style={{
              backgroundColor: isRunning ? "#95a5a6" : "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "6px 14px",
              cursor: isRunning ? "not-allowed" : "pointer",
            }}
          >
            {isRunning ? "Running..." : "Run"}
          </button>
        </div>

        <div
          style={{
            flex: 1,
            overflow: "auto",
            border: "1px solid #333",
            borderRadius: "8px",
          }}
        >
          <CodeMirror
            value={code}
            height="100%"
            minHeight="100%"
            theme={dracula}
            extensions={[
              language === "Python"
                ? python()
                : language === "Java"
                ? java()
                : [],
            ]}
            onChange={(value) => setCode(value)}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLine: true,
              highlightActiveLineGutter: true,
            }}
          />
        </div>
      </div>

      {/* Right Side — Input & Output */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#252526",
          borderRadius: "8px",
          padding: "10px",
          height: "100%",
          overflow: "hidden",
        }}
      >
        <label style={{ marginBottom: "6px", fontWeight: "bold", color: "white", }}>Input</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter input here..."
          style={{
            flex: 1,
            marginBottom: "12px",
            backgroundColor: "white",
            color: "black",
            border: "1px solid #333",
            borderRadius: "6px",
            padding: "8px",
            resize: "none",
            minHeight: "30%",
          }}
        />

        <label style={{ marginBottom: "6px", fontWeight: "bold" , color: "white", }}>Output</label>
        <pre
          style={{
            flex: 1,
            backgroundColor: "white",
            color: "#2ecc71",
            border: "1px solid #333",
            borderRadius: "6px",
            padding: "8px",
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            minHeight: "30%",
          }}
        >
          {output}
        </pre>
      </div>
    </div>
  );
};

export default Editor;
