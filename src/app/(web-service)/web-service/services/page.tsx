import type { Metadata } from "next";

import { WebServiceContact } from "@/components/web-service/WebServiceContact";
import { WebServicePricing } from "@/components/web-service/WebServicePricing";

export const metadata: Metadata = {
  title: "Bảng giá & Gói thiết kế Website",
  description:
    "Ba gói thiết kế và phát triển website minh bạch cho cá nhân, studio và doanh nghiệp.",
};

export default function ServicesPage() {
  return (
    <>
      <WebServicePricing />
      <WebServiceContact />
    </>
  );
}
