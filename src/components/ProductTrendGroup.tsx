import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ProductTrendGroup({ data }: { data?: any }) {
  const isDataAvailable = data && data.productName;
  
  const formatViews = (views: number) => {
    if (!views) return '0';
    if (views >= 1000000) return (views / 1000000).toFixed(1) + 'M+';
    if (views >= 1000) return (views / 1000).toFixed(1) + 'K+';
    return views.toLocaleString();
  };

  return (
    <Card className="col-span-1 border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden relative group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-orange-500 group-hover:h-2 transition-all duration-300"></div>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-2xl text-white">
          <span className="p-2 bg-rose-500/20 rounded-lg text-rose-400">🔥</span> 
          <span>Product Trends</span>
        </CardTitle>
        <CardDescription className="text-slate-400">สินค้าฮิตประจำสัปดาห์จากยอดวิว</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isDataAvailable ? (
            <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all duration-300 cursor-pointer">
              <div className="space-y-1">
                <p className="text-base font-semibold text-white leading-none group-hover/item:text-rose-400 transition-colors">{data.productName} ({data.category})</p>
                <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-rose-400 font-medium">{formatViews(data.views)}</span> วิว</p>
              </div>
              <Badge variant="default" className="bg-rose-500 hover:bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]">Trending Score {data.trendingScore}</Badge>
            </div>
          ) : (
            <>
              <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="space-y-1">
                  <p className="text-base font-semibold text-white leading-none group-hover/item:text-rose-400 transition-colors">เซรั่มบำรุงผิว (Skincare)</p>
                  <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-rose-400 font-medium">10M+</span> วิว</p>
                </div>
                <Badge variant="default" className="bg-rose-500 hover:bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]">Trending #1</Badge>
              </div>
              <div className="group/item flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all duration-300 cursor-pointer">
                <div className="space-y-1">
                  <p className="text-base font-semibold text-white leading-none group-hover/item:text-orange-400 transition-colors">ลิปสติกติดทน (Beauty)</p>
                  <p className="text-sm text-slate-400">ยอดวิวรวม <span className="text-orange-400 font-medium">5.2M+</span> วิว</p>
                </div>
                <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border border-white/10">Trending #2</Badge>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
