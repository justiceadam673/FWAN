import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Img from "../../../assets/img/signinimg.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import VerificationPrompt, {
  startVerificationCooldown,
  useVerificationCooldown,
} from "../components/VerificationPrompt";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion, AnimatePresence } from "framer-motion";

const FarmerSignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState("Please verify your email first. Check your inbox.");
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useVerificationCooldown();

  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await signIn(formData.email, formData.password, "farmer");
      toast.success("Logged in as farmer!");
      navigate("/farmersoverview");
    } catch (error) {
      console.error("Login error:", error);
      if (error.status === 403 && error.code === "email_not_verified") {
        setShowVerification(true);
        setVerificationMessage("Please verify your email first. Check your inbox.");
      } else {
        toast.error(error.message || "Something went wrong. Try again.");
      }
      setLoading(false);
    }
  };

  const handlePasswordReset = () => {
    if (!formData.email) {
      toast.warn("Please enter your email to reset your password.");
      return;
    }
    setShowResetModal(true);
  };

  const confirmPasswordReset = async () => {
    setShowResetModal(false);
    try {
      await api.auth.forgotPassword(formData.email);
    } catch (error) {
      console.error("Reset request failed:", error);
    } finally {
      toast.success("If that email is registered, a reset link has been sent.");
    }
  };

  const handleResendVerification = async () => {
    setResending(true);
    try {
      const result = await api.auth.resendVerification(formData.email);
      setVerificationMessage(result?.message || "Verification email sent. Check your inbox.");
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

      {/* Password Reset Modal */}
      <AnimatePresence>
        {showResetModal && (
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className='bg-white rounded-[24px] p-6 md:p-8 shadow-2xl max-w-md w-full border border-gray-100 relative'
            >
              <button
                type='button'
                onClick={() => setShowResetModal(false)}
                className='absolute top-5 right-5 text-gray-400 hover:text-gray-600 rounded-full p-1 transition-colors'
              >
                <Icon icon='carbon:close-large' width={20} height={20} />
              </button>

              <div className='w-12 h-12 rounded-2xl bg-[#3D8236]/10 text-[#3D8236] flex items-center justify-center mb-4'>
                <Icon icon='lucide:key-round' width={24} height={24} />
              </div>

              <h2 className='text-xl font-bold text-gray-900 mb-2'>
                Reset Password?
              </h2>
              <p className='text-sm text-gray-600 mb-6 leading-relaxed font-inter'>
                We'll send a password recovery link to your registered farmer
                email:
                <span className='block font-semibold text-gray-900 mt-1 bg-gray-50 p-2.5 rounded-lg border border-gray-100'>
                  {formData.email}
                </span>
              </p>

              <div className='flex gap-3 justify-end'>
                <button
                  type='button'
                  onClick={() => setShowResetModal(false)}
                  className='px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 text-sm transition-all'
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type='button'
                  onClick={confirmPasswordReset}
                  className='px-5 py-2.5 rounded-xl bg-[#3D8236] hover:bg-[#2f6a2a] text-white text-sm font-semibold shadow-md shadow-[#3D8236]/20 transition-all'
                >
                  Send Recovery Link
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className='w-full max-w-[1100px] bg-white rounded-[28px] shadow-2xl overflow-hidden border border-gray-100 my-auto'
      >
        <div className='grid grid-cols-1 lg:grid-cols-12 min-h-[640px]'>
          {/* Left Hero Image Panel (Hidden on mobile) */}
          <div className='hidden lg:block lg:col-span-5 relative bg-slate-900 overflow-hidden'>
            <img
              src={Img}
              alt='Farmer Marketplace'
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
                  Farmer Portal
                </span>
                <h3 className='text-2xl font-bold leading-tight'>
                  Empowering farmers with direct access to wholesale and retail
                  buyers.
                </h3>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className='lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-between'>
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
                Farmer Sign In
              </span>
            </div>

            <div className='max-w-md w-full mx-auto my-auto'>
              {showVerification && (
                <div className='mb-6'>
                  <VerificationPrompt
                    title='Email not verified'
                    message={verificationMessage}
                    email={formData.email}
                    seconds={cooldown}
                    loading={resending}
                    onResend={handleResendVerification}
                    showSpamNote={false}
                  />
                </div>
              )}
              {/* Header */}
              <div className='mb-8'>
                <h1 className='text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight'>
                  Farmer Sign In 🌾
                </h1>
                <p className='text-gray-500 text-sm md:text-base font-inter mt-1.5'>
                  Access your farm dashboard, manage stock, and view active
                  orders.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className='flex flex-col gap-5'>
                {/* Email Field */}
                <div>
                  <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2'>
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
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 pl-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
                    />
                    <Icon
                      icon='lucide:mail'
                      className='absolute left-4 text-gray-400 pointer-events-none'
                      width={18}
                      height={18}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className='flex items-center justify-between mb-2'>
                    <label className='block text-xs font-semibold uppercase tracking-wider text-gray-700'>
                      Password
                    </label>
                    <button
                      type='button'
                      onClick={handlePasswordReset}
                      className='text-xs font-semibold text-[#3D8236] hover:text-[#2c7125] hover:underline'
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className='relative flex items-center'>
                    <input
                      type={showPassword ? "text" : "password"}
                      name='password'
                      required
                      placeholder='••••••••'
                      value={formData.password}
                      onChange={handleChange}
                      className='w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 pl-11 pr-11 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20 transition-all duration-300'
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

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  type='submit'
                  disabled={loading}
                  className={`w-full py-3.5 rounded-2xl text-white font-semibold shadow-lg shadow-[#3D8236]/20 transition-all duration-300 mt-2 flex items-center justify-center ${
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
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    "Sign In as Farmer"
                  )}
                </motion.button>
              </form>

              {/* Bottom Sign Up Redirect */}
              <div className='text-center mt-8 pt-6 border-t border-gray-100'>
                <p className='text-sm text-gray-600 font-inter'>
                  Don’t have a farmer account?{" "}
                  <NavLink
                    to='/farmersignup'
                    className='font-semibold text-[#3D8236] hover:underline ml-1'
                  >
                    Register as a Farmer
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

export default FarmerSignIn;
