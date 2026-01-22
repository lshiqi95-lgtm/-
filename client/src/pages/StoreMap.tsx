import Layout from "@/components/Layout";
import { MapView } from "@/components/Map";
import { MapPin, Navigation, Phone, Clock, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function StoreMap() {
  /** ✅ 正确的门店坐标
   * VN Mansion Executive Residence
   * Rama 9 Soi 13, Bangkok
   */
  const storeLocation = {
    lat: 13.74759,
    lng: 100.57137,
  };

  /** 跳转 Google Maps 导航 */
  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${storeLocation.lat},${storeLocation.lng}`;
    window.open(url, "_blank");
  };

  return (
    <Layout>
      <div className="relative h-[calc(100vh-64px)]">
        {/* 地图 */}
        <MapView
          className="w-full h-full"
          initialCenter={storeLocation}
          initialZoom={16}
          onMapReady={(map: google.maps.Map) => {
            new google.maps.Marker({
              position: storeLocation,
              map,
              title: "维恩面点坊（曼谷店）",
              animation: google.maps.Animation.DROP,
            });
          }}
        />

        {/* 信息卡片 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 md:w-[420px] md:top-0 md:bottom-auto md:left-8 md:right-auto z-10">
          <Card className="shadow-xl backdrop-blur-md bg-white/95">
            <CardContent className="p-6 space-y-6">
              {/* 标题 */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    总店
                  </Badge>
                  <Badge className="bg-green-500 text-white">
                    营业中
                  </Badge>
                </div>
                <h1 className="font-serif text-2xl font-bold text-primary mb-2">
                  维恩面点坊（曼谷店）
                </h1>

                <div className="flex items-start gap-3 text-muted-foreground bg-secondary/30 p-3 rounded-lg">
                  <MapPin className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                  <p className="text-sm leading-relaxed">
                    VN Mansion Executive Residence<br />
                    469/1 Rama 9 Soi 13<br />
                    Huai Khwang, Bangkok 10310
                  </p >
                </div>
              </div>

              {/* 联系方式 */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-primary" />
                    <span className="font-medium">081-988-0561</span>
                  </div>
                  <a href=" ">
                    <Button variant="ghost" size="sm" className="text-primary">
                      拨打
                    </Button>
                  </a >
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="flex justify-between w-52">
                      <span>周一至周五</span>
                      <span>07:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between w-52 text-muted-foreground">
                      <span>周六至周日</span>
                      <span>08:00 - 21:00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 导航 */}
              <div className="pt-4 border-t bg-primary/5 -mx-6 -mb-6 p-6 mt-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    <span>门店位置</span>
                  </div>
                  <span className="font-bold text-primary text-lg">
                    Rama 9
                  </span>
                </div>

                <Button
                  className="w-full gap-2 shadow-lg shadow-primary/20"
                  size="lg"
                  onClick={openGoogleMaps}
                >
                  <Navigation className="h-4 w-4" />
                  使用 Google Maps 导航
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
