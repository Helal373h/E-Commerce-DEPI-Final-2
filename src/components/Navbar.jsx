import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

import searchIcon from "../assets/navbar/search.png";
import cart from "../assets/navbar/cart.png";
import fav from "../assets/navbar/fav.png";

import { products } from "../data/products";

function chooseRoute({ isActive }) {
  return isActive
    ? "text-blue-600"
    : "text-[#222] transition-colors hover:text-blue-600";
}

// Search Component
function SearchBox({ mobile = false, onNavigate }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const normalizedQuery = query.trim().toLowerCase();

  const results = normalizedQuery
    ? products
        .filter((product) => {
          const searchableText = [
            product.name,
            product.title,
            product.category,
            product.categoryLabel,
            product.type,
            product.collectionTag,
            product.description,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          return searchableText.includes(normalizedQuery);
        })
        .slice(0, 6)
    : [];

  function handleSubmit(e) {
    e.preventDefault();

    if (results.length > 0) {
      navigate(`/product/${results[0].id}`);
      setQuery("");
      onNavigate?.();
    }
  }

  function openProduct() {
    setQuery("");
    onNavigate?.();
  }

  return (
    <div
      className={`relative ${mobile ? "w-full" : "w-[220px] 2xl:w-[306px]"}`}
    >
      <form
        onSubmit={handleSubmit}
        className="flex h-11 w-full items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4"
      >
        <img src={searchIcon} alt="Search" className="h-4 w-4 shrink-0" />

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search drops, pieces..."
          autoComplete="off"
          className="relative z-10 min-w-0 flex-1 bg-transparent text-sm font-medium text-black caret-black outline-none placeholder:text-gray-500"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-lg text-gray-400 hover:text-black"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </form>

      {normalizedQuery && (
        <div className="absolute left-0 top-full z-[100] mt-2 max-h-[420px] w-full min-w-[280px] overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
          {results.length > 0 ? (
            <>
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Search Results ({results.length})
              </p>

              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={openProduct}
                  className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100"
                >
                  <img
                    src={product.image || product.img}
                    alt={product.name}
                    className="h-14 w-12 shrink-0 rounded-md bg-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-slate-900">
                      {product.name || product.title}
                    </p>

                    <p className="mt-1 text-[10px] uppercase text-gray-400">
                      {product.category}
                    </p>

                    <p className="mt-1 text-xs font-bold text-blue-600">
                      ${product.price}
                    </p>
                  </div>
                </Link>
              ))}
            </>
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-semibold text-gray-700">
                No products found
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Try another product name or category.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  const navLinks = [
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Collections", path: "/collections" },
    { name: "Shoes", path: "/shoes" },
    { name: "Bags", path: "/bags" },
    { name: "Sale", path: "/sale" },
  ];

  function displayNavLinks() {
    const result = [];

    for (let i = 0; i < navLinks.length; i++) {
      const link = navLinks[i];

      result.push(
        <li key={link.path} className="whitespace-nowrap">
          <NavLink to={link.path} className={chooseRoute} onClick={closeMenu}>
            {link.name}
          </NavLink>

          {link.name === "Sale" && (
            <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-600" />
          )}
        </li>,
      );
    }

    return result;
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Announcement Bar */}
      <div className="w-full bg-[#F5F5F5] px-2 py-2 text-center text-[10px] tracking-wide text-[#444444] sm:text-xs">
        FREE WORLDWIDE SHIPPING ON ORDERS OVER $200 //{" "}
        <span className="font-semibold text-blue-600">CODE: NOVA24</span>
      </div>

      <nav className="mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-3 border-b border-gray-200 px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="shrink-0">
          <span className="text-xl font-extrabold tracking-tight text-black sm:text-2xl">
            URBANOVA
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden list-none items-center gap-5 p-0 text-xs font-semibold uppercase xl:flex 2xl:gap-8 2xl:text-sm">
          {displayNavLinks()}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Desktop Search */}
          <div className="hidden lg:block">
            <SearchBox />
          </div>

          {/* Favorites */}
          <button
            type="button"
            aria-label="Favorites"
            className="shrink-0 transition-transform hover:scale-110"
          >
            <img src={fav} alt="Favorites" className="h-5 w-5 object-contain" />
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            onClick={closeMenu}
            aria-label="Shopping cart"
            className="relative shrink-0 transition-transform hover:scale-110"
          >
            <img src={cart} alt="Cart" className="h-5 w-5 object-contain" />

            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-2 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold leading-none text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-2xl text-black transition-colors hover:bg-gray-100 xl:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-visible border-b border-gray-200 bg-white transition-all duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[650px] opacity-100"
            : "max-h-0 overflow-hidden border-transparent opacity-0"
        }`}
      >
        <div className="space-y-5 px-5 py-5">
          {/* Mobile Search */}
          <SearchBox mobile onNavigate={closeMenu} />

          {/* Mobile Links */}
          <ul className="m-0 flex list-none flex-col gap-5 p-0 text-sm font-semibold uppercase">
            {displayNavLinks()}
          </ul>
        </div>
      </div>
    </header>
  );
}
