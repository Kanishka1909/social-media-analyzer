import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import Loader from "./Loader";
import { toast, ToastContainer } from "react-toastify";

export default function FileUpload({ setResult, setAI }) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [filename, setFilename] = useState(null);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles && acceptedFiles[0];
    if (!file) return;

    setResult(null);
    setAI(null);

    setFilename(file.name);
    if (file.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(file));
    } else setPreview(null);

    const form = new FormData();
    form.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/upload", form, { timeout: 120000 });
      setResult(res.data);

      // call AI only if text present
      if (res.data.text && res.data.text.trim().length > 0) {
        const aiRes = await axios.post("http://localhost:5000/ai", { text: res.data.text });
        setAI(aiRes.data);
      } else {
        setAI({ aiSuggestions: "No text for AI suggestions." });
      }

      toast.success("Processed");
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  }, [setResult, setAI]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { "image/*":[ ".png", ".jpg", ".jpeg" ], "application/pdf":[".pdf"] } });

  return (
    <div className="card upload-card">
      <div className={`dropzone ${isDragActive ? "drag" : ""}`} {...getRootProps()}>
        <input {...getInputProps()} />
        <div style={{fontSize:18, fontWeight:700, color:"#dff2ff"}}>Drag & drop a file</div>
        <div className="small">PDF (digital) or Screenshot (PNG/JPG)</div>
        <div className="small" style={{marginTop:8, color:"var(--muted)"}}>{filename || "No file selected"}</div>
      </div>

      {preview && <img className="preview-img" src={preview} alt="preview" />}

      {loading && <Loader />}

      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button className="btn" onClick={() => { document.querySelector('input[type="file"]').click(); }}>Choose file</button>
        <button className="ghost" onClick={() => { setPreview(null); setFilename(null); setResult(null); setAI(null); }}>Reset</button>
      </div>

      <ToastContainer theme="dark" position="bottom-right" autoClose={2000} />
    </div>
  );
}
