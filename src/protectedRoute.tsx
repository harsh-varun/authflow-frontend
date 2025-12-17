import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

interface Props {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: Props) => {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="h-screen flex items-center justify-center">
        Authenticating...
      </div>
    );
  }

  return status === "authenticated"
    ? children
    : <Navigate to="/auth" replace />;
};
