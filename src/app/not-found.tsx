import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <div className="web-service-root flex min-h-screen items-center bg-paper py-20 text-ink">
      <Container className="max-w-2xl">
        <div className="ws-glass-card space-y-6 rounded-3xl p-8 sm:p-10">
          <span className="ws-glass-pill inline-flex rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-accent">
            404 · NOT FOUND
          </span>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            This page could not be found.
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">
            Liên kết có thể đã thay đổi hoặc nhập sai đường dẫn. Bạn có thể quay về
            Game Portfolio hoặc trang Thiết kế &amp; Phát triển Web bên dưới.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/" variant="primary" icon="arrow-right">
              Game Portfolio
            </ButtonLink>
            <ButtonLink href="/web-service/" variant="secondary">
              Web Services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
