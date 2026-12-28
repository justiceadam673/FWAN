import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "./AuthLayout";
import { PasswordField, SubmitButton, TextField } from "./AuthFields";

/** Sign-in page body. `onSignIn(email, password)` and `onReset(email)` do the work. */
const SignInForm = ({ image, message, title, subtitle, signUpPath, signUpText, onSignIn, onReset }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await onSignIn(email, password);
    } catch (error) {
      console.error("Sign-in failed:", error);
      toast.error(error.message || "Something went wrong. Try again.");
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setResetLoading(true);
    try {
      // Whether an email is registered stays private, so "not found" looks the same.
      await onReset(email).catch((error) => {
        if (error.status !== 404) throw error;
      });
      toast.success("If that email is registered, a reset link has been sent.");
      setResetOpen(false);
    } catch (error) {
      toast.error(error.message || "Could not request a password reset.");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <AuthLayout
      image={image}
      message={message}
      title={title}
      subtitle={subtitle}
      footer={signUpPath && (
        <>
          New to Fwan?{" "}
          <Link to={signUpPath} className='font-semibold text-brand-dark underline underline-offset-4'>{signUpText}</Link>
        </>
      )}
    >
      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <TextField
          label='Email address'
          icon='lucide:mail'
          type='email'
          name='email'
          autoComplete='email'
          placeholder='name@example.com'
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <PasswordField
          label='Password'
          name='password'
          autoComplete='current-password'
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          action={
            <button
              type='button'
              onClick={() => (email ? setResetOpen(true) : toast.warn("Please enter your email first."))}
              className='text-sm font-medium text-brand-dark underline-offset-4 hover:underline'
            >
              Forgot password?
            </button>
          }
        />
        <SubmitButton loading={loading} loadingText='Signing in…'>Sign in</SubmitButton>
      </form>

      {resetOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'>
          <div role='dialog' aria-modal='true' aria-labelledby='reset-title' className='w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8'>
            <h2 id='reset-title' className='text-2xl font-bold'>Reset your password?</h2>
            <p className='mt-3 text-gray-700'>
              We’ll send a reset link to <strong className='break-all'>{email}</strong>.
            </p>
            <div className='mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
              <button type='button' onClick={() => setResetOpen(false)} className='btn-outline'>Cancel</button>
              <button type='button' onClick={handleReset} disabled={resetLoading} className='btn-primary'>
                {resetLoading ? "Sending…" : "Send reset link"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};

export default SignInForm;
