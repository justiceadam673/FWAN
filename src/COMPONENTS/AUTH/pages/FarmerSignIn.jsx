import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SignInForm from "../components/SignInForm";
import photo from "../../../assets/img/signupimg.webp";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";

const FarmerSignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();

  const handleSignIn = async (email, password) => {
    const response = await signIn(email, password, "farmer");
    toast.success(response?.accountConnected ? "Your account has been connected to the new server." : "You’re signed in.");
    navigate(location.state?.from?.pathname || "/farmersoverview", { replace: true });
  };

  return (
    <SignInForm
      image={photo}
      message='Your harvest, in front of more buyers'
      title='Farmer sign in'
      subtitle='Sign in to manage your listings and offers.'
      signUpPath='/farmersignup'
      signUpText='Create a farmer account'
      onSignIn={handleSignIn}
      onReset={(email) => api.auth.forgotPassword(email)}
    />
  );
};

export default FarmerSignIn;
