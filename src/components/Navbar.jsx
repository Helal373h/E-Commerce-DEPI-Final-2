
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

import searchIcon from "../assets/navbar/search.png";
import cart from "../assets/navbar/cart.png";
import fav from "../assets/navbar/fav.png";

function chooseRoute({ isActive }) {
    return isActive
        ? "text-blue-600"
        : "text-[#222] transition-colors hover:text-blue-600";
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
        { name: "Sale", path: "/sale" },
    ];

    function displayNavLinks() {
        const result = [];

        for (let i = 0; i < navLinks.length; i++) {
            const link = navLinks[i];

            result.push(
                <li key={link.path} className="whitespace-nowrap">
                    <NavLink
                        to={link.path}
                        className={chooseRoute}
                        onClick={closeMenu}
                    >
                        {link.name}
                    </NavLink>

                    {link.name === "Sale" && (
                        <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-600" />
                    )}
                </li>
            );
        }

        return result;
    }

    return (
        <header className="sticky top-0 z-50 w-full bg-white">

            {/* Announcement Bar */}
            <div className="w-full bg-[#F5F5F5] px-2 py-2 text-center text-[10px] tracking-wide text-[#444444] sm:text-xs">
                FREE WORLDWIDE SHIPPING ON ORDERS OVER $200 //{" "}
                <span className="font-semibold text-blue-600">
                    CODE: NOVA24
                </span>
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

                    {/* Search */}
                    <div className="hidden h-11 w-[220px] items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4 lg:flex 2xl:w-[306px]">
                        <img src={searchIcon} alt="Search" className="h-4 w-4 shrink-0" />
                        <input
                            type="text"
                            placeholder="Search drops, pieces..."
                            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
                        />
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
                className={`overflow-hidden border-b border-gray-200 bg-white transition-all duration-300 xl:hidden ${
                    menuOpen
                        ? "max-h-[500px] opacity-100"
                        : "max-h-0 border-transparent opacity-0"
                }`}
            >
                <div className="space-y-5 px-5 py-5">

                    {/* Mobile Search */}
                    <div className="flex h-11 w-full items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4">
                        <img src={searchIcon} alt="Search" className="h-4 w-4" />
                        <input
                            type="text"
                            placeholder="Search drops, pieces..."
                            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
                        />
                    </div>

                    {/* Mobile Links */}
                    <ul className="m-0 flex list-none flex-col gap-5 p-0 text-sm font-semibold uppercase">
                        {displayNavLinks()}
                    </ul>
                </div>
            </div>
        </header>
    );
}
