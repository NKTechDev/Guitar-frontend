import { useState } from "react";
import axios from "axios";
import { Mail } from "lucide-react";
import { BASE_URL } from "../constant";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${BASE_URL}/forgot-password`, { email });
      setMessage(res.data.message);
      setError("");
      setStep(2);
    } catch (err) {
      setMessage("");
      setError(err.response?.data?.message || "Something went wrong.");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center w-full px-4 py-10">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#0057C1] text-center mb-4">Forgot Password</h2>

        {message && <p className="text-green-600 text-center mb-2">{message}</p>}
        {error && <p className="text-red-600 text-center mb-2">{error}</p>}

        {step === 1 && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              <Mail size={18} className="text-[#0057C1]" />
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-[#0057C1]"
              required
            />
            <button
              type="submit"
              className="w-full bg-[#0057C1] text-white py-2 rounded-md font-semibold hover:bg-[#0046a3] transition"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-[#0057C1] text-center mb-3">Password Reset Instructions</h3>
            <p className="text-sm text-gray-600 text-center mb-4">
              We've sent a password reset link to your email address. Please check your inbox (and spam folder).
              <br />
              <strong>⚠️ For security reasons, we do not allow password resets directly from this page.</strong>
              <br />
              Please use the link provided in the email to securely reset your password.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
