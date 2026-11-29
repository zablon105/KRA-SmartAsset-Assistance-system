import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import KraLogo from "../../components/KraLogo";

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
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
                CREDENTIAL RECOVERY PORTAL
              </span>
            </div>

            <div className="mb-6 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Forgot Password
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your registered KRA email or Staff Number to receive a secure password reset link.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl p-5 mb-5 text-left">
                <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300 text-xs mb-1.5">
                  <CheckCircle2 size={16} /> Reset Link Sent Successfully
                </div>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-relaxed">
                  We have dispatched instructions to your official email inbox. Please click the link within 15 minutes to reset your credentials.
                </p>
                <div className="mt-4">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#BA0C2F] hover:underline"
                  >
                    <ArrowLeft size={14} /> Back to Sign In
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Staff Number or Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="kariuki@kra.go.ke or Staff ID"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 sm:py-3 bg-[#BA0C2F] hover:bg-[#A00A27] active:bg-[#8A0921] text-white font-semibold text-sm rounded-lg shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "Sending Request..." : "Send Password Reset Link"}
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
                Locked out of your account? Contact <span className="font-bold">KRA ICT Service Desk</span> at ext. 4444.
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
