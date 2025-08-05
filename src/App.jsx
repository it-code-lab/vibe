import { useState } from "react";
import axios from "axios";
import ReactMarkdown from 'react-markdown';
import './App.css';


function App() {
  const [file, setFile] = useState(null);
  const [readme, setReadme] = useState("");

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:8000/analyze/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setReadme(res.data.readme);
    } catch (err) {
      console.error("Error uploading file:", err);
      alert("Failed to generate documentation.");
    }
  };

  const downloadReadme = () => {
  const blob = new Blob([readme], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'README.md';
  a.click();
  URL.revokeObjectURL(url);
};

  return (

    <div className="App">
      <h1>ReadmeBoost</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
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
