import Link from "next/link";
import { FaGithub } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrapper footer-inner">
        <p>Amaris. Search every store. See it on you.</p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/shop">Shop</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/retailers">For retailers</Link>
          <Link href="/privacy">Privacy</Link>
          <a href="https://github.com/abrahamebij/amaris" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
