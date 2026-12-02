import type { PricingPackage, ServiceAddOn } from "@/types/content";

/**
 * Bảng giá tham khảo cho `/web-service` (3 gói cô đọng, số đếm từ 0).
 */
export const pricingPackages: PricingPackage[] = [
  {
    id: "starter",
    badge: "GÓI 01",
    name: "Landing Page & Portfolio",
    startingPrice: "3.500.000đ",
    priceValue: 3500000,
    priceSuffix: "đ",
    priceNote: "",
    intendedCustomer: "",
    summary: "",
    includedFeatures: [
      "Thiết kế UI/UX độc bản một trang",
      "Chuyển động cuộn GSAP mượt 60fps",
      "Hiển thị chuẩn trên mọi thiết bị",
      "Nút liên hệ & chuẩn SEO cơ bản",
    ],
    excludedFeatures: [],
    estimatedDelivery: "5 – 10 ngày",
    revisionPolicy: "",
    supportPeriod: "",
    cta: {
      label: "Chọn gói Khởi Đầu",
      presetWebsiteType: "landing-page",
    },
  },
  {
    id: "growth",
    badge: "GÓI 02 · PHỔ BIẾN",
    name: "Studio & Doanh Nghiệp",
    startingPrice: "8.000.000đ",
    priceValue: 8000000,
    priceSuffix: "đ",
    priceNote: "",
    intendedCustomer: "",
    summary: "",
    includedFeatures: [
      "Thiết kế đa trang chuẩn thương hiệu",
      "Trưng bày dự án & đặt lịch hẹn",
      "Hiệu ứng kính & tương tác 3D",
      "Tối ưu tốc độ, HTTPS & Sitemap SEO",
    ],
    excludedFeatures: [],
    estimatedDelivery: "2 – 4 tuần",
    revisionPolicy: "",
    supportPeriod: "",
    highlighted: true,
    cta: {
      label: "Chọn gói Studio & DN",
      presetWebsiteType: "business-website",
    },
  },
  {
    id: "custom",
    badge: "GÓI 03",
    name: "Thương Mại & Hệ Thống",
    startingPrice: "16.000.000đ+",
    priceValue: 16000000,
    priceSuffix: "đ+",
    priceNote: "",
    intendedCustomer: "",
    summary: "",
    includedFeatures: [
      "Kiến trúc hệ thống thiết kế riêng",
      "Trang quản trị CMS / Admin trực quan",
      "Đặt lịch realtime & giỏ hàng / CRM",
      "Bàn giao mã nguồn & bảo hành 90 ngày",
    ],
    excludedFeatures: [],
    estimatedDelivery: "4 – 8+ tuần",
    revisionPolicy: "",
    supportPeriod: "",
    cta: {
      label: "Tư vấn Hệ Thống",
      presetWebsiteType: "booking-website",
    },
  },
];

export const serviceAddOns: ServiceAddOn[] = [];
