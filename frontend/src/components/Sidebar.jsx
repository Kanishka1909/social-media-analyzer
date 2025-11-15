import React from "react";

export default function Sidebar({ section, setSection }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">SM</div>
        <div>
          <div className="h1">Social Media Analyzer</div>
          <div className="hint">Upload • Extract • Improve</div>
        </div>
      </div>

      <nav className="nav" role="navigation" aria-label="Main">
        <button onClick={() => setSection("extracted")}>
          📄 Extracted Text
        </button>
        <button onClick={() => setSection("stats")}>
          📊 Text Stats
        </button>
        <button onClick={() => setSection("ai")}>
          🤖 AI Suggestions
        </button>
      </nav>

      <div style={{flex:1}} />

      <div style={{fontSize:12, color:"var(--muted)"}}>
        <div style={{marginBottom:6}}>Tips</div>
        <div>Use clear screenshots or digital PDFs for best results.</div>
      </div>
    </aside>
  );
}
