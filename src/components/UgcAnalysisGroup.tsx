import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function UgcAnalysisGroup({ data }: { data?: any }) {
  const isDataAvailable = data && data.keywords;
  
  return (
    <Card className="col-span-1 border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden relative group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:h-2 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white">
          <span className="p-2 bg-blue-500/20 rounded-lg text-blue-400">📊</span> 
          <span>UGC Analysis</span>
        </CardTitle>
        <CardDescription className="text-slate-400">คอนเทนต์ผู้ใช้, Engagement รีวิว และพฤติกรรม</CardDescription>
      </CardHeader>
      <CardContent>
        {isDataAvailable ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover/stat:bg-blue-500/40 transition-all"></div>
                <p className="text-sm font-medium text-slate-400 relative z-10">Like-to-View Ratio</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative z-10">{((data.likes / (data.views || 1)) * 100).toFixed(1)}%</p>
                <p className="text-xs text-emerald-400 flex items-center relative z-10">
                  <span className="mr-1">↑</span> สูงกว่าค่าเฉลี่ย
                </p>
              </div>
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/20 rounded-full blur-xl group-hover/stat:bg-emerald-500/40 transition-all"></div>
                <p className="text-sm font-medium text-slate-400 relative z-10">Positive Sentiment</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 relative z-10">{data.positiveSentimentPercentage}%</p>
                <p className="text-xs text-slate-400 relative z-10">จาก {data.comments} คอมเมนต์</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              <p className="text-sm font-medium text-white">UGC Keywords (คำที่พูดถึงบ่อย)</p>
              <div className="flex flex-wrap gap-2">
                {data.keywords.map((kw: string, i: number) => (
                  <Badge key={i} variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 transition-colors py-1 px-3">
                    {kw.startsWith('#') ? kw : `#${kw}`}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover/stat:bg-blue-500/40 transition-all"></div>
                <p className="text-sm font-medium text-slate-400 relative z-10">Like-to-View Ratio</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative z-10">12.5%</p>
                <p className="text-xs text-emerald-400 flex items-center relative z-10">
                  <span className="mr-1">↑</span> สูงกว่าค่าเฉลี่ย
                </p>
              </div>
              <div className="group/stat space-y-2 border border-white/10 p-5 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/20 rounded-full blur-xl group-hover/stat:bg-emerald-500/40 transition-all"></div>
                <p className="text-sm font-medium text-slate-400 relative z-10">Positive Sentiment</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 relative z-10">85%</p>
                <p className="text-xs text-slate-400 relative z-10">จาก 1,200 คอมเมนต์</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              <p className="text-sm font-medium text-white">UGC Keywords (คำที่พูดถึงบ่อย)</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 transition-colors py-1 px-3">#ใช้ดีบอกต่อ</Badge>
                <Badge variant="outline" className="border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-colors py-1 px-3">#คุ้มราคา</Badge>
                <Badge variant="outline" className="border-pink-500/30 bg-pink-500/10 text-pink-300 hover:bg-pink-500/20 transition-colors py-1 px-3">#ส่งไวมาก</Badge>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

