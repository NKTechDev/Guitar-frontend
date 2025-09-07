import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { BASE_URL } from "../constant";

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        mobilePhone: "",
        password: "",
        confirmPassword: "",
        otp: "",
        consent: false,
    });

    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [otpMessage, setOtpMessage] = useState("");
    const [otpColor, setOtpColor] = useState("text-gray-500");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingOtp, setLoadingOtp] = useState(false);
    const [modal, setModal] = useState({ show: false, message: "", success: false });
    const [profileImage, setProfileImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);



    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    };

    const sendOtp = async () => {
        setLoadingOtp(true);
        try {
            await axios.post(`${BASE_URL}/send-otp`, { email: formData.email });
            setOtpSent(true);
            setOtpColor("text-green-600");
            setOtpMessage("OTP sent to your email.");
        } catch {
            setOtpColor("text-red-600");
            setOtpMessage("Failed to send OTP.");
        }
        setLoadingOtp(false);
    };

    const verifyOtp = async () => {
        setLoadingOtp(true);
        try {
            await axios.post(`${BASE_URL}/verify-otp`, {
                email: formData.email,
                otp: formData.otp,
            });
            setOtpVerified(true);
            setOtpColor("text-green-600");
            setOtpMessage("✅ OTP verified successfully.");
        } catch {
            setOtpVerified(false);
            setOtpColor("text-red-600");
            setOtpMessage("Invalid OTP.");
        }
        setLoadingOtp(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!otpVerified || formData.password !== formData.confirmPassword) return;

        setLoading(true);
        try {
            const data = new FormData();

            // Append form fields
            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            // Append the profile image if available
            if (profileImage) {
                data.append("profileImage", profileImage);
            }

            const res = await axios.post(`${BASE_URL}/register`, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            // ✅ Save token and expiration
            const accessToken = res.data.accessToken;
            const expiresIn = res.data.expiresIn || 30 * 24 * 60 * 60;
            const expirationTime = Date.now() + expiresIn * 1000;

            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("tokenExpiration", expirationTime);

            // ✅ Show modal
            setModal({
                show: true,
                message: res.data.message || "Registration successful!",
                success: true,
            });

            // Your modal logic and setTimeout
            setTimeout(() => {
                // Set modal to hide
                setModal({ show: false, message: "", success: false });

                // Navigate to the homepage
                navigate('/');

                // Reload the page
                window.location.reload();
            }, 2000); // 2 seconds delay

        } catch (error) {
            setModal({
                show: true,
                message: error.response?.data?.message || "Registration failed.",
                success: false,
            });

            setTimeout(() => {
                setModal({ show: false, message: "", success: false });
            }, 3000);
        }

        setLoading(false);
    };




    return (
        <div className="w-full min-h-[calc(100vh-4rem)] p-6 bg-gray-50 flex justify-center">
            <div className="w-full max-w-md bg-white p-6">
                <h2 className="text-2xl font-bold text-[#0057C1] mb-6 text-center">Create Your Account</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Profile Image Upload */}
                    <div className="flex flex-col items-center gap-3">
                        <label className="text-sm font-semibold text-gray-800">Profile Picture</label>

                        {previewUrl ? (
                            <img
                                src={previewUrl}
                                alt="Preview"
                                className="w-24 h-24 rounded-full object-cover border-2 border-[#0057C1] shadow-md"
                            />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-[#C7D2FE] flex items-center justify-center text-sm text-gray-400">
                                No Image
                            </div>
                        )}

                        <label
                            htmlFor="profileImageUpload"
                            className="mt-1 px-4 py-2 bg-[#0057C1] text-white text-sm font-medium rounded-md hover:bg-[#0046a3] cursor-pointer transition"
                        >
                            {previewUrl ? "Change Image" : "Upload Image"}
                        </label>

                        <input
                            type="file"
                            id="profileImageUpload"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    setProfileImage(file);
                                    setPreviewUrl(URL.createObjectURL(file));
                                }
                            }}
                            className="hidden"
                        />
                    </div>


                    {/* Username */}
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        className="p-3 border rounded-md w-full"
                    />

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="p-3 border rounded-md w-full"
                    />

                    {/* Mobile */}
                    <input
                        type="tel"
                        name="mobilePhone"
                        placeholder="Mobile Number (04XXXXXXXX)"
                        value={formData.mobilePhone}
                        onChange={handleChange}
                        required
                        className="p-3 border rounded-md w-full"
                    />

                    {/* Password */}
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="p-3 pr-10 border rounded-md w-full"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute top-3 right-3 text-gray-600"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {/* Confirm Password */}
                    <div className="relative">
                        <input
                            type={showConfirm ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="p-3 pr-10 border rounded-md w-full"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute top-3 right-3 text-gray-600"
                        >
                            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {formData.password &&
                        formData.confirmPassword &&
                        formData.password !== formData.confirmPassword && (
                            <p className="text-red-600 text-sm">Passwords do not match</p>
                        )}

                    {/* OTP Section */}
                    <div className="relative">
                        <input
                            type="text"
                            name="otp"
                            placeholder="Enter OTP"
                            value={formData.otp}
                            onChange={handleChange}
                            disabled={otpVerified}
                            required
                            className="p-3 pr-32 border rounded-md w-full"
                        />
                        {!otpSent ? (
                            <button
                                type="button"
                                onClick={sendOtp}
                                disabled={loadingOtp}
                                className="absolute right-2 top-1/2 -translate-y-1/2 h-[38px] px-4 text-sm rounded-md bg-[#0057C1] text-white hover:bg-[#0046a3] transition"
                            >
                                {loadingOtp ? "Sending..." : "Send OTP"}
                            </button>
                        ) : !otpVerified ? (
                            <button
                                type="button"
                                onClick={verifyOtp}
                                disabled={loadingOtp}
                                className="absolute right-2 top-1/2 -translate-y-1/2 h-[38px] px-4 text-sm rounded-md bg-green-600 text-white hover:bg-green-700 transition"
                            >
                                {loadingOtp ? "Verifying..." : "Verify"}
                            </button>
                        ) : (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 font-semibold text-sm">
                                Verified ✅
                            </span>
                        )}
                    </div>
                    <p className={`text-xs mt-1 ${otpColor}`}>{otpMessage}</p>

                    {/* Consent */}
                    <div className="flex items-start gap-2 text-sm">
                        <input
                            type="checkbox"
                            name="consent"
                            checked={formData.consent}
                            onChange={handleChange}
                            required
                        />
                        <label>
                            I agree to the{" "}
                            <a href="#" className="text-[#0057C1] font-medium hover:underline">
                                GITARRENLEHRER Privacy Policy
                            </a>
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={!otpVerified || loading}
                        className={`w-full py-3 rounded-md text-white font-semibold ${!otpVerified || loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-[#0057C1] hover:bg-[#0046a3] transition"
                            }`}
                    >
                        {loading ? "Registering..." : "Create Account"}
                    </button>
                </form>
            </div>
            {modal.show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-[90%] max-w-md">
                        <div className="mb-4">
                            <p
                                className={`text-lg font-semibold ${modal.success ? "text-green-600" : "text-red-600"}`}
                            >
                                {modal.success ? (
                                    <>
                                        <strong>Success!</strong> Your account has been successfully created. You can now log in and start your guitar learning journey with <span className="text-[#0057C1]">GuitarOnline Learner</span>. We’re excited to have you as part of our community!
                                    </>
                                ) : (
                                    <>
                                        <strong>Oops!</strong> Something went wrong during registration. Please try again. If the issue persists, feel free to reach out to our support team.
                                    </>
                                )}
                            </p>
                        </div>
                        <div className="flex justify-center">
                            <button
                                onClick={() => setModal({ show: false, message: "", success: false })}
                                className="bg-[#0057C1] text-white py-2 px-6 rounded-md font-semibold hover:bg-[#0046a3] transition"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>


    );
};

export default Register;
