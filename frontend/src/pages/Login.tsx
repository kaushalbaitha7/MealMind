
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Leaf, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5ED] px-5 py-12">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-xl shadow-[#34483B]/5 md:p-10">

        <Link to="/" className="flex items-center justify-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A8B89A]">
            <Leaf size={25} />
          </div>
          <span className="text-2xl font-black text-[#34483B]">
            meal<span className="text-[#91A47F]">mind.</span>
          </span>
        </Link>

        <div className="mt-10 text-center">
          <h1 className="text-3xl font-black text-[#34483B]">
            Welcome back!
          </h1>
          <p className="mt-3 text-sm text-[#819080]">
            Sign in to continue your food journey.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-9 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email address
            </label>
            <div className="flex items-center gap-3 rounded-xl bg-[#F2F3EC] px-4 py-4">
              <Mail size={19} className="text-[#819080]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>
            <div className="flex items-center gap-3 rounded-xl bg-[#F2F3EC] px-4 py-4">
              <Lock size={19} className="text-[#819080]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#34483B] py-4 font-bold text-white transition hover:bg-[#506A55]"
          >
            Sign in <ArrowRight size={18} />
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#819080]">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-[#60765B]">
            Create one
          </Link>
        </p>

        <Link to="/" className="mt-6 block text-center text-sm text-[#819080] hover:text-[#34483B]">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default Login;