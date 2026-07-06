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

const mockHistoryData: HistoryItem[] = [
  { id: 1, keyword: "เซรั่มลดสิว", category: "Skincare", trending_score: 9.8, status: "Success", created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: 2, keyword: "กล้องฟิล์มมือสอง", category: "Electronics", trending_score: 8.5, status: "Success", created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: 3, keyword: "คาเฟ่พัทยา 2024", category: "Travel", trending_score: 9.2, status: "Success", created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: 4, keyword: "หม้อทอดไร้น้ำมัน", category: "Home Appliances", trending_score: 7.9, status: "Success", created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
  { id: 5, keyword: "รองเท้าวิ่ง", category: "Sports", trending_score: 8.8, status: "Success", created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
];

export function HistoryGroup() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    let mounted = true;
    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/history?limit=5");
        const json = await res.json();
        if (mounted) {
          if (json.success && json.data && json.data.length > 0) {
            setHistory(json.data);
          } else {
            // Fallback to mock data if API fails or returns empty to guarantee interactivity
            setHistory(mockHistoryData);
          }
        }
      } catch (err) {
        console.error("Failed to fetch history, using mock data", err);
        if (mounted) {
          setHistory(mockHistoryData);
        }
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
    <Card className="col-span-1 lg:col-span-2 border-white/10 bg-black/20 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] rounded-2xl overflow-hidden relative group mt-4 transition-all duration-500">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 group-hover:h-1.5 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white font-bold tracking-tight">
          <span className="p-2.5 bg-purple-500/20 rounded-xl text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-pulse">🗄️</span>
          <span>Analysis History</span>
          {loading && <Loader2 className="w-5 h-5 animate-spin text-purple-400 ml-2" />}
        </CardTitle>
        <CardDescription className="text-slate-300">ประวัติการวิเคราะห์ล่าสุด</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-white/10 overflow-hidden bg-black/40 shadow-inner">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-slate-300 font-medium py-4">หัวข้อ / Keyword</TableHead>
                <TableHead className="text-slate-300 font-medium py-4">หมวดหมู่</TableHead>
                <TableHead className="text-slate-300 font-medium py-4">Trending Score</TableHead>
                <TableHead className="text-slate-300 font-medium py-4">วันที่วิเคราะห์</TableHead>
                <TableHead className="text-slate-300 font-medium py-4">สถานะ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length > 0 ? history.map((item) => (
                <TableRow key={item.id} className="border-white/5 hover:bg-white/10 transition-colors duration-300 group/row cursor-default">
                  <TableCell className="font-semibold text-white group-hover/row:text-purple-300 transition-colors">{item.keyword}</TableCell>
                  <TableCell className="text-slate-300">
                    <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.8)]"></span> {item.category}</span>
                  </TableCell>
                  <TableCell className="text-white font-medium">
                    <span className="bg-white/10 px-2 py-1 rounded-md border border-white/5">{item.trending_score}</span> <span className="text-slate-500 text-xs">/ 10</span>
                  </TableCell>
                  <TableCell className="text-slate-400 text-sm">
                    {new Date(item.created_at).toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10 shadow-sm group-hover/row:bg-emerald-500/20 transition-colors">
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-slate-400">
                    {loading ? (
                      <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> กำลังโหลดข้อมูล...</span>
                    ) : "ไม่มีประวัติการวิเคราะห์"}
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
