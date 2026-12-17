function Nav() {
  const links = [
    { label: "Shop", href: "/#shop" },
    { label: "On the Course", href: "/#on-course" },
    { label: "Craftsmanship", href: "/#craftsmanship" },
    { label: "Specs", href: "/#specs" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-texasnavy/95 backdrop-blur border-b border-black/20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-2">
          <span className="text-star text-2xl">&#9733;</span>
          <span className="whitespace-nowrap font-display text-lg tracking-wide text-cream sm:text-2xl">
            TEXAS TEE CADDY
          </span>
        </a>
        <ul className="hidden gap-7 lg:flex">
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
          href="/customize"
          className="whitespace-nowrap rounded-full bg-texasred px-4 py-2 text-xs sm:px-5 sm:text-sm font-bold uppercase tracking-wide text-cream transition hover:bg-texasred/90"
        >
          Customize Yours
        </a>
      </nav>
    </header>
  );
}

export default Nav;
