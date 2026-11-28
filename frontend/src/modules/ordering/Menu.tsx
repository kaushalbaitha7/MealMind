import { useState } from "react";
import { ShoppingBag, Search, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { menuItems } from "./menuData";

const Menu = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Indian",
    "Healthy",
    "Salads",
    "Italian",
    "Asian",
    "Breakfast",
    "Snacks",
    "Drinks",
  ];

  const filtered = menuItems.filter((item) => {
    return (
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-[#91A47F]">
              MADE FOR YOUR TASTE
            </p>
            <h1 className="mt-3 text-4xl font-black text-[#34483B]">
              Explore our menu
            </h1>
            <p className="mt-3 text-[#819080]">
              Choose from 25 delicious meals and customize your order.
            </p>
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-full bg-[#34483B] px-6 py-4 font-bold text-white"
          >
            <ShoppingBag size={19} /> View cart
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="flex min-w-64 flex-1 items-center gap-3 rounded-full bg-white px-5 py-3">
            <Search size={19} className="text-[#819080]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search meals..."
              className="w-full bg-transparent outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-3 text-sm font-bold ${
                category === item
                  ? "bg-[#34483B] text-white"
                  : "bg-white text-[#718071]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 mt-8 flex items-center justify-between">
          <h2 className="text-xl font-black text-[#34483B]">
            Our dishes
          </h2>
          <span className="text-sm text-[#819080]">
            {filtered.length} items
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">
                <p className="text-xs font-bold text-[#91A47F]">
                  {item.category}
                </p>

                <h3 className="mt-2 text-xl font-black text-[#34483B]">
                  {item.name}
                </h3>

                <p className="mt-2 min-h-10 text-sm text-[#819080]">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-black text-[#34483B]">
                    ₹{item.price}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-[#819080]">
                    <Clock size={15} /> {item.time}
                  </span>
                </div>

                <Link
                  to={`/customize/${item.id}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#E6EBDD] py-3 text-center font-bold text-[#34483B] hover:bg-[#A8B89A]"
                >
                  Customize meal <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-[#819080]">
            No meals found. Try another search.
          </p>
        )}
      </div>
    </div>
  );
};

export default Menu;