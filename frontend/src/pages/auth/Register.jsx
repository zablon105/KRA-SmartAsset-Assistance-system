import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, ShieldCheck, CheckCircle2, Circle } from "lucide-react";
import KraLogo from "../../components/KraLogo";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    employee_id: "",
    email: "",
    department: "ICT Department",
    station: "Times Tower - Nairobi",
    phone: "",
    role: "employee",
    password: "",
    confirm_password: "",
    agree_terms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Dynamic Password Validation Checks
  const passwordChecks = useMemo(() => {
    const pwd = formData.password;
    return {
      minLength: pwd.length >= 8,
      hasUpper: /[A-Z]/.test(pwd),
      hasLower: /[a-z]/.test(pwd),
      hasNumber: /[0-9]/.test(pwd),
    };
  }, [formData.password]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.agree_terms) {
      setError("Please acknowledge the KRA ICT Equipment & Asset Usage Policy.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F5F7] dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 px-4 py-8 sm:py-12 transition-colors">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-xl mx-auto">
        {/* Main Registration Card */}
        <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-all">
          {/* Top Red KRA Accent Border */}
          <div className="h-1.5 w-full bg-[#BA0C2F] absolute top-0 left-0"></div>

          <div className="p-6 sm:p-9 pt-8 sm:pt-10">
            {/* KRA Official Logo */}
            <div className="flex justify-center mb-5">
              <KraLogo size="lg" center />
            </div>

            {/* Department / System Subtitle */}
            <div className="text-center mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 block">
                ICT ASSET & DIGITAL CLEARANCE SYSTEM
              </span>
            </div>

            {/* Header */}
            <div className="mb-6 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Staff Onboarding & Registration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your official KRA employment details to create your access account.
              </p>
            </div>

            {error && (
              <div className="mb-5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 text-xs p-3 rounded-lg font-medium">
                {error}
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    placeholder="e.g. Kariuki Mwangi"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>

                {/* Staff / Employee ID */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Staff Number
                  </label>
                  <input
                    type="text"
                    name="employee_id"
                    required
                    placeholder="e.g. KRA-10492"
                    value={formData.employee_id}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Official Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="kariuki@kra.go.ke"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Mobile Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+254 7XX XXX XXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Station */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Duty Station
                  </label>
                  <select
                    name="station"
                    value={formData.station}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  >
                    <option value="Times Tower - Nairobi">Times Tower - Nairobi</option>
                    <option value="Mombasa Port">Mombasa Port</option>
                    <option value="Eldoret Office">Eldoret Office</option>
                    <option value="Kisumu Regional">Kisumu Regional</option>
                    <option value="Nakuru Station">Nakuru Station</option>
                    <option value="JKIA Airport">JKIA Airport</option>
                    <option value="Malaba Border">Malaba Border</option>
                  </select>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Department
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                  >
                    <option value="ICT Department">ICT Department</option>
                    <option value="Domestic Taxes">Domestic Taxes</option>
                    <option value="Customs & Border Control">Customs & Border Control</option>
                    <option value="Intelligence & Strategic Operations">Intelligence & Strategic Operations</option>
                    <option value="Corporate Support Services">Corporate Support Services</option>
                  </select>
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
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
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirm_password"
                      required
                      placeholder="••••••••"
                      value={formData.confirm_password}
                      onChange={handleChange}
                      className="w-full px-3.5 pr-10 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#BA0C2F]/20 focus:border-[#BA0C2F] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password strength mini checklist */}
              {formData.password && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1.5">
                    {passwordChecks.minLength ? (
                      <CheckCircle2 size={13} className="text-emerald-600" />
                    ) : (
                      <Circle size={13} className="text-slate-400" />
                    )}
                    <span>8+ characters</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {passwordChecks.hasUpper && passwordChecks.hasLower ? (
                      <CheckCircle2 size={13} className="text-emerald-600" />
                    ) : (
                      <Circle size={13} className="text-slate-400" />
                    )}
                    <span>Upper & lowercase</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {passwordChecks.hasNumber ? (
                      <CheckCircle2 size={13} className="text-emerald-600" />
                    ) : (
                      <Circle size={13} className="text-slate-400" />
                    )}
                    <span>Contains number</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#BA0C2F]" />
                    <span>KRA Domain Auth</span>
                  </div>
                </div>
              )}

              {/* Policy acknowledgment */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agree_terms"
                    checked={formData.agree_terms}
                    onChange={handleChange}
                    className="mt-0.5 rounded border-slate-300 text-[#BA0C2F] focus:ring-[#BA0C2F]"
                  />
                  <span>
                    I confirm that I am a recognized employee of Kenya Revenue Authority and agree to comply with the{" "}
                    <span className="font-semibold text-[#BA0C2F]">KRA ICT Security & Asset Policy</span>.
                  </span>
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 sm:py-3 bg-[#BA0C2F] hover:bg-[#A00A27] active:bg-[#8A0921] text-white font-semibold text-sm rounded-lg shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Registering..." : "Create Account"}
              </button>
            </form>

            {/* Official KRA Security Disclaimer Box */}
            <div className="mt-6 p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-xl text-center">
              <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                All staff registrations are verified against the <span className="font-bold">KRA HR & ICT Directory</span>.
              </p>
            </div>

            {/* Sign in link */}
            <div className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#BA0C2F] font-bold hover:underline transition-colors ml-1"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-[11px] text-slate-500 dark:text-slate-400">
          © Kenya Revenue Authority 2026 · SmartAsset & Clearance Management System
        </div>
      </div>
    </div>
  );
}
