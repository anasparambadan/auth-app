import api from "../../api/axios";
import { authService } from "../../services/auth.service";
import { setCredentials, logout } from "./authSlice";

export const loadUserFromToken = () => {
  return async (dispatch: any) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        dispatch(logout());
        return;
      }

      const response = await authService.getMe();

      dispatch(
        setCredentials({
          user: response.data.user,
          token,
        }),
      );
    } catch (error) {
      dispatch(logout());
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  };
};


export const logoutUser = () => (dispatch: any) => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  dispatch(logout());
};