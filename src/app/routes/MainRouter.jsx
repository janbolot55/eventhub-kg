import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import OrganizerLayout from "../layouts/OrganizerLayout";

import Home from "../../pages/home/Home";
import Events from "../../pages/events/Events";
import EventDetails from "../../pages/events/eventDetails/EventDetails";
import Favorites from "../../features/favorites/Favorites";
import Payment from "../../pages/Payment/Payment";
import Profile from "../../pages/profile/Profile";

import Login from "../../features/auth/login/Login";
import Register from "../../features/auth/register/Register";

import AdminDashboard from "../../pages/admin/AdminDashboard";
import AdminEvent from "../../pages/admin/event/AdminEvent";
import AdminUsers from "../../pages/admin/admin-user/AdminUsers";
import AdminCategories from "../../pages/admin/categories/AdminCategories";
import AdminSettings from "../../pages/admin/settings/AdminSettings";

import OrganizerDashboard from "../../pages/organizer/OrganizerDashboard";
import MyEvents from "../../pages/organizer/myevents/MyEvents";
import CreateEvent from "../../pages/organizer/create_event/CreateEvent";
import Bookings from "../../entities/bookings/Bookings";
import Attendees from "../../pages/organizer/Attendees/Attendees";
import Analytics from "../../pages/organizer/Analytics/Analytics";
import Settings from "../../pages/organizer/settings/Settings";

import OrganizerApplication from "../../features/OrganizerApplication";
import AdminApplications from "../../pages/admin/AdminApplications";

const NotFound = () => {
  return (
    <main>
      <h1>404 — Page Not Found</h1>
      <p>Страница не найдена.</p>
    </main>
  );
};

const MainRouter = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="events/:id" element={<EventDetails />} />

        {/* AUTHENTICATED USERS */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="payment/:id" element={<Payment />} />
        </Route>

        {/* ORGANIZER APPLICATION */}
        <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
          <Route path="become-organizer" element={<OrganizerApplication />} />
        </Route>
      </Route>

      {/* AUTH ROUTES */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ADMIN ROUTES */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<AdminEvent />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="applications" element={<AdminApplications />} />
        </Route>
      </Route>

      {/* ORGANIZER ROUTES */}
      <Route element={<ProtectedRoute allowedRoles={["organizer"]} />}>
        <Route path="/organizer" element={<OrganizerLayout />}>
          <Route index element={<OrganizerDashboard />} />
          <Route path="events" element={<MyEvents />} />
          <Route path="events/create" element={<CreateEvent />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="attendees" element={<Attendees />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRouter;
