import IconMapper, { ExternalLink } from "./IconMapper";
import "../../styles/megamenu.css";

export default function MegaMenu({ sections, isOpen }) {
  return (
    <div className={`mega-menu ${isOpen ? "open" : ""}`}>
      <div className="mega-menu-inner">

        {sections.map((section, idx) => (
          <div key={idx} className="mega-section">
            
            <h3 className="mega-title">{section.title}</h3>

            <ul className="mega-grid">
              {section.items.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.url}
                    className="mega-item"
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

            {idx < sections.length - 1 && <div className="mega-divider" />}
          </div>
        ))}

      </div>
    </div>
  );
}
