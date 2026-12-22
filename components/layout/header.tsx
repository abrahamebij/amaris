import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
          <Link href="/">Home</Link>
          <Link href="/#how">How it works</Link>
        </nav>
        <Button variant="secondary" disabled>
          Sign in
        </Button>
      </div>
    </header>
  );
}
