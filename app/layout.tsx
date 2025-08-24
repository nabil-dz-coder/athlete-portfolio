import "./globals.css";

export const metadata = {
  title: "Reguigui Youcef — Pro Cyclist",
  description: "Professional portfolio of Reguigui Youcef",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 antialiased scroll-smooth">
        {/* Header (sticky) */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-neutral-200">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="#top" className="flex items-center gap-3 group">
              <span className="inline-block w-3 h-6 bg-[#FFED00] rounded-sm group-hover:scale-y-110 transition-transform" />
              <span className="font-extrabold tracking-wide text-lg">
                REGUIGUI <span className="text-[#FFED00]">YOUCEF</span>
              </span>
            </a>
            <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
              <li><a className="hover:text-[#FFED00]" href="#about">About</a></li>
              <li><a className="hover:text-[#FFED00]" href="#teams">Teams</a></li>
              <li><a className="hover:text-[#FFED00]" href="#results">Results</a></li>
              <li><a className="hover:text-[#FFED00]" href="#contact">Contact</a></li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold bg-[#FFED00] text-black hover:brightness-95 transition"
            >
              Work Together
            </a>
          </nav>
        </header>

        {children}

        {/* Footer */}
        <footer className="mt-24 border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Reguigui Youcef. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
