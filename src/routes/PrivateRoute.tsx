import { Navigate } from "react-router-dom";
import {useAuth} from "../auth/useAuth";

export const PrivateRoute = ({ children }: { children: JSX.Element }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/" replace />;
    return children;
};
