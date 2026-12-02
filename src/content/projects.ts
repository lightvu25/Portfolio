import type { Project } from "@/types/content";

/**
 * Danh sách sản phẩm & dự án web tiêu biểu trên `/web-service`.
 * Tự động tạo trang chi tiết tại `/web-service/work/[slug]` và cập nhật `sitemap.xml`.
 *
 * Cách tự thêm ảnh & gắn link web thực tế cho sản phẩm:
 * 1. Đặt file ảnh (.png, .jpg, .webp, .svg) vào `public/projects/<ten-du-an>/`
 *    (ví dụ: `public/projects/ten-du-an/cover.png`, `shot-2.png`).
 * 2. Cập nhật `cover.src` thành `"/projects/<ten-du-an>/cover.png"` (nhớ chỉnh
 *    `width`/`height` theo tỷ lệ thật, khuyến nghị 16:10 như 1600×1000).
 * 3. Thêm các góc chụp phụ vào mảng `caseStudy.gallery` (sẽ tự hiện thành
 *    thumbnail chuyển ảnh ở dưới khung xem trước và trong trang chi tiết).
 * 4. Điền URL thật vào `liveUrl: "https://ten-mien-cua-ban.com"` — nút kính
 *    `Truy cập web ↗` và link tên miền trên thanh trình duyệt sẽ tự xuất hiện.
 */
