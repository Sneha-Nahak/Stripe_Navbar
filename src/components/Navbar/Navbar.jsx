import { useState, useEffect } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { navbarItems } from "../../data/navbarData";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import logo from "../../assets/logo.svg";
import "../../styles/navbar.css";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDesktop = () => window.innerWidth > 900;

  // Close dropdown on scroll (desktop only)
  useEffect(() => {
    const close = () => {
      if (isDesktop()) setOpenMenu(null);
    };
    window.addEventListener("scroll", close);
    return () => window.removeEventListener("scroll", close);
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">

          {/* LOGO */}
          <a href="/" className="navbar-logo">
            <img src={logo} alt="Logo" />
          </a>

          {/* DESKTOP MENU */}
          <ul className="navbar-menu">
            {navbarItems.map((item) => (
              <li
                key={item.menu}
                className="navbar-item"
                onMouseEnter={() => isDesktop() && setOpenMenu(item.menu)}
                onMouseLeave={() => isDesktop() && setOpenMenu(null)}
              >
                {item.sections ? (
                  <>
                    <button
                      className={`navbar-link dropdown-trigger ${
                        openMenu === item.menu ? "active" : ""
                      }`}
                    >
                      {item.menu}
                      <ChevronDown
                        size={16}
                        className={`dropdown-arrow ${
                          openMenu === item.menu ? "rotated" : ""
                        }`}
                      />
                    </button>

                    {/* NESTED MEGA MENU — EXACT STRIPE BEHAVIOR */}
                    <MegaMenu
                      sections={item.sections}
                      isOpen={openMenu === item.menu}
                    />
                  </>
                ) : (
                  <a href={item.url} className="navbar-link">
                    {item.menu}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE BUTTONS */}
          <div className="navbar-right">
            <button className="navbar-signin">Sign in</button>
            <button className="navbar-cta">Contact sales</button>
          </div>

          {/* MOBILE BURGER */}
          <button
            className="navbar-hamburger"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <MobileMenu
        items={navbarItems}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
