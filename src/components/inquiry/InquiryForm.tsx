"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { serviceCategories } from "@/content/services";
import { siteConfig } from "@/content/site";
import type { WebsiteType } from "@/types/content";
import { submitInquiry } from "./submit";
import {
  formatInquirySummary,
  validateInquiryField,
  validateInquiryForm,
  type InquiryFieldErrors,
  type InquiryFormValues,
} from "./validate";

export interface PresetInquiryDetail {
  websiteType: WebsiteType;
  packageName?: string;
}

const INITIAL_VALUES: InquiryFormValues = {
  name: "",
  email: "",
  businessName: "",
  websiteType: "",
  budget: "",
  timeline: "",
  description: "",
  botTrap: "",
};

export function InquiryForm() {
  const formId = useId();
  const [values, setValues] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof InquiryFormValues, boolean>>
  >({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "demo" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [selectedPackageHint, setSelectedPackageHint] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const statusBannerRef = useRef<HTMLDivElement | null>(null);

  const isConfigured = Boolean(siteConfig.inquiryEndpoint);

  useEffect(() => {
    const onPreset = (event: Event) => {
      const custom = event as CustomEvent<PresetInquiryDetail>;
      if (!custom.detail?.websiteType) return;

      setValues((prev) => ({
        ...prev,
        websiteType: custom.detail.websiteType,
      }));
      setErrors((prev) => ({ ...prev, websiteType: undefined }));
      if (custom.detail.packageName) {
        setSelectedPackageHint(custom.detail.packageName);
      }
    };

    window.addEventListener("preset-inquiry-type", onPreset);
    return () => window.removeEventListener("preset-inquiry-type", onPreset);
  }, []);

  const updateField = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const fieldError = validateInquiryField(field, String(value));
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
    if (status === "demo" || status === "error") {
      setStatus("idle");
    }
  };

  const handleBlur = (field: keyof InquiryFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateInquiryField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(values);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      websiteType: true,
      description: true,
    });

    const errorKeys = Object.keys(
      validationErrors
    ) as (keyof InquiryFormValues)[];
    if (errorKeys.length > 0) {
      const firstField = errorKeys[0];
      const target = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstField}"]`
      );
      target?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    setCopied(false);

    const result = await submitInquiry(values);
    if (result.status === "sent") {
      setStatus("sent");
      statusBannerRef.current?.focus();
    } else if (result.status === "demo") {
      setStatus("demo");
      statusBannerRef.current?.focus();
    } else {
      setStatus("error");
      setErrorMessage(result.message);
      statusBannerRef.current?.focus();
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatInquirySummary(values));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSelectedPackageHint("");
    setStatus("idle");
    setCopied(false);
  };

  const inputBase =
    "ws-glass-input w-full min-h-11 rounded-xl px-4 py-2.5 text-sm sm:text-[15px] text-ink placeholder:text-ink-subtle";
  const inputError = "!border-danger !bg-danger-bg/60";

  const errorCount = Object.values(errors).filter(Boolean).length;

  if (status === "sent") {
    return (
      <div
        ref={statusBannerRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="ws-glass-card space-y-4 rounded-3xl p-6 sm:p-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-success">
          <span>Đã gửi yêu cầu thành công</span>
        </div>
        <h3 className="font-display text-2xl font-semibold text-ink">
          Cảm ơn {values.name.trim()}, thông tin dự án đã được ghi nhận.
        </h3>
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
          Mình sẽ xem kỹ nhu cầu của bạn và phản hồi {siteConfig.responseWindow}{" "}
          kèm định hướng giao diện &amp; báo giá chi tiết.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="ws-glass-btn ws-glass-btn-secondary inline-flex min-h-11 items-center rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="ws-glass-card space-y-5 rounded-3xl p-5 sm:p-7 lg:p-8"
    >
      {selectedPackageHint && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-accent/25 bg-accent/8 px-4 py-2.5 text-xs font-semibold text-accent sm:text-sm">
          <span>Gói đang chọn: {selectedPackageHint}</span>
          <button
            type="button"
            onClick={() => setSelectedPackageHint("")}
            className="underline underline-offset-2 hover:text-ink"
          >
            Bỏ chọn
          </button>
        </div>
      )}

      {errorCount > 0 && (
        <div
          role="alert"
          className="rounded-2xl border border-danger/35 bg-danger-bg px-4 py-3 text-sm font-medium text-danger"
        >
          Vui lòng kiểm tra lại {errorCount} trường thông tin được đánh dấu bên dưới.
        </div>
      )}

      {/* Honeypot */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${formId}-trap`}>Leave blank</label>
        <input
          id={`${formId}-trap`}
          name="botTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.botTrap}
          onChange={(e) => updateField("botTrap", e.target.value)}
        />
      </div>

      {/* Row 1: Name + Email */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-name`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Họ và tên <span className="text-danger">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(errors.name)}
            placeholder="Ví dụ: Nguyễn Minh Anh"
            className={`${inputBase} ${errors.name ? inputError : ""}`}
          />
          {errors.name && (
            <p className="text-xs font-medium text-danger">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Email liên hệ <span className="text-danger">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(errors.email)}
            placeholder="ban@congty.vn"
            className={`${inputBase} ${errors.email ? inputError : ""}`}
          />
          {errors.email && (
            <p className="text-xs font-medium text-danger">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Row 2: Business + Website Type */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-business`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Thương hiệu / Doanh nghiệp{" "}
            <span className="font-normal text-ink-subtle">(tùy chọn)</span>
          </label>
          <input
            id={`${formId}-business`}
            name="businessName"
            type="text"
            autoComplete="organization"
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            placeholder="Tên studio, cửa hàng hoặc công ty"
            className={inputBase}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-type`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Loại website cần làm <span className="text-danger">*</span>
          </label>
          <select
            id={`${formId}-type`}
            name="websiteType"
            required
            value={values.websiteType}
            onChange={(e) =>
              updateField("websiteType", e.target.value as WebsiteType | "")
            }
            onBlur={() => handleBlur("websiteType")}
            aria-invalid={Boolean(errors.websiteType)}
            className={`${inputBase} ${errors.websiteType ? inputError : ""}`}
          >
            <option value="">Chọn loại website...</option>
            {serviceCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.title}
              </option>
            ))}
          </select>
          {errors.websiteType && (
            <p className="text-xs font-medium text-danger">
              {errors.websiteType}
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Budget + Timeline */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-budget`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Ngân sách dự kiến{" "}
            <span className="font-normal text-ink-subtle">(tùy chọn)</span>
          </label>
          <select
            id={`${formId}-budget`}
            name="budget"
            value={values.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className={inputBase}
          >
            <option value="">Chọn mức ngân sách...</option>
            {siteConfig.budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${formId}-timeline`}
            className="block text-xs font-semibold text-ink sm:text-sm"
          >
            Thời gian mong muốn{" "}
            <span className="font-normal text-ink-subtle">(tùy chọn)</span>
          </label>
          <select
            id={`${formId}-timeline`}
            name="timeline"
            value={values.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            className={inputBase}
          >
            <option value="">Chọn tiến độ...</option>
            {siteConfig.timelineOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4: Description */}
      <div className="space-y-1.5">
        <label
          htmlFor={`${formId}-description`}
          className="block text-xs font-semibold text-ink sm:text-sm"
        >
          Mô tả ngắn gọn nhu cầu của bạn <span className="text-danger">*</span>
        </label>
        <textarea
          id={`${formId}-description`}
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={(e) => updateField("description", e.target.value)}
          onBlur={() => handleBlur("description")}
          aria-invalid={Boolean(errors.description)}
          placeholder="Chia sẻ lĩnh vực hoạt động, phong cách mong muốn hoặc các tính năng cần có (ví dụ: trưng bày album, đặt lịch hẹn, quản trị bài viết...)."
          className={`${inputBase} resize-y ${
            errors.description ? inputError : ""
          }`}
        />
        {errors.description && (
          <p className="text-xs font-medium text-danger">
            {errors.description}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-danger/35 bg-danger-bg p-4 text-sm text-danger"
        >
          {errorMessage}
        </div>
      )}

      {status === "demo" && (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          data-testid="inquiry-demo-banner"
          className="space-y-3 rounded-2xl border border-accent/25 bg-demo-bg p-4 sm:p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Đã kiểm tra hợp lệ (Chế độ xem trước)
          </p>
          <p className="text-sm leading-relaxed text-ink">
            Nội dung yêu cầu đã sẵn sàng. Bạn có thể sao chép bản tóm tắt bên dưới để gửi nhanh qua{" "}
            <strong>Zalo ({siteConfig.zaloValue})</strong> hoặc mở trực tiếp trong ứng dụng Email:
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopySummary}
              className="ws-glass-btn ws-glass-btn-secondary inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <span>{copied ? "Đã sao chép nội dung!" : "Sao chép tóm tắt"}</span>
            </button>

            {siteConfig.contactEmail && (
              <a
                href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
                  `Yêu cầu báo giá Web — ${values.businessName.trim() || values.name.trim()}`
                )}&body=${encodeURIComponent(formatInquirySummary(values))}`}
                className="ws-glass-btn ws-glass-btn-primary inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <span>Gửi qua Email</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-4 border-t border-accent/12 pt-4 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-muted">
          Phản hồi trực tiếp {siteConfig.responseWindow} · Bảo mật thông tin tuyệt đối.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="ws-glass-btn ws-glass-btn-primary inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold sm:w-auto disabled:opacity-60"
        >
          <span>
            {status === "submitting"
              ? "Đang gửi yêu cầu..."
              : isConfigured
                ? "Gửi yêu cầu báo giá"
                : "Tạo bản tóm tắt báo giá"}
          </span>
        </button>
      </div>
    </form>
  );
}
