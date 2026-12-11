import { ArrowUpRight, Network } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <Link className="brand" href="/"><span className="brand-mark"><Network size={18} /></span> Kingsley<span className="brand-surname">Agbam</span><span className="brand-dot">.</span></Link>
        <p>Lagos, Nigeria <span aria-hidden="true">·</span> © {new Date().getFullYear()} Agbam Kingsley Emeka</p>
        <div className="footer-links">
          <a href="https://github.com/Kingsley-codes">GitHub <ArrowUpRight size={14} /></a>
          <a href="https://www.linkedin.com/in/kingsley-agbam">LinkedIn <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  );
}
