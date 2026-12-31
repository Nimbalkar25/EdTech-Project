import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { logout } from "../slices/authSlices";
import { apiConnector } from "../utils/apiConnector";
import { endpoints } from "../utils/api";

export const useLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const openLogoutModal = () => setIsLogoutModalOpen(true);

  const closeLogoutModal = () => {
    if (loggingOut) return;
    setIsLogoutModalOpen(false);
  };

  const confirmLogout = async () => {
    try {
      setLoggingOut(true);
      if (endpoints.LOGOUT_API) {
        await apiConnector("POST", endpoints.LOGOUT_API);
      }
    } catch {
      // Proceed with client logout even if cookie was already expired
    } finally {
      setLoggingOut(false);
      setIsLogoutModalOpen(false);
      dispatch(logout());
      toast.success("Logged out successfully");
      navigate("/login", { replace: true });
    }
  };

  return {
    isLogoutModalOpen,
    loggingOut,
    openLogoutModal,
    closeLogoutModal,
    confirmLogout,
  };
};