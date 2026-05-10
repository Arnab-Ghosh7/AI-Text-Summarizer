"use client";

import { useState } from "react";

export default function Home() {
  const [inputType, setInputType] = useState<"text" | "file">("text");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE_URL = process.env.NODE_ENV === "production" 
    ? "https://ai-text-summarizer-et7c.onrender.com" 
    : "http://localhost:8000";

  const handleSummarize = async () => {
    setLoading(true);
    setError("");
    setSummary("");

    try {
      let response;
      if (inputType === "text") {
        if (!text.trim()) {
          throw new Error("Please enter some text to summarize.");
        }
        response = await fetch(`${API_BASE_URL}/api/summarize/text`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        });
      } else {
        if (!file) {
          throw new Error("Please select a PDF file to summarize.");
        }
        const formData = new FormData();
        formData.append("file", file);
        response = await fetch(`${API_BASE_URL}/api/summarize/file`, {
          method: "POST",
          body: formData,
        });
      }

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.detail || "An error occurred during summarization.");
      }

      setSummary(data.summary);
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="z-10 w-full max-w-4xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Text Summarizer
          </h1>
          <p className="text-slate-400 text-lg">Extract meaningful insights from your text and PDF documents instantly.</p>
        </div>

        <div className="flex bg-slate-800/50 p-1 rounded-lg mb-8 max-w-md mx-auto">
          <button
            className={`flex-1 py-2 rounded-md font-medium transition-all ${
              inputType === "text" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
            onClick={() => setInputType("text")}
          >
            Text Input
          </button>
          <button
            className={`flex-1 py-2 rounded-md font-medium transition-all ${
              inputType === "file" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
            onClick={() => setInputType("file")}
          >
            PDF Upload
          </button>
        </div>

        <div className="mb-8">
          {inputType === "text" ? (
            <textarea
              className="w-full h-48 bg-slate-950/50 border border-slate-700 rounded-xl p-4 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-500 resize-none"
              placeholder="Paste your long text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <div className="w-full h-48 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center bg-slate-950/30 hover:bg-slate-900/50 transition-all group">
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                id="file-upload"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center justify-center w-full h-full"
              >
                <div className="w-16 h-16 mb-4 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                  </svg>
                </div>
                <span className="text-lg font-medium text-slate-300">
                  {file ? file.name : "Click or drag to upload PDF"}
                </span>
                <span className="text-sm text-slate-500 mt-2">Maximum file size: 10MB</span>
              </label>
            </div>
          )}
        </div>

        <div className="flex justify-center mb-10">
          <button
            onClick={handleSummarize}
            disabled={loading}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing with AI...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span>Generate Summary</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 mb-8 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 flex items-start">
            <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <p>{error}</p>
          </div>
        )}

        {summary && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 text-slate-200 flex items-center">
              <svg className="w-6 h-6 mr-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              AI Summary
            </h2>
            <div className="bg-slate-950/60 border border-slate-700/50 rounded-xl p-6 shadow-inner text-slate-300 leading-relaxed whitespace-pre-wrap">
              {summary}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
