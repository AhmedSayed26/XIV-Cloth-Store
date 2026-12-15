import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm";
import { loginUser } from "../../services/authService";
import { toast } from "react-toastify";
import { getFirebaseErrorMessage } from "../../firebase/firebaseErrors";

export default function Login() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    try {
      const response = await loginUser(values.email, values.password);
      const firstName =
        response.profile?.fullName?.trim().split(" ")[0] ||
        response.user?.displayName?.trim().split(" ")[0] ||
        " ";

      toast.success(`Welcome ${firstName}`);
      console.log(response);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      const message = getFirebaseErrorMessage(error);
      ("An error occurred during login.");
      toast.error(message || "An error occurred during login.");
      throw error;
    }
  }

  return (
    <div className="auth-shell">
      <div>
        <LoginForm handleSubmit={handleSubmit} />
      </div>
    </div>
  );
}
