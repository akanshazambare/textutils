import React, { useState, useRef, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function TextForm({ heading, darkMode, searchTerm }) {
  const [text, setText] = useState("");
  const inputRef = useRef();
  const previewRef = useRef();

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charWithoutSpaces = text.replace(/\s/g, "").length;
  const minutes = (wordCount * 0.008).toFixed(2);

  // Highlight search term
  useEffect(() => {
    if (!searchTerm || !previewRef.current) return;

    const innerHTML = text.replace(
      new RegExp(`(${searchTerm})`, "gi"),
      `<mark>$1</mark>`
    );
    previewRef.current.innerHTML = innerHTML;

    const firstMark = previewRef.current.querySelector("mark");
    if (firstMark) {
      firstMark.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [searchTerm, text]);

  // Text manipulation handlers
  const handleUpperCase = () => setText(text.toUpperCase());
  const handleLowerCase = () => setText(text.toLowerCase());
  const handleClear = () => setText("");
  const handleExtraSpaces = () => setText(text.replace(/\s+/g, " ").trim());
  const handleCapitalize = () =>
    setText(text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase()));
  const handleSentenceCase = () =>
    setText(
      text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase())
    );
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    toast.success("Text copied to clipboard!");
  };
  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "textutils.txt";
    link.click();
  };
  const speak = () => {
    const msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(msg);
  };
  const handleFindReplace = () => {
    const find = prompt("Enter word to find:");
    const replace = prompt("Enter word to replace with:");
    if (find && replace !== null) {
      const regex = new RegExp(find, "gi"); // Case-insensitive
      const newText = text.replace(regex, replace);
      setText(newText);
      toast.success(`Replaced "${find}" with "${replace}"`);
    }
  };

  return (
    <>
      <h1>{heading}</h1>

      <textarea
        ref={inputRef}
        className="form-control"
        rows="6"
        value={text}
        onChange={e => setText(e.target.value)}
        style={{
          backgroundColor: darkMode ? "#212529" : "white",
          color: darkMode ? "white" : "black",
        }}
        placeholder="Enter your text here..."
      />

      {/* Buttons */}
      <div className="btn-toolbar my-3 flex-wrap">
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleUpperCase}>⬆ Uppercase</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleLowerCase}>⬇ Lowercase</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleClear}>✖ Clear</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleCopy}>📋 Copy</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleExtraSpaces}>🔹 Remove Spaces</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleCapitalize}>🅰 Capitalize</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleSentenceCase}>📝 Sentence Case</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleFindReplace}>🔍 Find & Replace</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={speak}>🔊 Speak</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={handleDownload}>⬇ Download</button>
        <button className={`btn mx-1 my-1 ${darkMode ? "btn-dark" : "btn-primary"}`} onClick={() => inputRef.current.focus()}>🎯 Focus</button>
      </div>

      {/* Text Summary & Preview */}
        <h2>Preview</h2>
      <div
        className="preview-container"
        style={{
          padding: "10px",
          border: "1px solid #ced4da",
          borderRadius: "5px",
          backgroundColor: darkMode ? "#343a40" : "#f8f9fa",
          color: darkMode ? "#f8f9fa" : "#212529",
          minHeight: "120px",
          whiteSpace: "pre-wrap",
        }}
        ref={previewRef}
      >
       {text.length === 0 ? <p className="empty-preview">Nothing to preview</p> : <p>{text}</p>}
      </div>
        <h2>Your Text Summary</h2>
<div
        className="preview-container"
        style={{
          padding: "10px",
          border: "1px solid #ced4da",
          borderRadius: "5px",
          backgroundColor: darkMode ? "#343a40" : "#f8f9fa",
          color: darkMode ? "#f8f9fa" : "#212529",
          minHeight: "120px",
          whiteSpace: "pre-wrap",
        }}
    
      >

        <p>{wordCount} words, {text.length} characters</p>
        <p>{charWithoutSpaces} characters (no spaces)</p>
        <p>{minutes} minutes to read</p>
      </div>
    

      <ToastContainer />
    </>
  );
}

export default TextForm;
