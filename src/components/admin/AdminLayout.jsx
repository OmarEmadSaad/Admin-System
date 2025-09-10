import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="p-4">
      <h2 className="text-4xl font-bold mb-4 text-center text-green-500 dark:text-white">
        Admin Panel
      </h2>
      <Outlet />
    </div>
  );
};

export default AdminLayout;
