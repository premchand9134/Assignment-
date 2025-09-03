import { useState } from "react";
import { api } from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const requestOtp = async () => {
    setError(null); setLoading(true);
    try {
      const res = await api.post("/auth/signup/request-otp", { name, dob, email });
      setOtpSent(true);
      if (res.data?.devOTP) setDevOtp(res.data.devOTP);
    } catch (e: any) {
      setError(e.response?.data?.message || "Failed to send OTP");
    } finally { setLoading(false); }
  };

  const verify = async () => {
    setError(null); setLoading(true);
    try {
      const res = await api.post("/auth/signup/verify", { name, dob, email, otp });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (e: any) {
      setError(e.response?.data?.message || "Verification failed");
    } finally { setLoading(false); }
  };

  const googleHref = (import.meta.env.VITE_API_URL || "http://localhost:4000/api") + "/auth/google";

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold mb-1">Sign up</h1>
        <p className="text-xs text-gray-500 mb-4">Sign up to enjoy HD Notes</p>

        {!otpSent ? (
          <div className="space-y-3">
            <Input label="Your Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <Input label="Date of Birth" type="date" value={dob} onChange={(e)=>setDob(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            {error && <div className="text-sm text-red-600">{error}</div>}
            <Button onClick={requestOtp} disabled={loading}>{loading ? "Sending..." : "Get OTP"}</Button>

            <div className="my-3 flex items-center gap-2"><div className="h-px bg-gray-200 flex-1" /><div className="text-xs text-gray-400">or</div><div className="h-px bg-gray-200 flex-1" /></div>
            <a href={googleHref} className="block"><button className="w-full rounded-xl px-4 py-3 font-medium border border-gray-200 bg-white hover:bg-gray-50 transition">Continue with Google</button></a>
            <div className="text-xs text-center text-gray-500">Already have an account? <Link to="/signin" className="text-blue-600">Sign in</Link></div>
            {devOtp && <div className="text-xs text-gray-500">Dev OTP: <span className="font-mono">{devOtp}</span></div>}
          </div>
        ) : (
          <div className="space-y-3">
            <Input label="Email" type="email" value={email} disabled />
            <Input label="OTP" value={otp} onChange={(e)=>setOtp(e.target.value)} />
            {error && <div className="text-sm text-red-600">{error}</div>}
            <Button onClick={verify} disabled={loading}>{loading ? "Verifying..." : "Verify & Continue"}</Button>
          </div>
        )}
      </div>
    </div>
  );
}
