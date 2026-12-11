"use client";

import { ArrowUpRight, Menu, Network, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export default function Navigation() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <div className="site-shell header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Network size={20} /></span>
          Kingsley<span className="brand-surname">Agbam</span><span className="brand-dot">.</span>
        </Link>
        <button className="nav-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className="site-nav" id="main-navigation" data-open={open} aria-label="Main navigation">
          {links.map(({ label, href }) => {
            const current = href === "/" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
            return <Link key={href} href={href} aria-current={current ? (pathname === href ? "page" : "location") : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
          <Link className="button button-outline nav-contact" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={15} /></Link>
        </nav>
      </div>
    </header>
  );
}
