import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff, Shield, LayoutGrid, HardDrive, ChevronDown, ChevronUp } from "lucide-react";
import KraLogo from "../../components/KraLogo";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showDemoLogins, setShowDemoLogins] = useState(false);
  const { login, loginAsRole, error } = useAuth();
  const navigate = useNavigate();

  const roleHome = { admin: "/admin", officer: "/officer", employee: "/employee" };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const userData = await login(username, password);
      navigate(roleHome[userData?.role] || "/employee");
    } catch {
      // Error handled by AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  // Demo mode for rapid testing
  const handleQuickDemoLogin = (role) => {
    loginAsRole(role);
    navigate(roleHome[role] || "/employee");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F5F7] font-sans text-slate-800 px-4 py-8 sm:py-12">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[420px] mx-auto">
        {/* Main Sign-In Card (Always Light Theme matching KRA Portal) */}
        <div className="w-full bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 relative overflow-hidden">
          {/* Top Red KRA Accent Border */}
          <div className="h-1.5 w-full bg-[#BA0C2F] absolute top-0 left-0"></div>

          <div className="p-7 sm:p-9 pt-9 sm:pt-10">
            {/* Authentic KRA Official Logo */}
            <div className="flex justify-center mb-6">
              <KraLogo emblemHeight={46} />
            </div>

            {/* Department / Subtitle - Accurate to SmartAsset project */}
            <div className="text-center mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 block">
                ICT ASSET MANAGEMENT & DIGITAL CLEARANCE SYSTEM
              </span>
            </div>

            {/* Sign In Header */}
            <div className="mb-5 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Sign In
              </h2>
              <p className="text-xs text-slate-500 mt-1 font-normal">
                Enter your KRA staff credentials to continue.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Staff Number / Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Staff Number
                </label>
                <input
                  type="text"
                  placeholder="kariuki@kra.go.ke"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  required
                  autoFocus
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 pr-10 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Forgot Password Link */}
                <div className="flex justify-end mt-1.5">
                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-[#BA0C2F] hover:text-[#900A25] hover:underline transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              {/* Error Banner */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg font-medium">
                  {error}
                </div>
              )}

              {/* Primary Sign In Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 sm:py-3 bg-[#BA0C2F] hover:bg-[#A00A27] active:bg-[#8A0921] text-white font-semibold text-sm rounded-lg shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Official KRA Security Disclaimer Box */}
            <div className="mt-6 p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-center">
              <p className="text-[11px] text-slate-600 font-medium">
                This system is for <span className="font-bold">authorised KRA ICT staff only</span>.
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Unauthorised access is a violation of KRA ICT Policy.
              </p>
            </div>

            {/* Account Registration Link */}
            <div className="mt-4 text-center text-xs text-slate-500">
              New staff member?{" "}
              <Link
                to="/register"
                className="text-[#BA0C2F] font-bold hover:underline transition-colors ml-1"
              >
                Register Account
              </Link>
            </div>

            {/* Collapsible Quick Demo Logins */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowDemoLogins(!showDemoLogins)}
                className="w-full flex items-center justify-between text-[11px] font-semibold text-slate-400 hover:text-slate-600 py-1"
              >
                <span>Quick Demo Accounts (1-Click Test)</span>
                {showDemoLogins ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              {showDemoLogins && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("admin")}
                    className="py-1.5 px-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <Shield size={13} />
                    <span>Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("officer")}
                    className="py-1.5 px-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <LayoutGrid size={13} />
                    <span>Officer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("employee")}
                    className="py-1.5 px-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <HardDrive size={13} />
                    <span>Employee</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Below Card */}
        <div className="mt-5 text-center text-[11px] text-slate-400">
          © Kenya Revenue Authority 2026 · SmartAsset Assistance & Digital Clearance System
        </div>
      </div>
    </div>
  );
}
