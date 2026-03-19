\"use client\";

import Link from \"next/link\";
import { motion } from \"framer-motion\";

const navItems = [
  { href: \"#work\", label: \"Work\" },
  { href: \"#about\", label: \"About\" },
  { href: \"#services\", label: \"Services\" },
  { href: \"#clients\", label: \"Clients\" },
  { href: \"#contact\", label: \"Contact\" }
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className=\"fixed inset-x-0 top-0 z-40 flex justify-center pointer-events-none\"
    >
      <div className=\"mt-5 w-full max-w-6xl px-4 sm:px-6 lg:px-8 pointer-events-auto\">
        <div className=\"glass flex items-center justify-between rounded-full px-5 py-3\">
          <Link href=\"#hero\" className=\"flex items-center gap-2 group\">
            <div className=\"h-7 w-7 rounded-full bg-gradient-to-tr from-accent.purple to-accent.blue shadow-[0_0_25px_rgba(56,189,248,0.7)]\" />
            <span className=\"text-xs font-semibold tracking-[0.22em] uppercase text-white/70 group-hover:text-white transition-colors\">
              Mike The Editor
            </span>
          </Link>
          <nav className=\"hidden md:flex items-center gap-6 text-[11px] font-medium tracking-[0.22em] uppercase text-white/55\">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className=\"relative py-1 transition-colors hover:text-white\"
              >
                <span>{item.label}</span>
                <span className=\"pointer-events-none absolute inset-x-0 -bottom-1 mx-auto h-px w-4 origin-center scale-x-0 bg-gradient-to-r from-accent.blue to-accent.purple transition-transform duration-300 group-hover:scale-x-100\" />
              </a>
            ))}
          </nav>
          <a
            href=\"#contact\"
            className=\"hidden sm:inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 hover:bg-white/10 transition-colors\"
          >
            Let&apos;s Work
          </a>
        </div>
      </div>
    </motion.header>
  );
}

