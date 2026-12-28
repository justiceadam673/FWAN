import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "./AuthLayout";
import { PasswordField, SubmitButton, TextField } from "./AuthFields";
import { useAuth } from "../../../context/HybridAuthContext";

const SignUpForm = ({ role, image, message, title, subtitle, signInPath, homePath }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (event) => setForm((current) => ({ ...current, [name]: event.target.value })),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (form.password !== form.confirmPassword) {
      toast.warn("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await signUp({ name: form.name, email: form.email, phone: form.phone, password: form.password, role });
      toast.success("Account created successfully!");
      navigate(homePath);
    } catch (error) {
      toast.error(error.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      image={image}
      message={message}
      title={title}
      subtitle={subtitle}
      footer={
        <>
          Already have an account?{" "}
          <Link to={signInPath} className='font-semibold text-brand-dark underline underline-offset-4'>Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <TextField label='Full name' icon='lucide:user' autoComplete='name' {...bind("name")} />
        <TextField label='Email address' icon='lucide:mail' type='email' autoComplete='email' placeholder='name@example.com' {...bind("email")} />
        <TextField label='Phone number' icon='lucide:phone' type='tel' autoComplete='tel' placeholder='0800 000 0000' {...bind("phone")} />
        <PasswordField label='Password' autoComplete='new-password' {...bind("password")} />
        <PasswordField label='Confirm password' autoComplete='new-password' {...bind("confirmPassword")} />
        <SubmitButton loading={loading} loadingText='Creating your account…'>Create account</SubmitButton>
      </form>
    </AuthLayout>
  );
};

export default SignUpForm;
