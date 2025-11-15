import React from "react";
import { downloadTextAsTxt, downloadTextAsPdf } from "../utils/download";
import AISuggestions from "./AISuggestions";

export default function ResultCard({ result, ai, section }) {
  if (!result) return null;
  const { text = "", analysis = {}, fileUrl } = result;

  return (
    <div className="grid">
      <div className="card">
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:8}}>
          <div>
            <h2 style={{margin:0}}>Extracted Text</h2>
            <div style={{color:"var(--muted)", fontSize:13}}>Raw text extracted from the file</div>
          </div>

          <div style={{display:"flex", gap:8}}>
            <button className="ghost" onClick={() => navigator.clipboard.writeText(text || "")}>Copy</button>
            <button className="ghost" onClick={() => downloadTextAsTxt("extracted.txt", text)}>Download .txt</button>
            <button className="btn" onClick={() => downloadTextAsPdf("extracted.pdf", text)}>Download PDF</button>
          </div>
        </div>

        <div style={{marginTop:12}} className="text-box">
          {text || "— no text extracted —"}
        </div>

        {fileUrl && (
          <div style={{marginTop:12}}>
            <div style={{color:"var(--muted)", fontSize:13}}>Preview</div>
            <img src={fileUrl} alt="uploaded preview" style={{maxHeight:160, borderRadius:8, marginTop:8}} />
          </div>
        )}
      </div>

      <aside className="card">
        <h3 style={{margin:0}}>Text Stats</h3>
        <div style={{color:"var(--muted)", marginTop:6, fontSize:13}}>Quick engagement stats</div>

        <div className="stats" style={{marginTop:12}}>
          <div className="stat-row">
            <div className="pill">Words: {analysis.wordCount}</div>
            <div className="pill">Hashtags: {analysis.hashtags}</div>
            <div className="pill">Mentions: {analysis.mentions}</div>
            <div className="pill">Emoji: {analysis.emoji}</div>
          </div>

          <div style={{marginTop:10}}>
            <h4 style={{margin:"8px 0 6px 0"}}>Suggestions</h4>
            <ul style={{color:"var(--muted)", fontSize:13, lineHeight:1.6}}>
              {(analysis.suggestions || []).map((s,i)=> <li key={i}>{s}</li>)}
            </ul>
          </div>

          <div style={{marginTop:12}}>
            <h4 style={{margin:"8px 0 6px 0"}}>Engagement Score</h4>
            <div style={{fontSize:28,fontWeight:700,color:"#cbe7ff"}}>{analysis.score || 0}/100</div>
          </div>

          <div style={{marginTop:12}} className="actions">
            <button className="btn" onClick={() => navigator.clipboard.writeText(JSON.stringify(analysis, null, 2))}>Copy JSON</button>
            <button className="ghost" onClick={() => alert("Export to CSV not implemented — quick copy JSON instead.")}>Export CSV</button>
          </div>
        </div>

        <div style={{height:10}} />
        <h4 style={{marginTop:10}}>AI Suggestions</h4>
        <div style={{marginTop:8}}>
          <AISuggestions data={ai} />
        </div>
      </aside>
    </div>
  );
}
