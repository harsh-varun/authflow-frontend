import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { Loader2 } from "lucide-react";

interface Props {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: Props) => {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="h-screen flex gap-2 items-center justify-center">
        <div className="animate-spin">
          <Loader2 />
        </div>
        Authenticating...
      </div>
    );
  }

  return status === "authenticated"
    ? children
    : <Navigate to="/auth" replace />;
};
