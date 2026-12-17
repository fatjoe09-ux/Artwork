import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicLayout from "../layouts/PublicLayout";
import UserLayout from "../layouts/UserLayout";
import AuthLayout from "../layouts/AuthLayout";

import HomePage from "../pages/public/HomePage";
import GalleryPage from "../pages/public/GalleryPage";
import ArtworkPage from "../pages/public/ArtworkPage";

import DashboardPage from "../pages/user/DashboardPage";
import FavoritesPage from "../pages/user/FavoritesPage";
import ChatPage from "../pages/user/ChatPage";
import ConversationsPage from "../pages/user/ConversationsPage";
import ConversationPage from "../pages/user/ConversationPage";

import LoginPage from "../pages/auth/LoginPage";
import SignUpPage from "../pages/auth/SignupPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

export default function AppRoute() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="artwork/:id" element={<ArtworkPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<UserLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="conversations" element={<ConversationsPage />} />
          <Route
            path="conversations/:conversationId"
            element={<ConversationPage />}
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={<p className="p-6">Page not found.</p>}
      />
    </Routes>
  );
}