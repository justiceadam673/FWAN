import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SignInForm from "../components/SignInForm";
import photo from "../../../assets/img/signinimg.webp";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";

const BuyerSignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();

  const handleSignIn = async (email, password) => {
    const response = await signIn(email, password, "buyer");
    toast.success(response?.accountConnected ? "Your account has been connected to the new server." : "You’re signed in.");
    navigate(location.state?.from?.pathname || "/buyersoverview", { replace: true });
  };

  return (
    <SignInForm
      image={photo}
      message='Fresh produce, straight from the grower'
      title='Welcome back'
      subtitle='Sign in to your buyer account to order fresh produce.'
      signUpPath='/buyersignup'
      signUpText='Create a buyer account'
      onSignIn={handleSignIn}
      onReset={(email) => api.auth.forgotPassword(email)}
    />
  );
};

export default BuyerSignIn;
