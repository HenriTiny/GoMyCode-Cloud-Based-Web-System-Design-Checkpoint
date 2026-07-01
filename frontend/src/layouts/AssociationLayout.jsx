import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

const AssociationLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <Header />

      {/* Contenu */}
      <div className="flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Page */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AssociationLayout;