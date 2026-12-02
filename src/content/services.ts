import type { ServiceCategoryItem } from "@/types/content";

export const serviceCategories: ServiceCategoryItem[] = [
  {
    id: "landing-page",
    code: "S.01",
    title: "Landing Page & Trang ra mắt",
    shortSummary:
      "Website đơn trang tập trung làm nổi bật dịch vụ, chiến dịch hoặc sản phẩm chủ lực.",
    description:
      "Tối ưu tốc độ và thông điệp rõ ràng giúp khách truy cập nắm bắt giá trị cốt lõi trong vài giây và để lại thông tin tư vấn.",
    idealFor: "Ra mắt dịch vụ, khóa học, sự kiện và chiến dịch quảng cáo",
    typicalFeatures: [
      "Phân cấp nội dung thuyết phục kèm nút kêu gọi hành động nổi bật",
      "Hiển thị mượt mà cho lưu lượng truy cập từ Facebook, Instagram, TikTok",
      "Biểu mẫu đăng ký / nhận báo giá kiểm tra dữ liệu tức thì",
      "Cấu hình thẻ chia sẻ mạng xã hội (Open Graph) & SEO cơ bản",
    ],
    icon: "layout",
  },
  {
    id: "portfolio",
    code: "S.02",
    title: "Portfolio Cá nhân & Studio sáng tạo",
    shortSummary:
      "Không gian trưng bày dự án mang dấu ấn riêng cho nhiếp ảnh gia, designer và chuyên gia.",
    description:
      "Trình bày tác phẩm với định hướng thẩm mỹ cao cấp, thư viện hình ảnh mượt mà và hồ sơ năng lực thuyết phục khách hàng.",
    idealFor: "Studio nhiếp ảnh, kiến trúc sư, nhà sáng tạo và chuyên gia độc lập",
    typicalFeatures: [
      "Thiết kế giao diện độc bản thoát khỏi khuôn mẫu dựng sẵn",
      "Thư viện bộ sưu tập phân loại thông minh & trang Case Study",
      "Tải ảnh mượt không giật khung hình trên mạng di động",
      "Tích hợp liên hệ nhanh qua Zalo, Instagram, Facebook & Email",
    ],
    icon: "spark",
  },
  {
    id: "business-website",
    code: "S.03",
    title: "Website Doanh nghiệp & Dịch vụ",
    shortSummary:
      "Website đa trang trang trọng giúp xây dựng uy tín thương hiệu và thu hút khách hàng tiềm năng.",
    description:
      "Tổ chức mạch lạc thông tin giới thiệu, dịch vụ, bảng giá, quy trình và kênh liên hệ trên mọi kích thước màn hình.",
    idealFor: "Phòng khám, showroom, trung tâm tư vấn, công ty vừa & nhỏ (SME)",
    typicalFeatures: [
      "Kiến trúc đa trang chuẩn mực (Giới thiệu, Dịch vụ, Dự án, Bảng giá, Liên hệ)",
      "Trình bày dịch vụ & báo giá minh bạch, dễ hiểu",
      "Chuẩn SEO kỹ thuật, Sitemap tự động và tốc độ phản hồi tức thì",
      "Khả năng truy cập tốt và bảo trì dài hạn dễ dàng",
    ],
    icon: "store",
  },
  {
    id: "booking-website",
    code: "S.04",
    title: "Website Đặt lịch hẹn trực tuyến",
    shortSummary:
      "Tích hợp chọn gói dịch vụ, khung giờ mong muốn và gửi yêu cầu giữ lịch có cấu trúc.",
    description:
      "Thay thế việc nhắn tin hỏi đáp thủ công bằng luồng đặt lịch trực quan ngay trên website.",
    idealFor: "Studio chụp ảnh, phòng khám, spa, salon và dịch vụ tư vấn",
    typicalFeatures: [
      "Chọn gói dịch vụ gắn liền với biểu mẫu đặt lịch hẹn",
      "Thu thập ngày giờ dự kiến và yêu cầu chi tiết của khách hàng",
      "Thông báo tự động và tổng hợp thông tin rõ ràng",
      "Trải nghiệm đặt lịch trên điện thoại gọn nhẹ, thân thiện",
    ],
    icon: "calendar",
  },
  {
    id: "cms-admin",
    code: "S.05",
    title: "Website tích hợp CMS quản trị",
    shortSummary:
      "Cho phép bạn hoặc đội ngũ tự đăng bài viết, dự án mới và cập nhật bảng giá dễ dàng.",
    description:
      "Kết hợp giao diện người dùng cao cấp với trang quản trị trực quan để cập nhật nội dung thường xuyên không cần sửa code.",
    idealFor: "Doanh nghiệp thường xuyên cập nhật sản phẩm, tin tức hoặc bảng giá",
    typicalFeatures: [
      "Các trường nhập liệu được chuẩn hóa giữ nguyên bố cục đẹp mắt",
      "Quản lý hình ảnh, danh mục và bài viết tập trung",
      "Phân quyền biên tập viên an toàn",
      "Tài liệu hướng dẫn bàn giao chi tiết",
    ],
    icon: "sliders",
  },
  {
    id: "ecommerce",
    code: "S.06",
    title: "Cửa hàng trực tuyến (E-Commerce)",
    shortSummary:
      "Trưng bày danh mục sản phẩm, biến thể, giỏ hàng và quy trình đặt mua tinh gọn.",
    description:
      "Xây dựng cửa hàng trực tuyến mang bản sắc thương hiệu riêng, tối ưu trải nghiệm xem và đặt mua trên di động.",
    idealFor: "Thương hiệu thời trang, nội thất, mỹ phẩm và bán lẻ độc lập",
    typicalFeatures: [
      "Danh mục sản phẩm, bộ lọc đa tiêu chí và trang chi tiết sắc nét",
      "Giỏ hàng, đặt hàng nhanh và tích hợp thanh toán",
      "Thông báo đơn hàng mới tức thì cho quản trị viên",
      "Tối ưu tốc độ chuyển trang khi duyệt nhiều sản phẩm",
    ],
    icon: "cart",
  },
  {
    id: "custom-web-app",
    code: "S.07",
    title: "Ứng dụng Web & Hệ thống theo yêu cầu",
    shortSummary:
      "Thiết kế & lập trình giao diện tương tác đặc thù, cổng khách hàng hoặc tích hợp API riêng.",
    description:
      "Giải pháp may đo cho các bài toán nghiệp vụ riêng biệt vượt ngoài phạm vi website giới thiệu thông thường.",
    idealFor: "Doanh nghiệp cần công cụ tính giá, dashboard hoặc quy trình số hóa riêng",
    typicalFeatures: [
      "Thiết kế kiến trúc Frontend & API theo nghiệp vụ thực tế",
      "Tương tác đồ họa, biểu đồ hoặc công cụ cấu hình trực quan",
      "Kết nối CRM, Webhook, thanh toán hoặc hệ thống sẵn có",
      "Mã nguồn TypeScript sạch, dễ mở rộng dài hạn",
    ],
    icon: "code",
  },
];

export const homeServicesPreviewIds: ServiceCategoryItem["id"][] = [
  "landing-page",
  "portfolio",
  "business-website",
  "booking-website",
];