export const projects: Project[] = [
  {
    slug: "bau-chup-choet",
    index: "01",
    title: "Bấu Chụp Choẹt",
    subtitle: "Website Portfolio Nhiếp Ảnh & Đặt Lịch Chụp Trực Tuyến",
    featured: true,
    category: "Studio & Đặt lịch",
    projectType: "Portfolio Studio + Luồng Đặt Lịch",
    year: "2026",
    clientType: "Thương hiệu & Studio nhiếp ảnh",
    role: [
      "Định hướng UI/UX",
      "Kiến trúc Frontend",
      "Tối ưu trải nghiệm đặt lịch",
    ],
    stack: [
      "Next.js & TypeScript",
      "Thư viện ảnh tốc độ cao",
      "Luồng đặt lịch theo gói",
      "Tối ưu Mobile-First",
    ],
    stackConfirmed: true,
    summary:
      "Không gian trưng bày bộ sưu tập nhiếp ảnh kết hợp quy trình đặt lịch chụp trực quan trên di động — giúp khách hàng xem concept, chọn gói chụp và gửi yêu cầu giữ lịch ngay mà không phải nhắn tin hỏi đáp rời rạc.",
    highlights: [
      "Trưng bày album theo từng concept với bố cục thoáng, giữ nguyên tỷ lệ khung hình và tốc độ tải nhanh",
      "Quy trình chọn gói chụp, ngày dự kiến và ghi chú yêu cầu mạch lạc trong 3 bước ngắn",
      "Trải nghiệm vuốt chạm mượt mà tối ưu riêng cho khách truy cập từ Instagram và Facebook",
    ],
    cover: {
      src: "/projects/bau-chup-choet/cover.jpg",
      alt: "Giao diện tổng quan dự án Bấu Chụp Choẹt — Portfolio nhiếp ảnh và đặt lịch chụp",
      width: 1024,
      height: 498,
      caption: "Giao diện trang chủ thực tế dự án Bấu Chụp Choẹt",
    },
    liveUrl: "https://bauchupchoet.vercel.app",
    liveLabel: "Xem chi tiết dự án",
    caseStudy: {
      overview:
        "Bấu Chụp Choẹt cần một địa chỉ web chuyên nghiệp nơi khách hàng có thể thưởng thức trọn vẹn các bộ ảnh theo từng phong cách, nắm rõ quyền lợi từng gói chụp và đặt lịch hẹn ngay lập tức thay vì phải trao đổi thủ công qua tin nhắn.",
      problemAndGoal: [
        "Hiển thị ảnh dọc và ảnh ngang sắc nét trên cả màn hình điện thoại lẫn máy tính mà không gây giật bố cục (CLS).",
        "Chuyển đổi người xem từ mạng xã hội thành yêu cầu đặt lịch có đầy đủ thông tin concept, thời gian và ngân sách.",
        "Giữ tốc độ phản hồi tức thì ngay cả khi trang chứa nhiều hình ảnh độ phân giải cao.",
      ],
      roleSummary:
        "Thiết kế hệ thống nhận diện giao diện trên web, xây dựng cấu trúc thư viện ảnh phân loại theo concept và lập trình luồng đặt lịch tương tác hoàn chỉnh.",
      deliverables: [
        "Thiết kế UI/UX độc bản đồng bộ nhận diện studio",
        "Hệ thống thư viện ảnh phân nhóm theo concept chụp",
        "Biểu mẫu đặt lịch chụp thông minh kèm kiểm tra dữ liệu",
        "Tối ưu SEO hình ảnh, Open Graph chia sẻ mạng xã hội",
      ],
      approach: [
        {
          step: "01",
          title: "Tôn vinh hình ảnh bằng khoảng thở",
          detail:
            "Sử dụng khoảng trắng tinh gọn và phân cấp chữ rõ ràng để từng khung hình trở thành tâm điểm mà không bị lấn át bởi các chi tiết trang trí thừa.",
        },
        {
          step: "02",
          title: "Kết nối liền mạch từ xem ảnh đến đặt lịch",
          detail:
            "Mỗi bộ sưu tập đều đi kèm nút chọn sẵn concept tương ứng, giúp khách hàng chuyển sang bước chọn ngày chụp chỉ với một chạm.",
        },
        {
          step: "03",
          title: "Tối ưu thao tác một tay trên di động",
          detail:
            "Kích thước nút bấm, vùng cuộn ngang và các trường nhập liệu được căn chỉnh chuẩn công thái học cho người dùng smartphone.",
        },
      ],
      challenges: [
        {
          title: "Cân bằng mật độ hình ảnh lớn với sự ổn định bố cục",
          problem:
            "Album nhiếp ảnh pha trộn nhiều tỷ lệ khung hình dễ gây nhảy trang và tải chậm trên mạng di động.",
          solution:
            "Khóa trước tỷ lệ khung hình cho từng ô lưới, ưu tiên tải trước ảnh đầu trang và phân luồng lazy-load cho các bộ sưu tập phía dưới.",
        },
        {
          title: "Giữ biểu mẫu đặt lịch thân thiện, không rườm rà",
          problem:
            "Form quá dài khiến khách hàng cá nhân ngại điền khi chưa chốt hết chi tiết buổi chụp.",
          solution:
            "Chia thông tin thành các lựa chọn trực quan theo thẻ (concept, khung thời gian dự kiến, ghi chú ngắn) kèm phản hồi tức thì.",
        },
      ],
      gallery: [],
      outcome:
        "Hoàn thiện nền tảng portfolio và đặt lịch đồng nhất, giúp studio nâng tầm hình ảnh chuyên nghiệp và tiếp nhận yêu cầu chụp có cấu trúc rõ ràng trên mọi thiết bị.",
    },
  },
  {
    slug: "apex-medicare-clinic",
    index: "02",
    title: "Apex MediCare",
    subtitle: "Website Phòng Khám Chuyên Khoa & Đặt Hẹn Bác Sĩ",
    featured: true,
    category: "Doanh nghiệp & Dịch vụ",
    projectType: "Website Doanh Nghiệp + Đặt Lịch Khám",
    year: "2026",
    clientType: "Phòng khám & Dịch vụ chăm sóc sức khỏe",
    role: ["Thiết kế Giao diện", "Lập trình Frontend", "Tối ưu SEO & Tốc độ"],
    stack: [
      "Next.js Static Architecture",
      "Glassmorphism UI",
      "Đặt hẹn theo chuyên khoa",
      "Chuẩn WCAG AAA",
    ],
    stackConfirmed: true,
    summary:
      "Mẫu website doanh nghiệp tông trắng – xanh trang trọng dành cho phòng khám, trung tâm tư vấn và doanh nghiệp dịch vụ cao cấp: trình bày đội ngũ chuyên gia, bảng giá minh bạch và đặt lịch hẹn theo khung giờ.",
    highlights: [
      "Cấu trúc thông tin dịch vụ, quy trình thăm khám và hồ sơ chuyên gia rõ ràng, tạo dựng niềm tin ngay từ lần đầu truy cập",
      "Tra cứu bảng giá dịch vụ và chọn khung giờ tư vấn trực tuyến nhanh gọn trên cả máy tính lẫn điện thoại",
      "Điểm hiệu năng Lighthouse tối ưu cùng cấu trúc dữ liệu chuẩn SEO địa phương",
    ],
    cover: {
      src: "/projects/apex-medicare/cover.jpg",
      alt: "Giao diện trang web Memoir of Agony — CH. 09 The Bridge",
      width: 1024,
      height: 492,
      caption: "Giao diện trang chủ thực tế dự án",
    },
    liveUrl: "https://memoir-of-agony-1t8djtfva-minhquanglb2k5-gmailcoms-projects.vercel.app/",
    liveLabel: "Xem chi tiết mẫu",
    caseStudy: {
      overview:
        "Thiết kế mẫu chuẩn mực cho nhóm khách hàng doanh nghiệp dịch vụ, phòng khám và văn phòng tư vấn cần hình ảnh trang trọng, đáng tin cậy cùng khả năng tiếp nhận lịch hẹn tự động.",
      problemAndGoal: [
        "Truyền tải sự uy tín, minh bạch qua hệ màu trắng – xanh dương chuẩn mực và bố cục dễ tra cứu cho mọi độ tuổi.",
        "Rút ngắn thao tác tìm hiểu dịch vụ và đăng ký lịch hẹn tư vấn xuống dưới 60 giây.",
      ],
      roleSummary:
        "Xây dựng kiến trúc thông tin, hệ thống component kính mờ (glassmorphism) độ tương phản cao và luồng đăng ký lịch hẹn.",
      deliverables: [
        "Trang chủ, Chuyên khoa/Dịch vụ, Đội ngũ chuyên gia, Bảng giá & Đặt hẹn",
        "Hệ thống lọc dịch vụ và câu hỏi thường gặp (FAQ) trực quan",
        "Tối ưu tốc độ tải trang tĩnh trên mạng CDN toàn cầu",
      ],
      approach: [
        {
          step: "01",
          title: "Phân cấp thông tin tạo sự an tâm",
          detail:
            "Đặt thông tin chứng chỉ, quy trình làm việc và chi phí ở vị trí minh bạch trước khi mời khách hàng đặt hẹn.",
        },
        {
          step: "02",
          title: "Khả năng đọc xuất sắc trên mọi màn hình",
          detail:
            "Độ tương phản chữ đạt chuẩn cao, cỡ chữ thoáng và điều hướng cố định giúp khách hàng tra cứu dễ dàng.",
        },
      ],
      challenges: [
        {
          title: "Trình bày danh mục dịch vụ lớn không gây rối mắt",
          problem:
            "Nhiều gói khám và dịch vụ chuyên sâu dễ làm trang web trở nên nặng nề như bảng biểu truyền thống.",
          solution:
            "Phân nhóm theo thẻ kính mờ có bộ lọc nhanh và tóm tắt quyền lợi cốt lõi theo từng cấp độ.",
        },
      ],
      gallery: [],
      outcome:
        "Mang lại diện mạo số hiện đại, chỉn chu cho doanh nghiệp dịch vụ với tỷ lệ hoàn tất biểu mẫu tư vấn cao.",
    },
  },
  {
    slug: "lumen-living-store",
    index: "03",
    title: "Lumen Living",
    subtitle: "Lookbook Nội Thất Đương Đại & Cửa Hàng Trực Tuyến",
    featured: true,
    category: "Thương hiệu & Cửa hàng",
    projectType: "Landing Page Thương Hiệu + Danh Mục Sản Phẩm",
    year: "2026",
    clientType: "Thương hiệu bán lẻ & Showroom thiết kế",
    role: ["Art Direction", "Interactive Motion", "Frontend Architecture"],
    stack: [
      "GSAP ScrollTrigger",
      "Danh mục biến thể sản phẩm",
      "Giỏ hàng & Đặt hàng nhanh",
      "Responsive Bento Grid",
    ],
    stackConfirmed: true,
    summary:
      "Trải nghiệm trưng bày sản phẩm kết hợp kể chuyện thương hiệu (brand storytelling) với chuyển động cuộn mượt mà — giúp showroom và thương hiệu độc lập làm nổi bật chất liệu, thông số và nhận đơn đặt hàng trực tiếp.",
    highlights: [
      "Hiệu ứng chuyển cảnh cuộn trang mượt mà bằng GSAP tôn vinh chi tiết thiết kế của từng dòng sản phẩm",
      "Bộ lọc danh mục tức thì kết hợp xem nhanh thông số kỹ thuật, màu sắc và báo giá",
      "Tích hợp giỏ hàng tinh gọn hoặc gửi yêu cầu báo giá số lượng lớn cho đối tác B2B",
    ],
    cover: {
      src: "/projects/lumen-living/cover.jpg",
      alt: "Giao diện trang Portfolio Game Developer — Vũ Minh Quang",
      width: 1024,
      height: 491,
      caption: "Giao diện trang chủ thực tế Portfolio Game Developer",
    },
    liveUrl: "https://portfolio.quang2005.workers.dev/",
    liveLabel: "Xem chi tiết mẫu",
    caseStudy: {
      overview:
        "Giải pháp website dành cho các thương hiệu bán lẻ, nội thất, thời trang hoặc sản phẩm công nghệ muốn thoát khỏi giao diện sàn thương mại điện tử đại trà để xây dựng dấu ấn riêng.",
      problemAndGoal: [
        "Kết hợp cảm xúc của một cuốn lookbook cao cấp với sự tiện lợi của danh mục tra cứu sản phẩm.",
        "Đảm bảo chuyển động mượt 60fps mà không làm chậm thời gian phản hồi trang.",
      ],
      roleSummary:
        "Thiết kế bố cục bất đối xứng hiện đại, lập trình chuyển động cuộn GSAP và tối ưu luồng xem chi tiết sản phẩm.",
      deliverables: [
        "Landing Page ra mắt bộ sưu tập mới",
        "Trang danh mục sản phẩm có bộ lọc đa tiêu chí",
        "Tích hợp đặt hàng / nhận tư vấn qua Zalo & Email",
      ],
      approach: [
        {
          step: "01",
          title: "Chuyển động có chủ đích",
          detail:
            "Sử dụng hiệu ứng parallax nhẹ và xuất hiện tuần tự để dẫn dắt ánh nhìn qua từng điểm nhấn sản phẩm.",
        },
        {
          step: "02",
          title: "Tối ưu hành trình mua hàng di động",
          detail:
            "Thanh hành động nổi bằng kính mờ giúp khách dễ dàng lưu sản phẩm hoặc liên hệ tư vấn ở bất kỳ vị trí cuộn nào.",
        },
      ],
      challenges: [
        {
          title: "Giữ độ mượt 60fps trên thiết bị di động tầm trung",
          problem:
            "Hiệu ứng cuộn phức tạp dễ gây khựng khung hình nếu làm thay đổi bố cục DOM liên tục.",
          solution:
            "Chỉ biến đổi thuộc tính GPU (`transform`, `opacity`) thông qua GSAP ScrollTrigger và tự động giản lược khi bật chế độ giảm chuyển động.",
        },
      ],
      gallery: [],
      outcome:
        "Tạo dựng không gian thương hiệu sang trọng, khác biệt rõ rệt với các mẫu web dựng sẵn trên thị trường.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
