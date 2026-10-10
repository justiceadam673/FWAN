import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Img from "../../../assets/img/signupimg.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import VerificationPrompt, {
  clearVerificationCooldown,
  startVerificationCooldown,
  useVerificationCooldown,
} from "../components/VerificationPrompt";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const FarmerSignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [verificationResult, setVerificationResult] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState("");
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useVerificationCooldown();

  const navigate = useNavigate();
  const { signUp } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast.warn("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const result = await signUp({ name: formData.name, email: formData.email, phone: formData.phone, password: formData.password, role: "farmer" });
      if (typeof result?.emailSent === "boolean") {
        setVerificationMessage(result.emailSent
          ? `We sent a verification link to ${formData.email}. Click it, then sign in.`
          : result.message || "We couldn't send the verification email. Please try again.");
        setVerificationResult(true);
        if (result.emailSent) setCooldown(startVerificationCooldown());
        else {
          clearVerificationCooldown();
          setCooldown(0);
        }
        return;
      }
      toast.success(result?.message || "Verification email sent! Please check your inbox.");
      navigate("/farmersignin");
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error(error.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setResending(true);
    try {
      const result = await api.auth.resendVerification(formData.email);
      setVerificationMessage(result?.message || `A verification link was sent to ${formData.email}.`);
      setCooldown(startVerificationCooldown());
      toast.success(result?.message || "Verification email sent.");
    } catch (error) {
      if (error.status === 429 || error.code === "cooldown") {
        setCooldown(startVerificationCooldown());
        toast.error("Please wait a minute before requesting another email");
      } else {
        toast.error(error.message || "Could not resend the verification email.");
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <main className='min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 md:p-8 font-[Poppins] relative overflow-hidden'>
      {/* Background Subtle Accent Glows */}
      <div className='absolute -top-32 -left-32 w-96 h-96 bg-[#3D8236]/10 rounded-full blur-[120px] pointer-events-none' />
      <div className='absolute -bottom-32 -right-32 w-96 h-96 bg-[#3D8236]/10 rounded-full blur-[120px] pointer-events-none' />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className='w-full max-w-[1100px] bg-white rounded-[28px] shadow-2xl overflow-hidden border border-gray-100 my-auto'
      >
        <div className='grid grid-cols-1 lg:grid-cols-12 min-h-[680px]'>
          {verificationResult && (
            <div className='lg:col-span-12 flex items-center justify-center p-6 sm:p-10'>
              <div className='w-full max-w-md'>
                <VerificationPrompt
                  message={verificationMessage}
                  email={formData.email}
                  seconds={cooldown}
                  loading={resending}
                  onResend={handleResendVerification}
                  signInPath='/farmersignin'
                />
              </div>
            </div>
          )}
          {/* Left Hero Image Panel (Hidden on mobile) */}
          <div className={`hidden lg:block lg:col-span-5 relative bg-slate-900 overflow-hidden ${verificationResult ? "hidden" : ""}`}>
            <img
              src={Img}
              alt='Farmer Registration'
              className='w-full h-full object-cover opacity-90'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 flex flex-col justify-between p-10 text-white'>
              <NavLink to='/role'>
                <motion.button
                  whileHover={{ scale: 1.05, x: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className='w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20'
                >
                  <Icon icon='ic:round-arrow-back' width={22} height={22} />
                </motion.button>
              </NavLink>

              <div>
                <span className='text-xs font-semibold tracking-wider uppercase bg-[#3D8236] px-3 py-1 rounded-full text-white inline-block mb-3'>
                  Farmer Onboarding
                </span>
                <h3 className='text-2xl font-bold leading-tight'>
                  Grow your agricultural business by connecting directly with
                  verified buyers.
                </h3>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className={`lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between ${verificationResult ? "hidden" : ""}`}>
            {/* Top Back Navigation (Mobile Only) */}
            <div className='lg:hidden mb-6 flex items-center justify-between'>
              <NavLink to='/role'>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className='p-2 rounded-full bg-gray-100 text-gray-700'
                >
                  <Icon icon='ic:round-arrow-back' width={20} height={20} />
                </motion.button>
              </NavLink>

              <span className='text-xs font-semibold text-[#3D8236] bg-[#3D8236]/10 px-3 py-1 rounded-full'>
                Farmer Registration
              </span>
            </div>

            <div className='max-w-md w-full mx-auto my-auto'>
              {/* Header */}
              <div className='mb-6'>
                <h1 className='text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight'>
                  Register as a Farmer 🌾
                </h1>
                <p className='text-gray-500 text-sm md:text-base font-inter mt-1.5'>
                  Fill in your information to start selling your farm produce.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSignup} className='flex flex-col gap-4'>
                {/* Full Name */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5'>
                    Full Name
                  </label>
                  <div className='relative flex items-center'>
                    <input
                      type='text'
                      name='name'
                      required
                      placeholder='John Doe'
                      value={formData.name}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 pl-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:user'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5'>
                    Email Address
                  </label>
                  <div className='relative flex items-center'>
                    <input
                      type='email'
                      name='email'
                      required
                      placeholder='farmer@example.com'
                      value={formData.email}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 pl-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:mail'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Phone Field */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5'>
                    Phone Number
                  </label>
                  <div className='relative flex items-center'>
                    <input
                      type='tel'
                      name='phone'
                      required
                      placeholder='+234 800 000 0000'
                      value={formData.phone}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 pl-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:phone'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5'>
                    Password
                  </label>
                  <div className='relative flex items-center'>
                    <input
                      type={showPassword ? "text" : "password"}
                      name='password'
                      required
                      placeholder='••••••••'
                      value={formData.password}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 pl-11 pr-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:lock'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                    <button
                      type='button'
                      onClick={() => setShowPassword((prev) => !prev)}
                      className='absolute right-4 text-gray-400 hover:text-gray-600 focus:outline-none'
                    >
                      <Icon
                        icon={showPassword ? "lucide:eye-off" : "lucide:eye"}
                        width={18}
                        height={18}
                      />
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5'>
                    Confirm Password
                  </label>
                  <div className='relative flex items-center'>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name='confirmPassword'
                      required
                      placeholder='••••••••'
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 pl-11 pr-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:check-circle'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                    <button
                      type='button'
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className='absolute right-4 text-gray-400 hover:text-gray-600 focus:outline-none'
                    >
                      <Icon
                        icon={
                          showConfirmPassword ? "lucide:eye-off" : "lucide:eye"
                        }
                        width={18}
                        height={18}
                      />
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  type='submit'
                  disabled={loading}
                  className={`w-full py-3.5 rounded-2xl text-white font-semibold shadow-lg shadow-[#3D8236]/20 transition-all duration-300 mt-3 flex items-center justify-center ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed shadow-none"
                      : "bg-[#3D8236] hover:bg-[#2f6a2a]"
                  }`}
                >
                  {loading ? (
                    <div className='flex items-center gap-2'>
                      <svg
                        className='animate-spin h-5 w-5 text-white'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 24 24'
                      >
                        <circle
                          className='opacity-25'
                          cx='12'
                          cy='12'
                          r='10'
                          stroke='currentColor'
                          strokeWidth='4'
                        ></circle>
                        <path
                          className='opacity-75'
                          fill='currentColor'
                          d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'
                        ></path>
                      </svg>
                      <span>Creating Account...</span>
                    </div>
                  ) : (
                    "Create Farmer Account"
                  )}
                </motion.button>
              </form>

              {/* Bottom Sign In Redirect */}
              <div className='text-center mt-6 pt-5 border-t border-gray-100'>
                <p className='text-sm text-gray-600 font-inter'>
                  Already have a farmer account?{" "}
                  <NavLink
                    to='/farmersignin'
                    className='font-semibold text-[#3D8236] hover:underline ml-1'
                  >
                    Log in
                  </NavLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default FarmerSignUp;
