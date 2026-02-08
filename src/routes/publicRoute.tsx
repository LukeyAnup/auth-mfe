import { Navigate } from "react-router-dom";
import React from "react";
import { useAuth } from "../context/authContext";

interface PublicRouteProps {
  children: React.ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    // Check if there's a redirect path saved
    const redirectPath = localStorage.getItem("redirectAfterLogin");
    if (redirectPath) {
      localStorage.removeItem("redirectAfterLogin");
      return <Navigate to={redirectPath} replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
