import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Garden from "../pages/Garden/Garden";
import ProtectedRoute from "../components/auth/ProtectedRoute";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
    path="/garden"
    element={
        <ProtectedRoute>
            <Garden />
        </ProtectedRoute>
    }
/>            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;