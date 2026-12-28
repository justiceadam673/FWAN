import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SignInForm from "../components/SignInForm";
import photo from "../../../assets/img/harvest.webp";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";

const messageFor = (error) => {
  if (error.status === 401) return "Incorrect email or password.";
  if (error.status === 403) return "This account is not an administrator.";
  if (error.status === 0 || error.code === "network" || error.code === "timeout") return "Server is waking up, please wait...";
  return error.message || "Could not sign in. Please try again.";
};

export default function AdminSignIn() {
  const navigate = useNavigate();
  const { signInAdmin } = useAuth();

  const handleSignIn = async (email, password) => {
    try {
      await signInAdmin(email.trim(), password);
    } catch (error) {
      throw new Error(messageFor(error), { cause: error });
    }
    toast.success("Signed in to the administrator console.");
    navigate("/adminoverview");
  };

  return (
    <SignInForm
      image={photo}
      message='Keep the market running'
      title='Administrator sign in'
      subtitle='Manage Fwan users, listings and payments.'
      onSignIn={handleSignIn}
      onReset={(email) => api.admin.forgotPassword(email.trim())}
    />
  );
}
