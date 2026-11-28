
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#F7F5ED]">

      {/* Role-based Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Dashboard Content */}
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;