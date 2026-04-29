import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Leaf } from "lucide-react";
import Button from "../components/Button";
import { supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // 🔐 LOGIN FUNCTION
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      // 🔽 ADDED: Send login success email
      if (data?.user) {
        try {
          await fetch(
            "https://zkpdxblnlxqmcrokeanx.supabase.co/functions/v1/send-login-email",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
              },
              body: JSON.stringify({
                email: data.user.email,
              }),
            }
          );
        } catch (emailErr) {
          // Non-blocking: login still succeeds even if email fails
          console.error("Login email trigger failed:", emailErr);
        }
      }
      // 🔼 END ADDED

      navigate("/account"); // redirect after login
    }
  };

  // 📩 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    setError(null);
    setSuccess(null);

    if (!email) {
      setError("Please enter your email first.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess("Password reset link sent to your email.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-100 via-cream-100 to-forest-50 py-16">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          
          {/* HEADER */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-500 rounded-full mb-4">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-forest-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              Login to continue your sustainable journey
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-600 text-sm">
              {success}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* REMEMBER + FORGOT */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-forest-600 rounded focus:ring-forest-500"
                />
                <span className="text-sm text-gray-700">Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-forest-600 hover:text-forest-700 font-medium"
              >
                Forgot Password?
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <Button type="submit" fullWidth size="lg" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* SIGNUP LINK */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-forest-600 hover:text-forest-700 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>

          {/* FOOTER */}
          <div className="mt-8 pt-6 border-t">
            <p className="text-sm text-gray-500 text-center">
              By logging in, you agree to our{" "}
              <Link
                to="/terms"
                className="text-forest-600 hover:text-forest-700"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy"
                className="text-forest-600 hover:text-forest-700"
              >
                Privacy Policy
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
