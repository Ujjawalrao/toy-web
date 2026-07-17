import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useAuth } from "../context/AuthContext";
import { suggestProducts } from "../utils/searchProducts";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },

  {
    name: "Toys",
    path: "/toys",
    dropdown: [
      {
        title: "Soft Toys",
        items: [
          { name: "Teddy Bears", path: "/toys/teddy-bears" },
          { name: "Cute Plushies", path: "/toys/plushies" },
          { name: "Animal Toys", path: "/toys/animal-toys" },
          { name: "Pillow Toys", path: "/toys/pillow-toys" },
        ],
      },

      {
        title: "Learning Toys",
        items: [
          { name: "Puzzle Games", path: "/toys/puzzles" },
          { name: "Building Blocks", path: "/toys/blocks" },
          { name: "STEM Toys", path: "/toys/stem-toys" },
          { name: "Drawing Kits", path: "/toys/drawing-kits" },
        ],
      },

      {
        title: "Outdoor Toys",
        items: [
          { name: "Toy Cars", path: "/toys/cars" },
          { name: "Ride Ons", path: "/toys/ride-ons" },
          { name: "Sports Toys", path: "/toys/sports" },
          { name: "RC Toys", path: "/toys/rc-toys" },
        ],
      },
    ],
  },

  {
    name: "Diapers",
    path: "/diapers",
    dropdown: [
      {
        title: "Select Category",
        items: [
          { name: "Newborn Diapers — Up to 5 kg", path: "/diapers/newborn" },
          { name: "Small (S) Baby Diapers — 4 to 8 kg", path: "/diapers/small" },
          { name: "Medium (M) Baby Diapers — 7 to 12 kg", path: "/diapers/medium" },
          { name: "Large (L) Baby Diapers — 9 to 14 kg", path: "/diapers/large" },
          { name: "Extra Large (XL) Baby Diapers — 12 to 17 kg", path: "/diapers/xl" },
        ],
      },
    ],
  },

  {
    name: "New Arrivals",
    path: "/new-arrivals",
  },

  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar() {
  const { cart, wishlist, products } = useShop();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const cartQuantity = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const searchSuggestions = useMemo(
    () => suggestProducts(products, searchQuery, 8),
    [products, searchQuery],
  );

  const closeDesktopDropdownIfFocusOutside = (el) => {
    requestAnimationFrame(() => {
      if (!el.contains(document.activeElement)) {
        setDesktopDropdown(null);
      }
    });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setDesktopDropdown(null);
      }
      if (!event.target.closest('.nav-search-container')) {
        setSearchOpen(false);
      }
      if (!event.target.closest('.mobile-search-panel')) {
        setMobileSearchOpen(false);
      }
      if (!event.target.closest('.user-menu-container')) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileSearchOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white/40 backdrop-blur-lg border-b"
      style={{
        borderColor: "#f1f1f1",
        boxShadow: scrolled
          ? "0 4px 20px rgba(0,0,0,0.06)"
          : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-[82px] flex items-center justify-between gap-6">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 flex-shrink-0"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center"
          >
            <i className="ri-bear-smile-fill text-white text-2xl"></i>
          </motion.div>

          <div>
            <h2 className="text-2xl font-black text-black leading-none">
              TinyJoy
            </h2>

            <p className="text-[10px] uppercase tracking-[3px] text-gray-400 font-semibold mt-1">
              Kids Store
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-2">
          {navLinks.map((link, index) => (
            <li
              key={index}
              className="relative dropdown-container"
              onMouseEnter={() => {
                if (link.dropdown) setDesktopDropdown(index);
                else setDesktopDropdown(null);
              }}
              onMouseLeave={(e) => closeDesktopDropdownIfFocusOutside(e.currentTarget)}
              onFocusCapture={() => {
                if (link.dropdown) setDesktopDropdown(index);
              }}
              onBlurCapture={(e) => {
                if (link.dropdown) closeDesktopDropdownIfFocusOutside(e.currentTarget);
              }}
            >
              {link.dropdown ? (
                <button
                  type="button"
                  aria-expanded={desktopDropdown === index}
                  aria-haspopup="true"
                  className="px-4 py-2.5 rounded-xl text-[15px] font-semibold text-gray-700 hover:bg-gray-100 hover:text-black transition duration-300 flex items-center gap-1"
                >
                  {link.name}
                  <i className={`ri-arrow-down-s-line text-lg transition-transform duration-300 ${
                    desktopDropdown === index ? 'rotate-180' : ''
                  }`}></i>
                </button>
              ) : (
                <Link
                  to={link.path}
                  className="px-4 py-2.5 rounded-xl text-[15px] font-semibold text-gray-700 hover:bg-gray-100 hover:text-black transition duration-300 flex items-center gap-1"
                >
                  {link.name}
                </Link>
              )}

              {/* Dropdown */}
              {link.dropdown && (
                <div
                  className={`absolute left-0 top-full z-50 pt-3 transition-all duration-300 ${
                    desktopDropdown === index
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible translate-y-2 pointer-events-none'
                  }`}
                >

                  <div className={`bg-white border border-gray-100 rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-7 ${
                    link.dropdown.length === 1 ? 'w-[350px]' :
                    link.dropdown.length === 2 ? 'w-[520px]' :
                    'w-[720px]'
                  }`}>

                    <div className={`grid gap-8 ${
                      link.dropdown.length === 1 ? 'grid-cols-1' :
                      link.dropdown.length === 2 ? 'grid-cols-2' :
                      'grid-cols-3'
                    }`}>

                      {link.dropdown.map((section, i) => (
                        <div key={i}>

                          <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wide">
                            {section.title}
                          </h3>

                          <ul className="flex flex-col gap-3">
                            {section.items.map((item, idx) => (
                              <li key={idx}>
                                <Link
                                  to={item.path}
                                  className="text-[15px] text-gray-600 hover:text-black transition duration-300"
                                  onClick={() => setDesktopDropdown(null)}
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>

                        </div>
                      ))}

                    </div>

                    {link.name === 'Toys' && (
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        <Link
                          to="/toys"
                          onClick={() => setDesktopDropdown(null)}
                          className="inline-flex w-full items-center justify-center rounded-2xl bg-black px-5 py-3 text-white font-semibold hover:bg-gray-800 transition"
                        >
                          See All Toys
                        </Link>
                      </div>
                    )}

                    {link.name === 'Diapers' && (
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        <Link
                          to="/diapers"
                          onClick={() => setDesktopDropdown(null)}
                          className="inline-flex w-full items-center justify-center rounded-2xl bg-black px-5 py-3 text-white font-semibold hover:bg-gray-800 transition"
                        >
                          See All Diapers
                        </Link>
                      </div>
                    )}

                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Search */}
        <div className="nav-search-container relative ml-auto mr-2 hidden w-[180px] max-w-[220px] lg:flex lg:items-center">
          <div className="flex h-[40px] w-full items-center rounded-xl border border-gray-200 bg-[#f8f8f8] px-3">
            <i className="ri-search-line shrink-0 text-lg text-gray-400" aria-hidden />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                const q = searchQuery.trim();
                if (!q) return;
                navigate(`/search?q=${encodeURIComponent(q)}`);
                setSearchOpen(false);
              }}
              placeholder="Search toys, diapers..."
              autoComplete="off"
              aria-expanded={searchOpen}
              aria-autocomplete="list"
              className="h-full min-w-0 flex-1 border-none bg-transparent px-2 text-xs text-black outline-none placeholder:text-gray-400"
            />
          </div>

          <AnimatePresence>
            {searchOpen && searchQuery.trim() ? (
              <motion.div
                key="nav-search-suggestions"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 top-full z-[60] pt-2"
              >
                <div
                  role="listbox"
                  aria-label="Search suggestions"
                  className="max-h-[min(70vh,420px)] overflow-y-auto overscroll-contain rounded-2xl border border-gray-200 bg-white py-2 shadow-xl"
                >
                  {searchSuggestions.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-gray-500">No matching products. Press Enter to search anyway.</p>
                  ) : (
                    <>
                      {searchSuggestions.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          role="option"
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-gray-50"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            navigate(`/search?id=${product.id}`);
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <img
                            src={product.image}
                            alt=""
                            className="h-10 w-10 shrink-0 rounded-lg object-cover"
                          />
                          <span className="min-w-0 flex-1 font-medium text-gray-900">{product.name}</span>
                          <span className="shrink-0 text-xs text-gray-500">{product.price}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        className="mt-1 w-full border-t border-gray-100 px-4 py-3 text-center text-sm font-semibold text-black transition hover:bg-gray-50"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                          setSearchOpen(false);
                        }}
                      >
                        View all results
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">

          <Link to="/wishlist" className="relative w-11 h-11 rounded-xl border border-gray-200 flex items-center justify-center text-lg text-gray-600 hover:bg-gray-100 transition duration-300">
            <i className="ri-heart-line"></i>

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
              {wishlist.length}
            </span>
          </Link>

          <Link to="/cart" className="relative w-11 h-11 rounded-xl border border-gray-200 flex items-center justify-center text-lg text-gray-600 hover:bg-gray-100 transition duration-300">
            <i className="ri-shopping-bag-line"></i>

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
              {cartQuantity}
            </span>
          </Link>

          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/adminpannel" className="px-4 h-11 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-800 hover:bg-gray-50 transition duration-300 flex items-center justify-center">
                  Admin
                </Link>
              )}

              <div className="relative user-menu-container">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-semibold text-white"
                  aria-label="Open profile menu"
                >
                  {(user?.name || user?.email || 'U')[0]?.toUpperCase()}
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-3 w-60 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg"
                    >
                      <div className="px-4 py-4">
                        <p className="text-sm font-semibold text-black truncate">{user?.name || user?.email || 'User'}</p>
                        <p className="mt-1 text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>
                      <div className="border-t border-gray-100 px-3 py-3 space-y-2">
                        <Link
                          to="/track-order"
                          className="block rounded-2xl bg-[#f8f8f8] px-3 py-3 text-sm font-semibold text-black hover:bg-gray-100"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Track Order
                        </Link>
                        <Link
                          to="/checkout"
                          className="block rounded-2xl bg-[#f8f8f8] px-3 py-3 text-sm font-semibold text-black hover:bg-gray-100"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Checkout
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            logout();
                            navigate('/');
                          }}
                          className="w-full rounded-2xl bg-black px-3 py-3 text-sm font-semibold text-white hover:bg-gray-900"
                        >
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <Link to="/signin" className="px-5 h-11 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition duration-300 flex items-center justify-center">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Buttons */}
        <div className="lg:hidden flex items-center gap-2 ml-auto">

          <button
            type="button"
            aria-label="Open search"
            onClick={() => setMobileSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-lg text-gray-700 shadow-sm"
          >
            <i className="ri-search-line" aria-hidden />
          </button>

          <Link to="/cart" className="relative w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-lg text-gray-700 shadow-sm">
            <i className="ri-shopping-bag-line"></i>

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
              {cartQuantity}
            </span>
          </Link>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="min-w-[100px] hidden lg:flex items-center justify-center rounded-xl bg-black px-3 py-2 text-sm font-semibold text-white hover:bg-gray-900 transition"
            >
              Logout
            </button>
          ) : (
            <Link to="/signin" className="hidden lg:flex items-center justify-center rounded-xl bg-black px-3 py-2 text-sm font-semibold text-white hover:bg-gray-900 transition">
              Sign In
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-xl text-black shadow-sm"
          >
            <i className={mobileOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mobile-search-panel fixed inset-0 z-[100] flex flex-col bg-black/40 p-4 pt-20 lg:hidden"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setMobileSearchOpen(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-4 shadow-xl"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-black">Search</p>
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setMobileSearchOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-lg text-gray-600 hover:bg-gray-100"
                >
                  <i className="ri-close-line" aria-hidden />
                </button>
              </div>
              <div className="mb-3 flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-[#f8f8f8] px-3">
                <i className="ri-search-line text-lg text-gray-400" aria-hidden />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    e.preventDefault();
                    const q = searchQuery.trim();
                    if (!q) return;
                    navigate(`/search?q=${encodeURIComponent(q)}`);
                    setMobileSearchOpen(false);
                  }}
                  placeholder="Search toys, diapers..."
                  autoComplete="off"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
                  autoFocus
                />
              </div>
              <div className="max-h-[50vh] overflow-y-auto rounded-xl border border-gray-100">
                {!searchQuery.trim() ? (
                  <p className="px-3 py-4 text-sm text-gray-500">Type to see suggestions.</p>
                ) : searchSuggestions.length === 0 ? (
                  <p className="px-3 py-4 text-sm text-gray-500">No matches. Press Enter to open the search page.</p>
                ) : (
                  <>
                    {searchSuggestions.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        className="flex w-full items-center gap-3 border-b border-gray-50 px-3 py-3 text-left text-sm last:border-b-0 hover:bg-gray-50"
                        onClick={() => {
                          navigate(`/search?id=${product.id}`);
                          setMobileSearchOpen(false);
                          setSearchQuery("");
                        }}
                      >
                        <img
                          src={product.image}
                          alt=""
                          className="h-11 w-11 shrink-0 rounded-lg object-cover"
                        />
                        <span className="min-w-0 flex-1 font-medium text-gray-900">{product.name}</span>
                        <span className="shrink-0 text-xs text-gray-500">{product.price}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      className="w-full px-3 py-3 text-center text-sm font-semibold text-black hover:bg-gray-50"
                      onClick={() => {
                        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                        setMobileSearchOpen(false);
                      }}
                    >
                      View all results
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-[60] lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-72px)] overflow-y-auto"
          >
            <div className="px-4 py-6 pb-8 space-y-4">
              {/* Mobile Nav Links */}
              {navLinks.map((link, index) => (
                <div key={index} className="space-y-2">
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() => setMobileDropdown(mobileDropdown === index ? null : index)}
                        className="w-full flex items-center justify-between px-4 py-3 text-left text-gray-700 font-semibold hover:bg-gray-50 rounded-xl transition"
                      >
                        {link.name}
                        <i className={`ri-arrow-down-s-line transition-transform duration-300 ${
                          mobileDropdown === index ? 'rotate-180' : ''
                        }`}></i>
                      </button>

                      {/* Mobile Dropdown */}
                      <AnimatePresence>
                        {mobileDropdown === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 space-y-3 max-h-[40vh] overflow-y-auto pr-1"
                          >
                            {link.dropdown.map((section, i) => (
                              <div key={i} className="space-y-2">
                                <h3 className="text-sm font-bold text-black uppercase tracking-wide px-2">
                                  {section.title}
                                </h3>
                                <ul className="space-y-1">
                                  {section.items.map((item, idx) => (
                                    <li key={idx}>
                                      <Link
                                        to={item.path}
                                        className="block px-4 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition"
                                        onClick={() => {
                                          setMobileOpen(false);
                                          setMobileDropdown(null);
                                        }}
                                      >
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {link.name === 'Toys' && (
                        <Link
                          to="/toys"
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileDropdown(null);
                          }}
                          className="block w-full rounded-2xl bg-black px-4 py-3 text-center text-white font-semibold hover:bg-gray-800 transition"
                        >
                          See All Toys
                        </Link>
                      )}

                      {link.name === 'Diapers' && (
                        <Link
                          to="/diapers"
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileDropdown(null);
                          }}
                          className="block w-full rounded-2xl bg-black px-4 py-3 text-center text-white font-semibold hover:bg-gray-800 transition"
                        >
                          See All Diapers
                        </Link>
                      )}
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className="block px-4 py-3 text-gray-700 font-semibold hover:bg-gray-50 rounded-xl transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  to="/wishlist"
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition"
                  onClick={() => setMobileOpen(false)}
                >
                  <i className="ri-heart-line text-lg"></i>
                  Wishlist
                </Link>

                {isAuthenticated ? (
                  <div className="flex flex-col gap-3 px-4 py-2">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gray-800 text-white flex items-center justify-center font-semibold text-sm">
                        {(user?.name || user?.email || 'U')[0]?.toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900 truncate">{user?.name || user?.email}</div>
                        <div className="text-xs text-green-500">Online</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setMobileOpen(false);
                          navigate('/');
                        }}
                        className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 transition"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/signin"
                    className="flex items-center justify-center w-full px-4 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}