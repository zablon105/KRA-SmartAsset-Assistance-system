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
      // Login failed; error is displayed by AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  // Demo mode for testing without requiring credentials
  const handleQuickDemoLogin = (role) => {
    loginAsRole(role);
    navigate(roleHome[role] || "/employee");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F5F7] dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 px-4 py-8 sm:py-12 transition-colors">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto">
        {/* Main Sign-In Card */}
        <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-all">
          {/* Top Red KRA Accent Border */}
          <div className="h-1.5 w-full bg-[#BA0C2F] absolute top-0 left-0"></div>

          <div className="p-7 sm:p-9 pt-8 sm:pt-10">
            {/* KRA Official Logo */}
            <div className="flex justify-center mb-6">
              <KraLogo size="lg" center />
            </div>

            {/* Department / System Subtitle */}
            <div className="text-center mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 block">
                ICT ASSET & DIGITAL CLEARANCE CENTRE
              </span>
            </div>

            {/* Sign In Header */}
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Sign In
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your KRA staff credentials to continue.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Staff Number / Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Staff Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. jmwangi or kariuki@kra.go.ke"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  required
                  autoFocus
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 pr-10 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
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
                <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 text-xs p-3 rounded-lg font-medium">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 sm:py-3 bg-[#BA0C2F] hover:bg-[#A00A27] active:bg-[#8A0921] text-white font-semibold text-sm rounded-lg shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Official KRA Security Disclaimer Box */}
            <div className="mt-6 p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-xl text-center">
              <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                This system is for <span className="font-bold">authorised KRA ICT staff only</span>.
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                Unauthorised access is a violation of KRA ICT Policy.
              </p>
            </div>

            {/* Account registration link */}
            <div className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
              New staff member?{" "}
              <Link
                to="/register"
                className="text-[#BA0C2F] font-bold hover:underline transition-colors ml-1"
              >
                Register Account
              </Link>
            </div>

            {/* Collapsible Quick Demo Logins for Testing & Evaluation */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowDemoLogins(!showDemoLogins)}
                className="w-full flex items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 py-1"
              >
                <span>Quick Demo Accounts (1-Click Test)</span>
                {showDemoLogins ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {showDemoLogins && (
                <div className="grid grid-cols-3 gap-2 mt-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("admin")}
                    className="py-2 px-1 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <Shield size={14} />
                    <span>Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("officer")}
                    className="py-2 px-1 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <LayoutGrid size={14} />
                    <span>Officer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("employee")}
                    className="py-2 px-1 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold text-[11px] rounded-lg transition-all flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <HardDrive size={14} />
                    <span>Employee</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Below Card */}
        <div className="mt-6 text-center text-[11px] text-slate-500 dark:text-slate-400">
          © Kenya Revenue Authority 2026 · SmartAsset & Clearance Management System
        </div>
      </div>
    </div>
  );
}
