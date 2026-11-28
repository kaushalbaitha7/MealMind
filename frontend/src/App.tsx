
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import RecipeGenerator from "./modules/recipes/RecipeGenerator";
import MealPlanner from "./modules/planner/MealPlanner";
import NutritionDashboard from "./modules/nutrition/NutritionDashboard";

import Menu from "./modules/ordering/Menu";
import CustomizeMeal from "./modules/ordering/CustomizeMeal";
import Cart from "./modules/ordering/Cart";
import PaymentPage from "./modules/payments/PaymentPage";
import MyOrders from "./modules/ordering/MyOrders";

import KitchenDashboard from "./modules/kitchen/KitchenDashboard";
import DashboardOverview from "./pages/DashboardOverview";
import AdminDashboard from "./modules/admin/AdminDashboard";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { checkBackend } from "./services/api";

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  const homeRoute =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "kitchen"
      ? "/kitchen"
      : "/dashboard";

  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to={homeRoute} replace />
            : <Login />
        }
      />
      <Route
        path="/register"
        element={
          isAuthenticated
            ? <Navigate to={homeRoute} replace />
            : <Register />
        }
      />

      {/* Protected Pages */}
      <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
        <Route element={<DashboardLayout />}>

          {/* Role-based default dashboard */}
          <Route
            path="/dashboard"
            element={
              user?.role === "customer"
                ? <DashboardOverview />
                : <Navigate to={homeRoute} replace />
            }
          />

          {/* Customer Modules */}
          <Route
            path="/recipes"
            element={
              user?.role === "customer"
                ? <RecipeGenerator />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/planner"
            element={
              user?.role === "customer"
                ? <MealPlanner />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/nutrition"
            element={
              user?.role === "customer"
                ? <NutritionDashboard />
                : <Navigate to={homeRoute} replace />
            }
          />

          {/* Food Ordering */}
          <Route
            path="/menu"
            element={
              user?.role === "customer"
                ? <Menu />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/customize/:id"
            element={
              user?.role === "customer"
                ? <CustomizeMeal />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/customize"
            element={<Navigate to="/menu" replace />}
          />

          <Route
            path="/cart"
            element={
              user?.role === "customer"
                ? <Cart />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/payment"
            element={
              user?.role === "customer"
                ? <PaymentPage />
                : <Navigate to={homeRoute} replace />
            }
          />

          <Route
            path="/orders"
            element={
              user?.role === "customer"
                ? <MyOrders />
                : <Navigate to={homeRoute} replace />
            }
          />

          {/* Kitchen Dashboard */}
          <Route
            path="/kitchen"
            element={
              user?.role === "kitchen"
                ? <KitchenDashboard />
                : <Navigate to={homeRoute} replace />
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              user?.role === "admin"
                ? <AdminDashboard />
                : <Navigate to={homeRoute} replace />
            }
          />

        </Route>
      </Route>

      {/* Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  useEffect(() => {
    checkBackend();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
