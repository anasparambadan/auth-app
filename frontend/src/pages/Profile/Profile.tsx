import { useAppSelector } from "../../redux/hooks";
import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import "./Profile.css";


const Profile = () => {

  const user = useAppSelector(
    (state) => state.auth.user
  );


  return (

    <DashboardLayout>

      <div className="profile-card">

        <h1>
          Profile
        </h1>


        <div className="profile-info">

          <p>
            <strong>
              First Name:
            </strong>{" "}
            {user?.firstName}
          </p>


          <p>
            <strong>
              Last Name:
            </strong>{" "}
            {user?.lastName}
          </p>


          <p>
            <strong>
              Email:
            </strong>{" "}
            {user?.email}
          </p>


        </div>


      </div>


    </DashboardLayout>

  );
};


export default Profile;