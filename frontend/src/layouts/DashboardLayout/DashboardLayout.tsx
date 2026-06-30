import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

import "./DashboardLayout.css";


const DashboardLayout = ({children}: any) => {

  return (

    <div className="dashboard-layout">

      <Sidebar />


      <div className="dashboard-main">

        <Navbar />


        <main>
          {children}
        </main>


      </div>


    </div>

  );

};


export default DashboardLayout;