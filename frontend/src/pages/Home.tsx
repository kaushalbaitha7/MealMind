
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChefHat,
  Clock3,
  Heart,
  Leaf,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const recipes = [
  {
    name: "Creamy Avocado Toast",
    category: "BREAKFAST",
    time: "15 min",
    calories: "320 kcal",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700&q=85",
  },
  {
    name: "Fresh Green Buddha Bowl",
    category: "LUNCH",
    time: "25 min",
    calories: "410 kcal",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85",
  },
  {
    name: "Healthy Berry Pancakes",
    category: "BREAKFAST",
    time: "20 min",
    calories: "350 kcal",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700&q=85",
  },
];

function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [ingredient, setIngredient] = useState("");

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const goTo = (path: string) => {
    setMobileMenu(false);
    navigate(path);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMobileMenu(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5ED] text-[#34483B]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#34483B]/10 bg-[#F7F5ED]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">

          <button
            onClick={() => goTo("/")}
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#A8B89A]">
              <Leaf size={23} />
            </div>

            <span className="text-2xl font-black tracking-tight">
              meal<span className="text-[#8DA47C]">mind.</span>
            </span>
          </button>

          <div className="hidden items-center gap-9 text-sm font-medium md:flex">
            <button onClick={() => goTo("/recipes")}>
              Recipes
            </button>

            <button onClick={() => goTo("/planner")}>
              Meal Planner
            </button>

            <button onClick={() => goTo("/menu")}>
              Order Food
            </button>

            <button onClick={() => scrollTo("about")}>
              About
            </button>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <span className="font-semibold">
                  Welcome, {user.name}
                </span>

                <button
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="rounded-full bg-[#34483B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#506A55]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => goTo("/login")}
                  className="rounded-full px-5 py-3 text-sm font-semibold hover:bg-[#EAEDE3]"
                >
                  Log in
                </button>

                <button
                  onClick={() => goTo("/register")}
                  className="flex items-center gap-2 rounded-full bg-[#34483B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#506A55]"
                >
                  Get started <ArrowUpRight size={16} />
                </button>
              </>
            )}
          </div>

          <button
            className="rounded-xl p-2 md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="flex flex-col gap-5 border-t border-[#34483B]/10 px-6 py-6 md:hidden">

            <button onClick={() => goTo("/recipes")}>
              Recipes
            </button>

            <button onClick={() => goTo("/planner")}>
              Meal Planner
            </button>

            <button onClick={() => goTo("/menu")}>
              Order Food
            </button>

            <button onClick={() => scrollTo("about")}>
              About
            </button>

            {user ? (
              <>
                <span className="font-semibold">
                  Welcome, {user.name}
                </span>

                <button
                  onClick={() => {
                    logout();
                    goTo("/login");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={() => goTo("/login")}>
                  Log in
                </button>

                <button onClick={() => goTo("/register")}>
                  Get started
                </button>
              </>
            )}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">

        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A8B89A]/50 bg-[#E9EDE3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#60765B]">
            <Sparkles size={15} />
            Your food, your way
          </div>

          <h1 className="max-w-2xl text-5xl leading-[1.08] font-black tracking-tight md:text-7xl">
            Eat better.
            <br />
            Live{" "}
            <span className="font-serif font-medium italic text-[#91A47F]">
              happier.
            </span>
            <br />
            Every day.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#718071] md:text-lg">
            Discover recipes, plan balanced meals and order food made
            exactly the way you love it. A smarter relationship with food
            starts here.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => goTo("/recipes")}
              className="flex items-center gap-3 rounded-full bg-[#34483B] px-7 py-4 font-semibold text-white shadow-lg shadow-[#34483B]/15 transition hover:-translate-y-1 hover:bg-[#506A55]"
            >
              Explore recipes <ArrowRight size={18} />
            </button>

            <button
              onClick={() => goTo("/menu")}
              className="rounded-full border border-[#34483B]/20 px-7 py-4 font-semibold transition hover:bg-[#EAEDE3]"
            >
              Order a meal
            </button>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[
                "photo-1534528741775-53994a69daeb",
                "photo-1500648767791-00dcc994a43e",
                "photo-1531123897727-8f129e1688ce",
              ].map((photo) => (
                <img
                  key={photo}
                  src={`https://images.unsplash.com/${photo}?w=80&h=80&fit=crop`}
                  alt="MealMind community member"
                  className="h-10 w-10 rounded-full border-2 border-[#F7F5ED] object-cover"
                />
              ))}
            </div>

            <div>
              <p className="text-sm font-bold">
                A better way to eat
              </p>

              <p className="text-xs text-[#819080]">
                Plan it. Cook it. Enjoy it.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#F2C8AE]/60 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-[#A8B89A]/50 blur-3xl" />

          <div className="relative rounded-[2.5rem] bg-[#E7E9DD] p-4 shadow-xl shadow-[#34483B]/10 md:p-6">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1100&q=90"
              alt="Fresh healthy meal bowl"
              className="h-[390px] w-full rounded-[2rem] object-cover md:h-[490px]"
            />

            <div className="absolute bottom-9 left-8 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur-md md:bottom-12 md:left-12">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#819080]">
                <Leaf size={15} /> TODAY'S INSPIRATION
              </div>

              <p className="mt-2 text-lg font-bold">
                Fresh & Balanced
              </p>

              <p className="text-sm text-[#819080]">
                Made for your lifestyle
              </p>
            </div>

            <div className="absolute right-7 top-9 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2C8AE] shadow-lg md:right-10 md:top-12">
              <Heart size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* THREE FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">

        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#91A47F]">
            THE MEALMIND EXPERIENCE
          </p>

          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            Everything your food life needs.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[#819080]">
            Three thoughtful ways to make every meal more personal.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {/* RECIPE FEATURE */}
          <article
            id="recipes"
            className="rounded-[2rem] bg-[#E6EBDD] p-7 transition hover:-translate-y-2"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
              <ChefHat size={27} />
            </div>

            <p className="mt-7 text-xs font-bold tracking-widest text-[#819080]">
              01 / CREATE
            </p>

            <h3 className="mt-3 text-2xl font-black">
              Smart Recipe Generator
            </h3>

            <p className="mt-3 leading-7 text-[#718071]">
              Tell us what ingredients you have. Discover recipes that
              turn everyday ingredients into something special.
            </p>

            <button
              className="mt-7 flex items-center gap-2 font-bold"
              onClick={() => goTo("/recipes")}
            >
              Discover recipes <ArrowRight size={17} />
            </button>
          </article>

          {/* PLANNER FEATURE */}
          <article
            id="planner"
            className="rounded-[2rem] bg-[#F4E5D9] p-7 transition hover:-translate-y-2"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
              <CalendarDays size={27} />
            </div>

            <p className="mt-7 text-xs font-bold tracking-widest text-[#A17F6E]">
              02 / PLAN
            </p>

            <h3 className="mt-3 text-2xl font-black">
              Meal & Diet Planner
            </h3>

            <p className="mt-3 leading-7 text-[#87796F]">
              Organize your weekly meals, understand your nutrition
              and make food choices that match your goals.
            </p>

            <button
              className="mt-7 flex items-center gap-2 font-bold"
              onClick={() => goTo("/planner")}
            >
              Plan your week <ArrowRight size={17} />
            </button>
          </article>

          {/* ORDERING FEATURE */}
          <article
            id="ordering"
            className="rounded-[2rem] bg-[#E9E8DC] p-7 transition hover:-translate-y-2"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
              <ShoppingBag size={27} />
            </div>

            <p className="mt-7 text-xs font-bold tracking-widest text-[#819080]">
              03 / ORDER
            </p>

            <h3 className="mt-3 text-2xl font-black">
              Custom Food Ordering
            </h3>

            <p className="mt-3 leading-7 text-[#718071]">
              Choose your ingredients, portion size and flavours.
              Get your meal prepared just the way you want it.
            </p>

            <button
              className="mt-7 flex items-center gap-2 font-bold"
              onClick={() => goTo("/menu")}
            >
              Explore meals <ArrowRight size={17} />
            </button>
          </article>

        </div>
      </section>

      {/* RECIPE SEARCH */}
      <section
        id="recipe-search"
        className="mx-auto max-w-7xl px-5 py-14 md:px-10"
      >
        <div className="grid gap-10 rounded-[2.5rem] bg-[#34483B] p-8 text-white md:grid-cols-2 md:items-center md:p-14">

          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D1DFC5]">
              <Sparkles size={18} /> A LITTLE KITCHEN MAGIC
            </div>

            <h2 className="mt-5 text-3xl font-black md:text-5xl">
              What's in your kitchen today?
            </h2>

            <p className="mt-5 leading-8 text-[#D0D8CE]">
              Enter an ingredient and discover what delicious things
              you could create with it.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-5 text-[#34483B] md:p-7">
            <label className="text-sm font-bold">
              Your available ingredients
            </label>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#F2F3EC] px-4 py-4">
              <Search size={20} className="text-[#819080]" />

              <input
                value={ingredient}
                onChange={(e) => setIngredient(e.target.value)}
                placeholder="e.g. Paneer, potato, tomato..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button
              onClick={() => {
                if (ingredient.trim()) {
                  navigate(
                    `/recipes?ingredient=${encodeURIComponent(ingredient.trim())}`
                  );
                } else {
                  goTo("/recipes");
                }
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#A8B89A] px-5 py-4 font-bold transition hover:bg-[#92A887]"
            >
              Find my recipes <ArrowRight size={18} />
            </button>

            <p className="mt-4 text-center text-xs text-[#819080]">
              Explore 25 delicious recipes using everyday ingredients.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED RECIPES */}
      <section
        id="featured"
        className="mx-auto max-w-7xl px-5 py-16 md:px-10"
      >
        <div className="mb-9 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#91A47F]">
              MADE TO INSPIRE
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              A taste of something good.
            </h2>
          </div>

          <button
            onClick={() => goTo("/recipes")}
            className="hidden items-center gap-2 font-bold md:flex"
          >
            View all <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {recipes.map((recipe) => (
            <article
              key={recipe.name}
              onClick={() => goTo("/recipes")}
              className="group cursor-pointer overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo("/recipes");
                  }}
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white"
                  aria-label="Explore favorite recipes"
                >
                  <Heart size={19} />
                </button>
              </div>

              <div className="p-6">
                <p className="text-xs font-bold tracking-widest text-[#91A47F]">
                  {recipe.category}
                </p>

                <h3 className="mt-2 text-xl font-black">
                  {recipe.name}
                </h3>

                <div className="mt-5 flex items-center justify-between text-sm text-[#819080]">
                  <span className="flex items-center gap-2">
                    <Clock3 size={16} /> {recipe.time}
                  </span>

                  <span className="flex items-center gap-2">
                    <Utensils size={16} /> {recipe.calories}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          onClick={() => goTo("/recipes")}
          className="mt-8 flex items-center gap-2 font-bold md:hidden"
        >
          View all recipes <ArrowRight size={18} />
        </button>
      </section>

      {/* ABOUT / CTA */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-5 py-14 md:px-10"
      >
        <div className="rounded-[2.5rem] bg-[#F1D5C3] px-7 py-16 text-center md:px-16">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
            <Leaf size={27} />
          </div>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-black md:text-5xl">
            A little more thought in every meal.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#806F64]">
            Your ingredients, your nutrition goals, your favourite flavours.
            Everything comes together in one place.
          </p>

          <button
            onClick={() => goTo("/planner")}
            className="mt-8 rounded-full bg-[#34483B] px-8 py-4 font-bold text-white transition hover:bg-[#506A55]"
          >
            Start your MealMind journey
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-10 bg-[#34483B] px-5 py-12 text-white md:px-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

          <div>
            <p className="text-3xl font-black">
              meal<span className="text-[#A8B89A]">mind.</span>
            </p>

            <p className="mt-3 max-w-sm text-sm leading-7 text-[#D0D8CE]">
              Think smarter. Eat better. Make every meal count.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-[#D0D8CE]">

            <button
              onClick={() => goTo("/recipes")}
              className="hover:text-white"
            >
              Recipes
            </button>

            <button
              onClick={() => goTo("/planner")}
              className="hover:text-white"
            >
              Meal Planner
            </button>

            <button
              onClick={() => goTo("/nutrition")}
              className="hover:text-white"
            >
              Nutrition
            </button>

            <button
              onClick={() => goTo("/menu")}
              className="hover:text-white"
            >
              Ordering
            </button>

            <button
              onClick={() => scrollTo("about")}
              className="hover:text-white"
            >
              About
            </button>

          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs text-[#D0D8CE]">
          © 2026 MealMind. Made with care for better food choices.
        </div>
      </footer>

    </main>
  );
}

export default Home;
