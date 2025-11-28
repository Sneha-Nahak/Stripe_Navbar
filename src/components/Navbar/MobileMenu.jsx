import { useState } from "react";
import { ChevronLeft, ExternalLink } from "lucide-react";
import IconMapper from "./IconMapper";
import "../../styles/mobile.css";

export default function MobileMenu({ items, isOpen, onClose }) {
  const [activeMenu, setActiveMenu] = useState(null);

  const openSubMenu = (menu) => {
    setActiveMenu(menu);
  };

  const goBack = () => {
    setActiveMenu(null);
  };

  const closeMenu = () => {
    setActiveMenu(null);
    onClose();
  };

  return (
    <div className={`mobile-overlay ${isOpen ? "open" : ""}`}>
      <div className="mobile-panel">

        {/* HEADER */}
        <div className="mobile-header">
          {activeMenu ? (
            <button className="mobile-back-btn" onClick={goBack}>
              <ChevronLeft size={20} />
              <span>Back</span>
            </button>
          ) : (
            <button className="mobile-close-btn" onClick={closeMenu}>
              ✕
            </button>
          )}
        </div>

        {/* MENU CONTENT */}
        <div className="mobile-content">
          {!activeMenu &&
            <ul className="mobile-menu-list">
              {items.map((item) => (
                <li key={item.menu}>
                  {item.sections ? (
                    <button
                      className="mobile-menu-item"
                      onClick={() => openSubMenu(item)}
                    >
                      {item.menu}
                      <span className="arrow">›</span>
                    </button>
                  ) : (
                    <a
                      href={item.url}
                      className="mobile-menu-item"
                      onClick={closeMenu}
                    >
                      {item.menu}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          }

          {/* SUBMENU */}
          {activeMenu && (
            <div className="mobile-submenu">
              <h2 className="mobile-submenu-title">{activeMenu.menu}</h2>

              {activeMenu.sections.map((section, idx) => (
                <div className="mobile-section" key={idx}>
                  <h3 className="mobile-section-title">{section.title}</h3>

                  <ul>
                    {section.items.map((item, i) => (
                      <li key={i}>
                        <a
                          href={item.url}
                          className="mobile-section-item"
                          onClick={closeMenu}
                          target={item.external ? "_blank" : "_self"}
                          rel={item.external ? "noopener noreferrer" : ""}
                        >
                          <IconMapper name={item.icon} size={18} />
                          <span>{item.label}</span>
                          {item.external && <ExternalLink size={14} />}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FOOTER CTA */}
        <div className="mobile-footer">
          <button className="mobile-cta-secondary">Sign in</button>
          <button className="mobile-cta-primary">Contact sales</button>
        </div>

      </div>
    </div>
  );
}
