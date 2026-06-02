"use client";

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"

interface HistoryItem {
  id: number;
  keyword: string;
  category: string;
  trending_score: number;
  status: string;
  created_at: string;
}

export function HistoryGroup() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    let mounted = true;
    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/history?limit=5");
        const json = await res.json();
        if (mounted && json.success) {
          setHistory(json.data);
        }
      } catch (err) {
        console.error("Failed to fetch history", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 10000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <Card className="col-span-1 lg:col-span-2 border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden relative group mt-4">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:h-2 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white">
          <span className="p-2 bg-purple-500/20 rounded-lg text-purple-400">🗄️</span> 
          <span>Analysis History</span>
          {loading && <Loader2 className="w-5 h-5 animate-spin text-purple-400 ml-2" />}
        </CardTitle>
        <CardDescription className="text-slate-400">ประวัติการวิเคราะห์จากฐานข้อมูล (Supabase)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-white/10 overflow-hidden bg-black/20">
          <Table>
            <TableHeader className="bg-white/5 hover:bg-white/5">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-slate-300 font-medium">หัวข้อ / Keyword</TableHead>
                <TableHead className="text-slate-300 font-medium">หมวดหมู่</TableHead>
                <TableHead className="text-slate-300 font-medium">Trending Score</TableHead>
                <TableHead className="text-slate-300 font-medium">วันที่วิเคราะห์</TableHead>
                <TableHead className="text-slate-300 font-medium">สถานะ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length > 0 ? history.map((item) => (
                <TableRow key={item.id} className="border-white/5 hover:bg-white/5 transition-colors">
                  <TableCell className="font-semibold text-white">{item.keyword}</TableCell>
                  <TableCell className="text-slate-300">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-pink-500"></span> {item.category}</span>
                  </TableCell>
                  <TableCell className="text-white font-medium">{item.trending_score} <span className="text-slate-500">/ 10</span></TableCell>
                  <TableCell className="text-slate-400 text-sm">{new Date(item.created_at).toLocaleString('th-TH')}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-400">
                    {loading ? "กำลังโหลดข้อมูล..." : "ไม่มีประวัติการวิเคราะห์"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
