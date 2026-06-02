import { useRef, useCallback } from "react";
import { formatBytes } from "../utils.js";

export default function UploadStage({
  file, setFile, numQ, setNumQ, error, loading, onGenerate,
}) {
  const fileInputRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    const isValidType =
      f.type.startsWith("text/") ||
      f.type === "application/pdf" ||
      f.type === "application/msword" ||
      f.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      f.name.match(/\.(txt|md|pdf|doc|docx)$/i);

    if (!isValidType) {
      // bubble error up via onGenerate's error handler — simpler than a separate prop
      alert("Please upload a .txt, .md, .pdf, or .doc/.docx file.");
      return;
    }
    setFile(f);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  }, []);

  if (loading) {
    return (
      <div className="upload-card">
        <div className="loading-wrap">
          <div className="spinner" />
          <h3>Generating Questions...</h3>
          <p>Analysing your {file?.name} and crafting {numQ} questions from it</p>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-card">
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.md,.pdf,.doc,.docx"
        style={{ display: "none" }}
        onChange={(e) => handleFile(e.target.files[0])}
      />

      <div
        className="drop-zone"
        onClick={() => fileInputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add("dragging"); }}
        onDragLeave={(e) => e.currentTarget.classList.remove("dragging")}
        onDrop={(e) => { e.currentTarget.classList.remove("dragging"); onDrop(e); }}
      >
        <div className="drop-icon">📄</div>
        <h3>Drop your study material here</h3>
        <p>Supports English &amp; বাংলা — questions generated only from your file</p>
        <button
          className="browse-btn"
          onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}
        >
          Browse Files
        </button>
        <div className="file-types">
          {[".TXT", ".MD", ".PDF", ".DOC", ".DOCX"].map((t) => (
            <span key={t} className="file-type-tag">{t}</span>
          ))}
        </div>
      </div>

      {file && (
        <div className="file-selected">
          <div className="file-icon">📝</div>
          <div className="file-info">
            <div className="file-name">{file.name}</div>
            <div className="file-size">{formatBytes(file.size)}</div>
          </div>
          <button className="remove-btn" onClick={() => setFile(null)}>✕</button>
        </div>
      )}

      <div className="options-row">
        <span className="options-label">Number of Questions:</span>
        <select
          className="num-select"
          value={numQ}
          onChange={(e) => setNumQ(+e.target.value)}
        >
          {[3, 5, 8, 10, 15].map((n) => (
            <option key={n} value={n}>{n} Questions</option>
          ))}
        </select>
      </div>

      {error && <div className="error-box">⚠ {error}</div>}

      <button className="generate-btn" disabled={!file} onClick={onGenerate}>
        <span>⚡</span> Generate Exam
      </button>

      <p className="hint-text">
        Questions generated strictly from your file content only · বাইরের কোনো তথ্য ব্যবহার করা হবে না
      </p>
    </div>
  );
}
