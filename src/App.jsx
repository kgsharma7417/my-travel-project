import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth
import LoginPage from "./features/auth/LoginPage";
import RegisterDetails from "./features/auth/RegisterDetails";

// Landing (legacy imports; will be refactored in later steps)
import LandingPage from "./features/landing/LandingPage";

// Booking
import BookingWizard from "./features/booking/BookingWizard";
import QRCodeScanner from "./features/booking/QRCodeScanner";

// Community
import ChatRoom from "./features/community/ChatRoom";
import IceBreaker from "./features/community/IceBreaker";

// User dashboard
import DashboardLayout from "./features/user-dashboard/DashboardLayout";
import DigitalTripPass from "./features/user-dashboard/DigitalTripPass";
import GamificationBadge from "./features/user-dashboard/GamificationBadge";

// Admin
import AdminLayout from "./features/admin-dashboard/AdminLayout";
import VerificationTable from "./features/admin-dashboard/VerificationTable";
import NotificationBlast from "./features/admin-dashboard/NotificationBlast";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <LandingPage />
                </>
              }
            />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterDetails />} />

            <Route path="/booking" element={<ProtectedRoute />}>
              <Route index element={<BookingWizard />} />
              <Route path="scanner" element={<QRCodeScanner />} />
            </Route>

            <Route path="/community" element={<ProtectedRoute />}>
              <Route index element={<ChatRoom />} />
              <Route path="icebreaker" element={<IceBreaker />} />
            </Route>

            <Route path="/user" element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route index element={<DigitalTripPass />} />
                <Route path="badges" element={<GamificationBadge />} />
              </Route>
            </Route>

            <Route path="/admin" element={<ProtectedRoute role="admin" />}>
              <Route element={<AdminLayout />}>
                <Route index element={<VerificationTable />} />
                <Route path="notifications" element={<NotificationBlast />} />
              </Route>
            </Route>
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
