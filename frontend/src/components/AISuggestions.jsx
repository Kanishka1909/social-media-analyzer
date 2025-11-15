import React from "react";

export default function AISuggestions({ data }) {
  if (!data) return <div style={{color:"var(--muted)"}}>No AI data</div>;

  // The backend returns a structured object or raw string; handle both
  const { improvedCaption, hashtags, rewrite, summary, cta, raw, aiSuggestions } = data;

  // aiSuggestions is included in earlier simpler flow — present if available
  if (aiSuggestions) {
    return (
      <div className="ai-box">
        <div className="ai-output">{aiSuggestions}</div>
        <div className="actions">
          <button className="btn" onClick={() => navigator.clipboard.writeText(aiSuggestions)}>Copy AI</button>
        </div>
      </div>
    );
  }

  // try structured suggestion display
  return (
    <div className="ai-box">
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button className="pill" onClick={() => navigator.clipboard.writeText(improvedCaption || "")}>Copy Caption</button>
        <button className="pill" onClick={() => navigator.clipboard.writeText((hashtags || []).map(h=>`#${h}`).join(" "))}>Copy Hashtags</button>
      </div>

      <div style={{marginTop:8}} className="ai-output">
        <div><strong>Improved Caption:</strong> {improvedCaption || "—"}</div>
        <div style={{marginTop:8}}><strong>Rewrite:</strong> {rewrite || "—"}</div>
        <div style={{marginTop:8}}><strong>Summary:</strong> {summary || "—"}</div>
        <div style={{marginTop:8}}><strong>CTA:</strong> {cta || "—"}</div>
      </div>

      <div className="actions" style={{marginTop:8}}>
        <button className="btn" onClick={() => navigator.clipboard.writeText(JSON.stringify(data))}>Copy All</button>
      </div>

      {raw && (
        <details style={{marginTop:8}}>
          <summary>Raw AI output</summary>
          <pre style={{maxHeight:200,overflow:"auto"}}>{raw}</pre>
        </details>
      )}
    </div>
  );
}
