
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { Zap, ArrowRight, Eye, EyeOff } from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  
return (
  <main className="auth-page box-border flex min-h-screen w-full items-center justify-center bg-[#f4f5fa] px-4 py-8 sm:px-6">

    <div className="box-border flex w-full max-w-[440px] flex-col items-center">

      {/* Logo */}
      <div className="mb-6 flex w-full items-center justify-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
          <Zap size={24} />
        </div>
        <span className="text-2xl font-bold tracking-tight text-slate-900">
          ActionFlow
        </span>
      </div>

      {/* Registration card */}
      <div className="box-border w-full rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:px-8 sm:py-9">

        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
            Get started
          </p>

          <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Set up your workspace and start turning ideas into action.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">

          <div className="flex w-full flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-slate-700">
              Full name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              required
              className="box-border h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="flex w-full flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              autoComplete="email"
              required
              className="box-border h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="flex w-full flex-col gap-2">
            <label htmlFor="password" className="text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="relative w-full">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={8}
                required
                className="box-border h-12 w-full rounded-lg border border-slate-300 bg-white px-4 pr-12 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <p className="text-xs leading-5 text-slate-400">
              Password must contain at least 8 characters.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="my-6 flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="shrink-0 text-[10px] font-semibold tracking-wider text-slate-400">
            ALREADY HAVE AN ACCOUNT?
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <Link
          to="/login"
          className="flex h-12 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
        >
          Sign in instead
        </Link>
      </div>

      <p className="mt-5 text-center text-xs text-slate-400">
        Your workspace. Your plans. Your progress.
      </p>
    </div>
  </main>
);

}

export default Register;
