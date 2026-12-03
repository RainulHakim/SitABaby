import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="footer-logo">
          rent a baby<span>.</span>
        </Link>
        <span>A little help. A lot of heart.</span>
      </div>
      <p>
        <ShieldCheck size={16} />
        Always meet first and check references.{" "}
        <Link to="/safety">Safety tips</Link>
      </p>
      <nav>
        <Link to="/about">About</Link>
        <span>Made for real life.</span>
      </nav>
    </footer>
  );
}
