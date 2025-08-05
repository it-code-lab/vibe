import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [readme, setReadme] = useState("");
  const [repoUrl, setRepoUrl] = useState("");

  // const handleSubmit = async () => {
  //   const formData = new FormData();
  //   formData.append("file", file);

  //   try {
  //     const res = await axios.post("http://localhost:8000/analyze/", formData, {
  //       headers: { "Content-Type": "multipart/form-data" },
  //     });
  //     setReadme(res.data.readme);
  //   } catch (err) {
  //     console.error("Error uploading file:", err);
  //     alert("Failed to generate documentation.");
  //   }
  // };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      if (file) {
        formData.append("file", file);
      } else if (repoUrl) {
        formData.append("repo_url", repoUrl);
      } else {
        alert("Please select a file or enter a GitHub repo URL.");
        return;
      }

      const res = await axios.post("http://localhost:8000/analyze/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setReadme(res.data.readme);
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.response?.data?.detail || err.message));
    }
  };

  const downloadReadme = () => {
    const blob = new Blob([readme], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="App">
      <h1>ReadmeBoost</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <input
        type="text"
        placeholder="Paste GitHub repo URL"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        style={{
          width: "100%",
          margin: "12px 0",
          padding: "8px",
          fontSize: "1rem",
        }}
      />

      <button onClick={handleSubmit}>Generate Docs</button>

      {readme && (
        <>
          <div className="readme-preview">
            <ReactMarkdown>{readme}</ReactMarkdown>
          </div>
          <button onClick={downloadReadme}>Download README</button>
        </>
      )}
    </div>

    // <div className="App">
    //   <h1>📘 ReadmeBoost</h1>
    //   <input type="file" onChange={(e) => setFile(e.target.files[0])} />
    //   <button onClick={handleSubmit}>Generate Docs</button>
    //   <div className="readme-preview">
    //     <ReactMarkdown>{readme}</ReactMarkdown>
    //   </div>
    //   <button onClick={downloadReadme}>Download README</button>
    // </div>
  );
}

export default App;
