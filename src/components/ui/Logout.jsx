import { Link } from "react-router-dom";
import { logoutUser } from "../../services/authService";
import { LogoutIcon } from "../Icons";
import { toast } from "react-toastify";
export default function Logout() {
  
    async function handleLogout() {
      try {
        console.log("Logging out...");
        await logoutUser();
        console.log("User logged out successfully.");
        toast.success("See you next time");
      } catch (error) {
        toast.error("Logout failed. Please try again.");
        console.error("Logout error:", error);
        console.error(error);
      }
    }

  return (
    <button type="button" onClick={handleLogout} className="icon-btn" aria-label="Logout">
      <LogoutIcon />
    </button>
  );
}
