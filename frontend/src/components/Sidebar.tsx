
import {
  LayoutDashboard,
  ChefHat,
  CalendarDays,
  HeartPulse,
  ShoppingBag,
  ClipboardList,
  Settings,
  LogOut,
  Leaf,
  ShieldCheck,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const role = user?.role || "customer";

  const customerLinks = [
    { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { name: "Recipes", icon: ChefHat, href: "/recipes" },
    { name: "Meal Planner", icon: CalendarDays, href: "/planner" },
    { name: "Nutrition", icon: HeartPulse, href: "/nutrition" },
    { name: "My Orders", icon: ShoppingBag, href: "/orders" },
  ];

  const kitchenLinks = [
    { name: "Overview", icon: LayoutDashboard, href: "/kitchen" },
    { name: "Incoming Orders", icon: ClipboardList, href: "/kitchen/orders" },
    { name: "Menu", icon: ChefHat, href: "/kitchen/menu" },
    { name: "Settings", icon: Settings, href: "/kitchen/settings" },
  ];

  const adminLinks = [
    { name: "Payment Verification", icon: ShieldCheck, href: "/admin" },
  ];

  const links =
    role === "admin"
      ? adminLinks
      : role === "kitchen"
      ? kitchenLinks
      : customerLinks;

  const workspaceTitle =
    role === "admin"
      ? "Admin Workspace"
      : role === "kitchen"
      ? "Kitchen Workspace"
      : "My Workspace";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-[#34483B]/10 bg-[#F7F5ED] p-5">

      <NavLink to="/" className="mb-10 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A8B89A]">
          <Leaf size={22} />
        </div>

        <span className="text-xl font-black text-[#34483B]">
          meal<span className="text-[#91A47F]">mind.</span>
        </span>
      </NavLink>

      <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-[#91A47F]">
        {workspaceTitle}
      </p>

      <nav className="flex flex-1 flex-col gap-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.name}
              to={link.href}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#E2E9DB] text-[#34483B]"
                    : "text-[#819080] hover:bg-[#EAEDE3]"
                }`
              }
            >
              <Icon size={19} />
              {link.name}
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#819080] hover:bg-[#EAEDE3]"
      >
        <LogOut size={19} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
