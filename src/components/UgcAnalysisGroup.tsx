import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function UgcAnalysisGroup({ data }: { data?: Record<string, unknown> }) {
  const isDataAvailable = data && data.keywords;
  
  return (
    <Card className="col-span-1 border-white/10 bg-black/20 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] rounded-2xl overflow-hidden relative group transition-all duration-500">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 group-hover:h-1.5 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white font-bold tracking-tight">
          <span className="p-2.5 bg-blue-500/20 rounded-xl text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-pulse">📊</span>
          <span>UGC Analysis</span>
        </CardTitle>
        <CardDescription className="text-slate-300">คอนเทนต์ผู้ใช้, Engagement รีวิว และพฤติกรรม</CardDescription>
      </CardHeader>
      <CardContent>
        {isDataAvailable ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)]">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover/stat:bg-blue-500/40 transition-all duration-500"></div>
                <p className="text-sm font-medium text-slate-300 relative z-10">Like-to-View Ratio</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative z-10 drop-shadow-sm">{((Number(data.likes) / (Number(data.views) || 1)) * 100).toFixed(1)}%</p>
                <p className="text-xs text-emerald-400 flex items-center relative z-10 font-medium">
                  <span className="mr-1 animate-bounce">↑</span> สูงกว่าค่าเฉลี่ย
                </p>
              </div>
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(16,185,129,0.15)]">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/20 rounded-full blur-xl group-hover/stat:bg-emerald-500/40 transition-all duration-500"></div>
                <p className="text-sm font-medium text-slate-300 relative z-10">Positive Sentiment</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 relative z-10 drop-shadow-sm">{String(data.positiveSentimentPercentage)}%</p>
                <p className="text-xs text-slate-400 relative z-10">จาก <span className="text-emerald-400">{String(data.comments)}</span> คอมเมนต์</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              <p className="text-sm font-medium text-white">UGC Keywords (คำที่พูดถึงบ่อย)</p>
              <div className="flex flex-wrap gap-2">
                {(data.keywords as string[]).map((kw: string, i: number) => (
                  <Badge key={i} variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/30 hover:border-blue-400 transition-all duration-300 py-1.5 px-3.5 cursor-default hover:scale-105 shadow-sm">
                    {kw.startsWith('#') ? kw : `#${kw}`}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)]">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover/stat:bg-blue-500/40 transition-all duration-500"></div>
                <p className="text-sm font-medium text-slate-300 relative z-10">Like-to-View Ratio</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative z-10 drop-shadow-sm">12.5%</p>
                <p className="text-xs text-emerald-400 flex items-center relative z-10 font-medium">
                  <span className="mr-1 animate-bounce">↑</span> สูงกว่าค่าเฉลี่ย
                </p>
              </div>
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(16,185,129,0.15)]">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/20 rounded-full blur-xl group-hover/stat:bg-emerald-500/40 transition-all duration-500"></div>
                <p className="text-sm font-medium text-slate-300 relative z-10">Positive Sentiment</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 relative z-10 drop-shadow-sm">85%</p>
                <p className="text-xs text-slate-400 relative z-10">จาก <span className="text-emerald-400">1,200</span> คอมเมนต์</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              <p className="text-sm font-medium text-white">UGC Keywords (คำที่พูดถึงบ่อย)</p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/30 hover:border-blue-400 transition-all duration-300 py-1.5 px-3.5 cursor-default hover:scale-105 shadow-sm">#ใช้ดีบอกต่อ</Badge>
                <Badge variant="outline" className="border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/30 hover:border-purple-400 transition-all duration-300 py-1.5 px-3.5 cursor-default hover:scale-105 shadow-sm">#คุ้มราคา</Badge>
                <Badge variant="outline" className="border-pink-500/30 bg-pink-500/10 text-pink-300 hover:bg-pink-500/30 hover:border-pink-400 transition-all duration-300 py-1.5 px-3.5 cursor-default hover:scale-105 shadow-sm">#ส่งไวมาก</Badge>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

