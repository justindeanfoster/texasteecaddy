function Nav() {
  const links = [
    { label: "Features", href: "#features" },
    { label: "Craftsmanship", href: "#craftsmanship" },
    { label: "Specs", href: "#specs" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-texasnavy/95 backdrop-blur border-b border-black/20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="text-star text-2xl">&#9733;</span>
          <span className="font-display text-2xl tracking-wide text-cream">
            TEXAS TEE CADDY
          </span>
        </a>
        <ul className="hidden gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-cream/80 transition hover:text-star"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#waitlist"
          className="rounded-full bg-texasred px-5 py-2 text-sm font-bold uppercase tracking-wide text-cream transition hover:bg-texasred/90"
        >
          Join the Waitlist
        </a>
      </nav>
    </header>
  );
}

export default Nav;
