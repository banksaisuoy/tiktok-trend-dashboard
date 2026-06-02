"use client"

import { useState } from "react"
import { ProductTrendGroup } from "./ProductTrendGroup"
import { UgcAnalysisGroup } from "./UgcAnalysisGroup"
import { HistoryGroup } from "./HistoryGroup"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Loader2 } from "lucide-react"

export function Dashboard() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)

  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: url })
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || "Analysis failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 space-y-10 p-4 md:p-8 pt-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 drop-shadow-sm">
            TikTok Product Analytics
          </h2>
          <p className="text-slate-400 mt-2 font-medium">Real-time TikTok Trending Products & UGC Insights</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-md rounded-full px-6 transition-all duration-300">
            อัปเดตข้อมูล
          </Button>
        </div>
      </div>

      <div className="flex w-full max-w-2xl items-center space-x-3 bg-black/40 backdrop-blur-xl p-3 border border-white/10 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]">
        <Input 
          type="url" 
          placeholder="ใส่ URL ของ TikTok หรือ Keyword..." 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-transparent border-none text-white focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
        />
        <Button onClick={handleAnalyze} disabled={loading} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl px-8 shadow-lg shadow-purple-500/25 transition-all duration-300 hover:scale-105">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Search className="mr-2 h-5 w-5" />}
          {loading ? "กำลังวิเคราะห์..." : "วิเคราะห์"}
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        <ProductTrendGroup data={result} />
        <UgcAnalysisGroup data={result} />
        <HistoryGroup />
      </div>
    </div>
  )
}
