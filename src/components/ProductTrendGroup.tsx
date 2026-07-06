import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ProductTrendGroup({ data }: { data?: Record<string, unknown> }) {
  const isDataAvailable = data && data.productName;
  
  const formatViews = (views: number) => {
    if (!views) return '0';
    if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M+';
    if (views >= 1000) return (views / 1000).toFixed(1) + 'K+';
    return views.toLocaleString();
  };

  return (
    <Card className="col-span-1 border-white/10 bg-black/20 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] rounded-2xl overflow-hidden relative group transition-all duration-500">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-orange-400 to-yellow-500 group-hover:h-1.5 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white font-bold tracking-tight">
          <span className="p-2.5 bg-rose-500/20 rounded-xl text-rose-400 shadow-[0_0_15px_rgba(225,29,72,0.3)] animate-pulse">🔥</span>
          <span>Product Trends</span>
        </CardTitle>
        <CardDescription className="text-slate-300">สินค้าฮิตประจำสัปดาห์จากยอดวิว</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isDataAvailable ? (
            <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-rose-500/30 rounded-xl transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(225,29,72,0.15)]">
              <div className="space-y-1.5">
                <p className="text-base font-semibold text-white leading-none group-hover/item:text-rose-400 transition-colors duration-300">{String(data.productName)} ({String(data.category)})</p>
                <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-rose-400 font-bold">{formatViews(Number(data.views))}</span> วิว</p>
              </div>
              <Badge variant="default" className="bg-rose-500 hover:bg-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.5)] px-3 py-1 text-xs">Score {String(data.trendingScore)}</Badge>
            </div>
          ) : (
            <>
              <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-rose-500/30 rounded-xl transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(225,29,72,0.15)]">
                <div className="space-y-1.5">
                  <p className="text-base font-semibold text-white leading-none group-hover/item:text-rose-400 transition-colors duration-300">เซรั่มบำรุงผิว (Skincare)</p>
                  <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-rose-400 font-bold">10M+</span> วิว</p>
                </div>
                <Badge variant="default" className="bg-rose-500 hover:bg-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.5)] px-3 py-1 text-xs">Trending #1</Badge>
              </div>
              <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-orange-500/30 rounded-xl transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-[0_4px_20px_rgba(249,115,22,0.15)]">
                <div className="space-y-1.5">
                  <p className="text-base font-semibold text-white leading-none group-hover/item:text-orange-400 transition-colors duration-300">ลิปสติกติดทน (Beauty)</p>
                  <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-orange-400 font-bold">5.2M+</span> วิว</p>
                </div>
                <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border border-white/10 px-3 py-1 text-xs">Trending #2</Badge>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
