import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ArrowLeftRight,
  Settings,
  X,
  Wallet,
} from "lucide-react";
import { useSidebar } from "../../context/SidebarContext";
import { useTheme } from "../../context/ThemeContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/groups", label: "Groups", icon: Users },
  { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const { isOpen, close } = useSidebar();
  const { theme } = useTheme();
  const location = useLocation();
  const isDark = theme === "dark";

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={close}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 flex flex-col
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          ${isDark ? "bg-[#0a0a0a] border-r border-white/10" : "bg-white border-r border-gray-200"}
        `}
      >
        <div
          className={`flex items-center justify-between p-6 ${isDark ? "border-b border-white/10" : "border-b border-gray-200"}`}
        >
          <div className="flex items-center gap-2">
            <Wallet
              className={`w-7 h-7 ${isDark ? "text-white" : "text-gray-900"}`}
            />
            <span
              className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
            >
              MOOLRE
            </span>
          </div>
          <button
            onClick={close}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.to ||
              location.pathname.startsWith(item.to + "/");
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={close}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 relative
                  ${
                    isActive
                      ? isDark
                        ? "bg-white/10 text-white border-l-2 border-white pl-[calc(0.75rem-2px)]"
                        : "bg-gray-100 text-gray-900 border-l-2 border-white pl-[calc(0.75rem-2px)]"
                      : isDark
                        ? "text-gray-400 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div
          className={`p-4 ${isDark ? "border-t border-white/10" : "border-t border-gray-200"}`}
        >
          <div
            className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            TrustLedger Admin v1.0
          </div>
        </div>
      </aside>
    </>
  );
}
