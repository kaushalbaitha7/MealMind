import { Link } from "react-router-dom";
import {
  ChefHat,
  CalendarDays,
  HeartPulse,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DashboardOverview = () => {
  const { user } = useAuth();

  const features = [
    {
      title: "Recipe Generator",
      description: "Discover recipes using ingredients you already have.",
      icon: ChefHat,
      link: "/recipes",
      color: "bg-[#E2E9DB]",
    },
    {
      title: "Meal Planner",
      description: "Organize your meals throughout the week.",
      icon: CalendarDays,
      link: "/planner",
      color: "bg-[#F2D9C9]",
    },
    {
      title: "Nutrition",
      description: "Keep track of your nutrition and food choices.",
      icon: HeartPulse,
      link: "/nutrition",
      color: "bg-[#E2E9DB]",
    },
    {
      title: "Order Food",
      description: "Explore meals and customize your food order.",
      icon: ShoppingBag,
      link: "/menu",
      color: "bg-[#F2D9C9]",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="rounded-[2rem] bg-[#E2E9DB] p-8 md:p-10">
        <div className="flex items-center gap-2 text-sm font-bold text-[#718071]">
          <Sparkles size={18} />
          YOUR MEALMIND WORKSPACE
        </div>

        <h1 className="mt-5 text-3xl font-black text-[#34483B] md:text-4xl">
          Welcome back{user?.name ? `, ${user.name}` : ""}!
        </h1>

        <p className="mt-3 max-w-xl leading-7 text-[#718071]">
          Plan smarter, discover delicious recipes and make healthier food
          choices. Your kitchen journey starts here.
        </p>

        <Link
          to="/recipes"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#34483B] px-6 py-3 font-bold text-white hover:bg-[#506A55]"
        >
          Explore recipes <ArrowRight size={18} />
        </Link>
      </div>

      <div className="mb-6 mt-10">
        <h2 className="text-2xl font-black text-[#34483B]">
          Your workspace
        </h2>
        <p className="mt-2 text-[#819080]">
          Choose a feature to get started.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              key={feature.title}
              to={feature.link}
              className="group rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
              >
                <Icon size={26} className="text-[#34483B]" />
              </div>

              <h3 className="mt-5 text-lg font-black text-[#34483B]">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#819080]">
                {feature.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#91A47F]">
                Open feature
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardOverview;