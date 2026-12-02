export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
    >
      Chuyển đến nội dung chính
    </a>
  );
}
