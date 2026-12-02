import type { WebsiteType } from "@/types/content";

export interface InquiryFormValues {
  name: string;
  email: string;
  businessName: string;
  websiteType: WebsiteType | "";
  budget: string;
  timeline: string;
  description: string;
  botTrap: string;
}

export type InquiryFieldErrors = Partial<
  Record<keyof InquiryFormValues, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryField(
  field: keyof InquiryFormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
      if (!trimmed) return "Vui lòng nhập họ và tên của bạn.";
      if (trimmed.length < 2) return "Họ và tên cần ít nhất 2 ký tự.";
      return undefined;
    case "email":
      if (!trimmed) return "Vui lòng nhập địa chỉ email để nhận phản hồi.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Vui lòng nhập email hợp lệ (ví dụ: ten@congty.vn).";
      return undefined;
    case "websiteType":
      if (!trimmed)
        return "Vui lòng chọn loại website phù hợp nhất với dự án.";
      return undefined;
    case "description":
      if (!trimmed)
        return "Vui lòng chia sẻ ngắn gọn nhu cầu xây dựng website.";
      if (trimmed.length < 15)
        return "Vui lòng bổ sung thêm đôi chút chi tiết (tối thiểu 15 ký tự).";
      return undefined;
    default:
      return undefined;
  }
}

export function validateInquiryForm(
  values: InquiryFormValues
): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};
  const requiredFields: (keyof InquiryFormValues)[] = [
    "name",
    "email",
    "websiteType",
    "description",
  ];

  for (const field of requiredFields) {
    const err = validateInquiryField(field, values[field]);
    if (err) {
      errors[field] = err;
    }
  }

  return errors;
}

export function formatInquirySummary(values: InquiryFormValues): string {
  return [
    `Họ và tên: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Thương hiệu / Dự án: ${values.businessName.trim() || "Chưa cung cấp"}`,
    `Loại website: ${values.websiteType}`,
    `Ngân sách dự kiến: ${values.budget || "Chưa chọn"}`,
    `Tiến độ mong muốn: ${values.timeline || "Chưa chọn"}`,
    "",
    "Mô tả nhu cầu dự án:",
    values.description.trim(),
  ].join("\n");
}
