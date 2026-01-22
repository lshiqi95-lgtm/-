import Layout from "@/components/Layout";
import { QRCodeCanvas } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import { useRef } from "react";

export default function Share() {
  // ✅【1】明确指定你真正想分享的页面
  const shareUrl = `${window.location.origin}/`; 
  // 如果你有下单页，比如 /order，可以改成：
  // const shareUrl = `${window.location.origin}/order`;

  const qrRef = useRef<HTMLDivElement>(null);

  // ✅【2】下载二维码（PNG）
  const handleDownload = () => {
    if (!qrRef.current) return;

    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "wein-bakery-qrcode.png";
    a.click();
  };

  // ✅【3】分享链接
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "维恩面点坊",
        text: "扫码即可在线下单，新鲜送到家",
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("链接已复制，可以发送给好友啦～");
    }
  };

  return (
    <Layout>
      <div className="container py-12 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-border text-center max-w-sm w-full">
          
          <div className="mb-6">
            <h1 className="font-serif text-2xl font-bold text-primary mb-2">
              维恩面点坊
            </h1>
            <p className="text-muted-foreground">
              扫码立即下单，新鲜送到家
            </p >
          </div>

          {/* ✅ 二维码区域 */}
          <div
            ref={qrRef}
            className="bg-white p-4 rounded-xl border-2 border-primary/10 inline-block mb-6"
          >
            <QRCodeCanvas
              value={shareUrl}
              size={200}
              level="H"
              imageSettings={{
                src: "/images/wein-logo.png",
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </div>

          <div className="space-y-3">
            <Button className="w-full gap-2" size="lg" onClick={handleShare}>
              <Share2 className="h-4 w-4" />
              分享链接给好友
            </Button>

            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
              保存二维码图片
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
