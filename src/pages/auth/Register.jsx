import { toast } from 'react-toastify';
import RegisterForm from '../../components/auth/RegisterForm'
import { registerUser } from '../../services/authService';
import { useNavigate } from 'react-router-dom';
import { getFirebaseErrorMessage } from '../../firebase/firebaseErrors';
export default function Register() {

  const navigate = useNavigate();

  async function handleRegister(values) {
    try {
      const user = await registerUser(values);
      toast.success(`Verification email sent to ${user.email}. Verify your email before logging in.`);
      navigate('/login');
    } catch (error) {
      console.error("Error registering user:", error);
      toast.error(getFirebaseErrorMessage(error));
      throw error;
    }
  }

  return (
    <div className="auth-shell">
      <div>
        <RegisterForm onRegister={handleRegister} />
      </div>
    </div>
  )
}
