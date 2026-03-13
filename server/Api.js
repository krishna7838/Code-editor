const express = require("express");
const path = require("path");
const bodyP = require("body-parser");
const compiler = require("compilex");
const cors = require("cors");

const app = express();
const options = { stats: true };
compiler.init(options);

// ✅ Middleware
app.use(cors()); // <-- IMPORTANT FIX: allow frontend access
app.use(bodyP.json());

// ✅ Serve compiler static files (if needed)
app.use(
  "/codemirror-5.65.20",
  express.static(path.join(__dirname, "../public/compiler/codemirror-5.65.20"))
);
app.use(
  "/temp",
  express.static(path.join(__dirname, "../public/compiler/temp"))
);

// ✅ Main route
app.get("/", (req, res) => {
  const filePath = path.join(__dirname, "../public/compiler/index.html");
  res.sendFile(filePath);
});

// ✅ Compile API java and python api fo execing the code
app.post("/compile", (req, res) => {
  const { code, input, lang } = req.body;
  console.log("📦 Compile request:", { lang, codeSnippet: code.slice(0, 50) });

  try {
    const envData = { OS: "windows" };

    if (lang === "Java") {
      if (!input) {
        compiler.compileJava(envData, code, (data) => {
          console.log(" Java Output:", data);
          res.send(data.output ? data : { output: data.error || "error" });
        });
      } else {
        compiler.compileJavaWithInput(envData, code, input, (data) => {
          console.log(" Java Output (with input):", data);
          res.send(data.output ? data : { output: data.error || "error" });
        });
      }
    } else if (lang === "Python") {
      if (!input) {
        compiler.compilePython(envData, code, (data) => {
          console.log(" Python Output:", data);
          res.send(data.output ? data : { output: data.error || "error" });
        });
      } else {
        compiler.compilePythonWithInput(envData, code, input, (data) => {
          console.log(" Python Output (with input):", data);
          res.send(data.output ? data : { output: data.error || "error" });
        });
      }
    } else {
      res.send({ output: "Unsupported language" });
    }
  } catch (err) {
    console.error("❌ Compilation error:", err);
    res.status(500).send({ output: "Server error — check backend" });
  }
});

// ✅ Start server
app.listen(8000, () => {
  console.log("✅ Server running at http://localhost:8000");
});
