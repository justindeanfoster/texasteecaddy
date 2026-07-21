function Footer() {
  return (
    <footer className="bg-texasnavy py-10 text-cream/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2">
          <span className="text-star">&#9733;</span>
          <span className="font-display tracking-wide text-cream">
            TEXAS TEE CADDY
          </span>
        </div>
        <p className="text-xs">
          &copy; {new Date().getFullYear()} Texas Tee Caddy. Handcrafted in
          Texas. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
