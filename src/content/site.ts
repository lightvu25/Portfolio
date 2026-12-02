import type { SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  personName: "Vũ Minh Quang",
  brandTitle: "Thiết kế & Phát triển Web",
  navIconSrc: "/asset/avatar/ava.jpg",
  roleSubtitle: "Web Designer & Frontend Engineer",
  tagline:
    "Thiết kế và lập trình website hiện đại, tốc độ cao cho cá nhân, studio và doanh nghiệp — tối ưu thẩm mỹ, hiệu năng và chuyển động mượt mà.",
  description:
    "Dịch vụ thiết kế & lập trình website chuyên nghiệp bởi Vũ Minh Quang — từ Landing Page, Portfolio cá nhân đến Website doanh nghiệp, hệ thống đặt lịch và cửa hàng trực tuyến.",
  locationLabel: "Việt Nam (GMT+7)",
  availabilityLabel: "Đang nhận dự án mới",
  responseWindow: "trong vòng 24 giờ",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "minhquangvuxd@gmail.com",
  zaloValue: "0971966699",
  facebookUrl: "https://www.facebook.com/quang.zu.205",
  instagramUrl: "https://www.instagram.com/qan.zux",
  inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim() ?? "",
  socialLinks: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/quang.zu.205",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/qan.zux",
    },
  ],
  budgetOptions: [
    { value: "unsure", label: "Chưa rõ ngân sách — cần tư vấn gói phù hợp" },
    {
      value: "starter-tier",
      label: "Gói Khởi Đầu (Landing Page / Portfolio — từ 3.500.000đ)",
    },
    {
      value: "business-tier",
      label: "Gói Doanh Nghiệp & Studio (Đa trang / Đặt lịch — từ 8.000.000đ)",
    },
    {
      value: "custom-tier",
      label: "Gói Hệ Thống Riêng (TMĐT / Quản trị / Tích hợp — từ 16.000.000đ)",
    },
  ],
  timelineOptions: [
    { value: "flexible", label: "Linh hoạt — ưu tiên độ hoàn thiện cao" },
    { value: "1-2-weeks", label: "Cần hoàn thiện nhanh trong 1–2 tuần" },
    { value: "3-5-weeks", label: "Khoảng 3–5 tuần" },
    { value: "2-plus-months", label: "Trên 6 tuần / Triển khai theo giai đoạn" },
  ],
};

export const navLinks = [
  { href: "/web-service/#intro", sectionId: "intro", label: "Giới thiệu", code: "01" },
  { href: "/web-service/#products", sectionId: "products", label: "Sản phẩm", code: "02" },
  { href: "/web-service/#pricing", sectionId: "pricing", label: "Bảng giá", code: "03" },
  { href: "/web-service/#contact", sectionId: "contact", label: "Liên hệ", code: "04" },
] as const;
