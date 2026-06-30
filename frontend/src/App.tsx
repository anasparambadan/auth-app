import { useEffect } from "react";
import { useAppDispatch } from "./redux/hooks";
import { loadUserFromToken } from "./redux/slices/authActions";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadUserFromToken());
  }, [dispatch]);

  return <>
      <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
    />
     <AppRoutes />;
  </>
 
};

export default App;