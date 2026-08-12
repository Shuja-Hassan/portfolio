export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Shuja Hassan. All rights reserved.
        </p>

        <a
          href="#"
          className="transition-colors hover:text-zinc-300"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}