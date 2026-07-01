import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import DonorLayout from "../layouts/DonorLayout";
import Dashboard from "../pages/donor/Dashboard";
import Donations from "../pages/donor/Donations";
import DonationForm from "../pages/donor/DonationForm";
import Profile from "../pages/donor/Profile";

import AssociationLayout from "../layouts/AssociationLayout";
import AssociationDonations from "../pages/association/Donations";
import MyReservations from "../pages/association/Reservations";
import AssociationDashboard from "../pages/association/Dashboard";


import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Donor */}
      <Route element={<ProtectedRoute allowedRoles={["donor"]} />}>
        <Route path="/donor" element={<DonorLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="donations" element={<Donations />} />
          <Route path="new" element={<DonationForm />} />
          <Route path="edit/:id" element={<DonationForm />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Association */}
      <Route element={<ProtectedRoute allowedRoles={["association"]} />}>
        <Route path="/association" element={<AssociationLayout />}>
          <Route index element={<AssociationDashboard />} />
          <Route path="donations" element={<AssociationDonations />} />
          <Route path="reservations" element={<MyReservations />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Admin */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<h1>Admin Dashboard</h1>} >
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Route inconnue */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRouter;