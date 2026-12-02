import type { Metadata } from "next";

import { WebServiceContact } from "@/components/web-service/WebServiceContact";
import { WebServiceProducts } from "@/components/web-service/WebServiceProducts";

export const metadata: Metadata = {
  title: "Sản phẩm & Dự án tiêu biểu",
  description:
    "Trình diễn dự án web được thiết kế và lập trình cho studio sáng tạo, doanh nghiệp dịch vụ và thương hiệu bán lẻ.",
};

export default function WorkPage() {
  return (
    <>
      <WebServiceProducts />
      <WebServiceContact />
    </>
  );
}
