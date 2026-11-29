import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Eye, EyeOff, CheckCircle2, ArrowLeft } from "lucide-react";
import KraLogo from "../../components/KraLogo";

export default function ResetPassword() {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F5F7] dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 px-4 py-8 sm:py-12 transition-colors">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto">
        <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-all">
          {/* Top Red KRA Accent Border */}
          <div className="h-1.5 w-full bg-[#BA0C2F] absolute top-0 left-0"></div>

          <div className="p-7 sm:p-9 pt-8 sm:pt-10">
            {/* KRA Official Logo */}
            <div className="flex justify-center mb-6">
              <KraLogo size="lg" center />
            </div>

            <div className="text-center mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 block">
                SECURITY CREDENTIAL UPDATE
              </span>
            </div>

            <div className="mb-6 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Set New Password
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Create a strong new password for your official KRA account.
              </p>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 text-xs p-3 rounded-lg font-medium">
                {error}
              </div>
            )}

            {success ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl p-5 mb-5 text-left">
                <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300 text-xs mb-1.5">
                  <CheckCircle2 size={16} /> Password Reset Complete!
                </div>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-relaxed mb-4">
                  Your credentials have been securely updated. You can now sign in with your new password.
                </p>
                <Link
                  to="/login"
                  className="block w-full py-2.5 bg-[#BA0C2F] hover:bg-[#A00A27] text-white text-center font-bold text-xs rounded-lg transition-all"
                >
                  Proceed to Sign In
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 pr-10 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 sm:py-3 bg-[#BA0C2F] hover:bg-[#A00A27] active:bg-[#8A0921] text-white font-semibold text-sm rounded-lg shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "Updating..." : "Update Password"}
                </button>

                <div className="mt-4 text-center">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <ArrowLeft size={14} /> Back to Sign In
                  </Link>
                </div>
              </form>
            )}

            <div className="mt-6 p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-xl text-center">
              <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                Password must contain at least 8 characters, with letters and numbers.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-[11px] text-slate-500 dark:text-slate-400">
          © Kenya Revenue Authority 2026 · SmartAsset & Clearance Management System
        </div>
      </div>
    </div>
  );
}
