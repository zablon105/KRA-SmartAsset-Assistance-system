import { NavLink, useLocation, useNavigate } from "react-router";
import {
  LayoutGrid, Archive, ClipboardList, ShieldCheck,
  Wrench, BarChart2, Bell, Users, Settings, ArrowLeftRight,
  QrCode, HardDrive, Shield, FileText, Database, Lock, User, LogOut, X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import KraLogo from "./KraLogo";

const OFFICER_NAV = [
  { to: "/officer", label: "Dashboard", icon: LayoutGrid, exact: true },
  { to: "/officer/assets", label: "Assets", icon: Archive },
  { to: "/officer/assignments", label: "Asset Assignment", icon: ClipboardList },
  { to: "/officer/transfers", label: "Asset Transfers", icon: ArrowLeftRight },
  { to: "/officer/clearance", label: "ICT Clearance", icon: ShieldCheck },
  { to: "/officer/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/officer/qr-scanner", label: "QR Scanner", icon: QrCode },
  { to: "/officer/reports", label: "Reports", icon: BarChart2 },
  { to: "/officer/notifications", label: "Notifications", icon: Bell, badge: 6 },
  { to: "/officer/profile", label: "Profile", icon: User },
  { to: "/officer/settings", label: "Settings", icon: Settings },
];

const EMPLOYEE_NAV = [
  { to: "/employee", label: "Dashboard", icon: LayoutGrid, exact: true },
  { to: "/employee/assets", label: "My Assets", icon: HardDrive },
  { to: "/employee/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/employee/clearance", label: "Clearance", icon: ShieldCheck },
  { to: "/employee/notifications", label: "Notifications", icon: Bell, badge: 5 },
  { to: "/employee/profile", label: "Profile", icon: User },
];

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutGrid, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/roles", label: "Roles & Permissions", icon: Shield },
  { to: "/admin/audit-logs", label: "Audit Logs", icon: FileText },
  { to: "/admin/settings", label: "System Settings", icon: Settings },
  { to: "/admin/backup", label: "Database Backup", icon: Database },
  { to: "/admin/security", label: "Security", icon: Lock },
  { to: "/admin/notifications", label: "Notifications", icon: Bell, badge: 4 },
  { to: "/admin/profile", label: "Profile", icon: User },
];

export default function Sidebar({ mobileOpen = false, onCloseMobile = () => {} }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active nav items list based on current path or user role
  let navItems = OFFICER_NAV;
  const path = location.pathname;

  if (path.startsWith("/admin") || user?.role === "admin") {
    navItems = ADMIN_NAV;
  } else if (path.startsWith("/employee") || path === "/" || user?.role === "employee") {
    navItems = EMPLOYEE_NAV;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#0f172a] text-white">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-red-800/60 bg-gradient-to-r from-[#d91424] to-[#b91c1c] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shadow-lg shrink-0 overflow-hidden">
            <KraLogo emblemHeight={28} showWordmark={false} />
          </div>
          <div>
            <h1 className="text-xs font-black text-white uppercase tracking-wider leading-tight">
              KENYA REVENUE <br />
              <span className="text-amber-300 font-extrabold">AUTHORITY</span>
            </h1>
            <p className="text-[10px] text-red-100/90 font-medium mt-0.5 tracking-tight">
              SmartAsset System
            </p>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg bg-black/20 text-white hover:bg-black/40 transition-colors cursor-pointer"
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, exact, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? "bg-[#e11c24] text-white shadow-md border-l-4 border-amber-400"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`
            }
          >
            <div className="flex items-center gap-3">
              <Icon size={16} className="shrink-0" />
              <span>{label}</span>
            </div>
            {badge && (
              <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-full bg-red-500/20 text-red-300 border border-red-500/40">
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Session Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/60">
        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/40 flex items-center justify-center font-bold text-amber-300 text-xs shrink-0">
              {user?.username ? user.username.charAt(0).toUpperCase() : "K"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {user?.first_name ? `${user.first_name} ${user.last_name}` : (user?.username || "Staff User")}
              </p>
              <p className="text-[10px] text-slate-400 capitalize truncate">
                {user?.role || "Employee"}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-md hover:bg-red-950/60 text-slate-400 hover:text-red-400 transition-colors shrink-0"
            title="Log Out"
            aria-label="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (>= 1024px) */}
      <aside className="hidden lg:flex w-64 shrink-0 h-screen sticky top-0 border-r border-slate-800 shadow-xl z-30">
        {navContent}
      </aside>

      {/* Mobile Off-Canvas Drawer (< 1024px) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer container */}
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
