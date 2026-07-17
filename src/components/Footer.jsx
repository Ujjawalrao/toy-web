import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const shopLinks = [
  { label: "All toys", to: "/toys" },
  { label: "Diapers", to: "/diapers" },
  { label: "New arrivals", to: "/new-arrivals" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Cart", to: "/cart" },
];

const exploreLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Sign in", to: "/signin" },
];

const legalLinks = [
  { label: "Privacy", to: "#" },
  { label: "Terms", to: "#" },
  { label: "Cookies", to: "#" },
];

const socials = [
  { icon: "ri-instagram-line", href: "#", label: "Instagram" },
  { icon: "ri-facebook-circle-line", href: "#", label: "Facebook" },
  { icon: "ri-twitter-x-line", href: "#", label: "X" },
];

const trustChips = [
  { icon: "ri-truck-line", text: "Dispatch in 24–48h" },
  { icon: "ri-shield-check-line", text: "Safe picks for kids" },
  { icon: "ri-customer-service-2-line", text: "Help on contact page" },
];

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">{title}</h3>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState("idle");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim().includes("@")) {
      setSubState("error");
      setTimeout(() => setSubState("idle"), 2200);
      return;
    }
    setSubState("success");
    setEmail("");
    setTimeout(() => setSubState("idle"), 2800);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gray-950 text-white/70">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255,255,255,0.08), transparent), radial-gradient(circle at 100% 100%, rgba(255,255,255,0.04), transparent 55%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-3 pb-10 pt-12 sm:px-4 sm:pb-12 sm:pt-14">
        <div className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-10 sm:mb-12 sm:gap-3 sm:pb-12">
          {trustChips.map((item) => (
            <div
              key={item.text}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm sm:text-sm"
            >
              <i className={`${item.icon} text-sm text-white/55`} aria-hidden />
              {item.text}
            </div>
          ))}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 rounded-xl outline-none ring-offset-2 ring-offset-gray-950 focus-visible:ring-2 focus-visible:ring-white/40">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl text-gray-950 shadow-sm">
                <i className="ri-bear-smile-fill" aria-hidden />
              </span>
              <span>
                <span className="block text-lg font-black leading-none tracking-tight text-white">TinyJoy</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Kids store
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Toys and baby care in one calm shop — clear categories, honest pricing, and quick paths to diapers by
              size or toys by play style.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/55">
              <li className="flex items-center gap-2.5">
                <i className="ri-phone-line shrink-0 text-base text-white/40" aria-hidden />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="ri-mail-line shrink-0 text-base text-white/40" aria-hidden />
                <a href="mailto:hello@tinyjoy.in" className="transition hover:text-white">
                  hello@tinyjoy.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="ri-map-pin-line mt-0.5 shrink-0 text-base text-white/40" aria-hidden />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-lg text-white/70 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  <i className={s.icon} aria-hidden />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Shop">
              {shopLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/55 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Explore">
              {exploreLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/55 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">Newsletter</h3>
            <p className="mb-4 text-sm text-white/50">Restocks and offers — no spam, unsubscribe anytime.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/30 focus:ring-2 focus:ring-white/20 sm:rounded-2xl"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-white px-4 text-sm font-semibold text-gray-950 transition hover:bg-gray-100 sm:rounded-2xl sm:px-5"
              >
                Join
              </button>
            </form>
            {subState === "success" && (
              <p className="mt-2 text-xs font-medium text-emerald-400/90">Thanks — you are on the list.</p>
            )}
            {subState === "error" && (
              <p className="mt-2 text-xs font-medium text-rose-400/90">Enter a valid email address.</p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-center text-xs text-white/40 sm:text-left">
            © {new Date().getFullYear()} TinyJoy. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
            {["UPI", "Visa", "MC", "RuPay", "COD"].map((p) => (
              <span
                key={p}
                className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/45"
              >
                {p}
              </span>
            ))}
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:justify-end" aria-label="Legal">
            {legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="text-white/40 transition hover:text-white/70"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
