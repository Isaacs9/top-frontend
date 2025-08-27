import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import { PrivateRoute } from "./PrivateRoute";
import React from "react";

const UsersApp = React.lazy(() => import("users/UsersApp"))
const FinanceApp = React.lazy(() => import("finance/FinanceApp"))

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route
                    path="/dashboard"
                    element={<PrivateRoute><Dashboard /></PrivateRoute>}
                />
                <Route
                    path="/users/*"
                    element={<PrivateRoute><UsersApp /></PrivateRoute>}
                />
                <Route
                    path="/finance/*"
                    element={<PrivateRoute><FinanceApp /></PrivateRoute>}
                />
            </Routes>
        </BrowserRouter>
    );
}
