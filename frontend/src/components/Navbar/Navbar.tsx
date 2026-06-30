import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../redux/hooks";
import { logoutUser } from "../../redux/slices/authActions";

import "./Navbar.css";


const Navbar = () => {

  const dispatch = useAppDispatch();
  const navigate = useNavigate();


  const handleLogout = () => {

    dispatch(logoutUser());

    navigate("/login");

  };


  return (
    <header className="navbar">

      <h3>
        Dashboard
      </h3>


      <button onClick={handleLogout}>
        Logout
      </button>


    </header>
  );
};


export default Navbar;