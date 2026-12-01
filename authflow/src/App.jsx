import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";


import ProtectedRoute from "./components/ProtectedRoute";
import DashBoard from "./pages/DashBoard";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<DashBoard />}
        />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;