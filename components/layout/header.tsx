import Image from "next/image";
import Link from "next/link";
import { AuthButton } from "@/components/auth/auth-button";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrapper site-header-inner">
        <Link href="/" className="brand">
          <Image
            src="/logo/logo.png"
            alt=""
            width={32}
            height={32}
            loading="eager"
          />
          Amaris
        </Link>
        <nav className="site-nav">
          <Link href="/#categories">Categories</Link>
          <Link href="/#products">Products</Link>
          <Link href="/#how">How it works</Link>
        </nav>
        <AuthButton />
      </div>
    </header>
  );
}
