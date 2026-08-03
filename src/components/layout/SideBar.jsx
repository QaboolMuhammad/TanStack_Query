import { Boxes, LayoutDashboard, PackageSearch, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    {
      path: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
      end: true,
    },
    {
      path: "/products",
      label: "Products",
      icon: PackageSearch,
    },
  ];

  return (
    <>
      <button
        type="button"
        className={`sidebar-backdrop ${isOpen ? "show" : ""}`}
        onClick={onClose}
        aria-label="Close sidebar"
      />

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Boxes size={23} />
          </div>

          <div>
            <strong>QueryDesk</strong>
            <span>PRO</span>
          </div>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-navigation" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-info">
          <span className="status-dot" />
          <div>
            <strong>JSON Server</strong>
            <small>localhost:3001</small>
          </div>
        </div>
      </aside>
    </>
  );
}