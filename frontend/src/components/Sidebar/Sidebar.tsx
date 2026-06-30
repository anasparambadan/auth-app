import { Link } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    return (
        <aside className="sidebar">

            <h2 className="logo">
                AuthApp
            </h2>

            <nav>
                <ul>
                    <li>
                        Dashboard
                    </li>

                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>

                    <li>
                        Settings
                    </li>
                </ul>
            </nav>

        </aside>
    );
};

export default Sidebar;