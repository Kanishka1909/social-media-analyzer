import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import ResultCard from "./components/ResultCard";

export default function App() {
  const [result, setResult] = useState(null);
  const [ai, setAI] = useState(null);
  const [section, setSection] = useState("extracted");

  return (
    <div className="min-h-screen bg-[#0D1117] text-gray-200 p-6">
      <header className="max-w-4xl mx-auto text-center my-10">
        <h1 className="text-5xl font-extrabold text-blue-400 drop-shadow-lg">
          Social Media Analyzer ⚡
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Upload → Extract Text → Get AI Suggestions
        </p>
      </header>

      <main className="max-w-4xl mx-auto space-y-8">
        <FileUpload setResult={setResult} setAI={setAI} />

        {/* Dropdown */}
        {(result || ai) && (
          <div className="bg-[#161B22] p-4 rounded-xl shadow-lg border border-gray-700">
            <label className="text-sm text-gray-400">Select Section</label>
            <select
              className="w-full mt-2 p-3 bg-[#0D1117] text-gray-200 border border-gray-600 rounded-lg"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="extracted">📄 Extracted Text</option>
              <option value="stats">📊 Text Stats</option>
              <option value="ai">🤖 AI Suggestions</option>
            </select>
          </div>
        )}

        {(result || ai) && (
          <ResultCard result={result} ai={ai} section={section} />
        )}
      </main>
    </div>
  );
}
