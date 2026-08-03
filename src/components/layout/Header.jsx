import { useIsFetching } from "@tanstack/react-query";
import {
  Bell,
  CloudCog,
  Menu,
  Moon,
  Sun,
} from "lucide-react";
import { productKeys } from "../../utils/queryKeys";

export default function Header({
  onMenuClick,
  theme,
  onToggleTheme,
}) {
  const activeProductRequests = useIsFetching({
    queryKey: productKeys.all,
  });

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-button menu-button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <span className="header-eyebrow">
            Product workspace
          </span>
          <h1>QueryDesk Pro</h1>
        </div>
      </div>

      <div className="header-actions">
        <div
          className={`global-fetch-status ${
            activeProductRequests > 0 ? "fetching" : ""
          }`}
          role="status"
        >
          <CloudCog
            className={
              activeProductRequests > 0 ? "spinner" : ""
            }
            size={18}
          />

          <span>
            {activeProductRequests > 0
              ? `${activeProductRequests} request running`
              : "API synchronized"}
          </span>
        </div>

        <button
          type="button"
          className="icon-button theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${
            theme === "light" ? "dark" : "light"
          } mode`}
          title={`Switch to ${
            theme === "light" ? "dark" : "light"
          } mode`}
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>

        <button
          type="button"
          className="icon-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="header-profile">
          <div className="profile-avatar">QA</div>

          <div>
            <strong>Qabool Ali</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}