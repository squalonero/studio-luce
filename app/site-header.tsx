import Link from "next/link";

/** Brand header. The logo sits on the left. Contatti scrolls to the footer. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo-link">
        <img
          className="site-logo"
          src="/logo.png"
          width={1024}
          height={346}
          alt="Studio Luce"
        />
      </Link>
      <nav className="site-nav" aria-label="Menu">
        <a href="#contatti">Contatti</a>
      </nav>
    </header>
  );
}
