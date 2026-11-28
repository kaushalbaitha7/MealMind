import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Minus, Plus, ArrowLeft } from "lucide-react";
import { menuItems } from "./menuData";

const CustomizeMeal = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const selectedMeal = menuItems.find((item) => item.id === id);

  const [spice, setSpice] = useState("Medium");
  const [portion, setPortion] = useState("Regular");
  const [extras, setExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const portionPrices: Record<string, number> = {
    Small: -30,
    Regular: 0,
    Large: 50,
  };

  const extraPrices: Record<string, number> = {
    "Extra Vegetables": 20,
    "Extra Cheese": 30,
    "Extra Sauce": 15,
  };

  if (!selectedMeal) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] p-10 text-center">
        <h1 className="text-3xl font-black text-[#34483B]">
          Meal not found
        </h1>
        <p className="mt-3 text-[#819080]">
          Please return to the menu and select a valid dish.
        </p>
        <Link
          to="/menu"
          className="mt-6 inline-block rounded-full bg-[#34483B] px-6 py-3 font-bold text-white"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  const extraTotal = extras.reduce(
    (total, item) => total + extraPrices[item],
    0
  );

  const unitPrice =
    selectedMeal.price + portionPrices[portion] + extraTotal;

  const total = unitPrice * quantity;

  const toggleExtra = (item: string) => {
    setExtras((previous) =>
      previous.includes(item)
        ? previous.filter((value) => value !== item)
        : [...previous, item]
    );
  };

  const addToCart = () => {
    const newItem = {
      id: `${Date.now()}`,
      menuItemId: selectedMeal.id,
      name: selectedMeal.name,
      image: selectedMeal.image,
      base: "Standard",
      protein: "As served",
      spiceLevel: spice,
      portion,
      extras,
      quantity,
      price: unitPrice,
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("mealmind_cart") || "[]"
      );

      if (!Array.isArray(existing)) {
        throw new Error("Invalid cart data");
      }

      localStorage.setItem(
        "mealmind_cart",
        JSON.stringify([...existing, newItem])
      );

      navigate("/cart");
    } catch (error) {
      console.error("Could not add item to cart:", error);
      alert("Could not add this meal to your cart. Please try again.");
    }
  };

  const options = [
    {
      title: "Spice level",
      values: ["Mild", "Medium", "Hot"],
      selected: spice,
      change: setSpice,
    },
    {
      title: "Portion size",
      values: ["Small", "Regular", "Large"],
      selected: portion,
      change: setPortion,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#819080] hover:text-[#34483B]"
        >
          <ArrowLeft size={17} /> Back to menu
        </Link>

        <p className="mt-7 text-sm font-bold tracking-widest text-[#91A47F]">
          MAKE IT YOURS
        </p>

        <h1 className="mt-3 text-4xl font-black text-[#34483B]">
          Customize your meal
        </h1>

        <div className="mt-9 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <section className="overflow-hidden rounded-3xl bg-white">
              <img
                src={selectedMeal.image}
                alt={selectedMeal.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-xs font-bold uppercase text-[#91A47F]">
                  {selectedMeal.category}
                </p>

                <h2 className="mt-2 text-2xl font-black text-[#34483B]">
                  {selectedMeal.name}
                </h2>

                <p className="mt-2 text-sm text-[#819080]">
                  {selectedMeal.description}
                </p>

                <p className="mt-4 text-2xl font-black text-[#34483B]">
                  ₹{selectedMeal.price}
                </p>
              </div>
            </section>

            {options.map((option) => (
              <section
                key={option.title}
                className="rounded-3xl bg-white p-6"
              >
                <h2 className="text-xl font-black text-[#34483B]">
                  {option.title}
                </h2>

                <div className="mt-5 flex flex-wrap gap-3">
                  {option.values.map((value) => (
                    <button
                      key={value}
                      onClick={() => option.change(value)}
                      className={`rounded-full px-5 py-3 text-sm font-bold ${
                        option.selected === value
                          ? "bg-[#34483B] text-white"
                          : "bg-[#F0F0E9] text-[#718071]"
                      }`}
                    >
                      {value}
                      {option.title === "Portion size" &&
                        portionPrices[value] > 0 &&
                        ` (+₹${portionPrices[value]})`}
                      {option.title === "Portion size" &&
                        portionPrices[value] < 0 &&
                        ` (-₹${Math.abs(portionPrices[value])})`}
                    </button>
                  ))}
                </div>
              </section>
            ))}

            <section className="rounded-3xl bg-white p-6">
              <h2 className="text-xl font-black text-[#34483B]">
                Add extras
              </h2>

              <div className="mt-4 space-y-4">
                {Object.entries(extraPrices).map(([item, price]) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center justify-between text-sm font-medium text-[#34483B]"
                  >
                    <span>
                      {item} (+₹{price})
                    </span>

                    <input
                      type="checkbox"
                      checked={extras.includes(item)}
                      onChange={() => toggleExtra(item)}
                      className="h-5 w-5 accent-[#60765B]"
                    />
                  </label>
                ))}
              </div>
            </section>
          </div>

          <div className="h-fit rounded-3xl bg-[#E6EBDD] p-7 lg:sticky lg:top-28">
            <h2 className="text-2xl font-black text-[#34483B]">
              Your meal summary
            </h2>

            <p className="mt-2 text-sm text-[#819080]">
              Your choices, your way.
            </p>

            <div className="mt-7 space-y-4 text-sm text-[#718071]">
              <p>
                Meal: <strong>{selectedMeal.name}</strong>
              </p>
              <p>
                Spice: <strong>{spice}</strong>
              </p>
              <p>
                Portion: <strong>{portion}</strong>
              </p>
              <p>
                Extras:{" "}
                <strong>
                  {extras.length ? extras.join(", ") : "None"}
                </strong>
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="font-bold text-[#34483B]">Quantity</span>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={18} />
                </button>

                <span className="font-black">{quantity}</span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            <div className="mt-7 border-t border-[#34483B]/15 pt-5">
              <div className="flex justify-between text-sm text-[#819080]">
                <span>Price per meal</span>
                <span>₹{unitPrice}</span>
              </div>

              <div className="mt-2 flex justify-between text-sm text-[#819080]">
                <span>Quantity</span>
                <span>× {quantity}</span>
              </div>

              <p className="mt-4 text-sm text-[#819080]">
                Estimated total
              </p>

              <p className="mt-2 text-3xl font-black text-[#34483B]">
                ₹{total}
              </p>
            </div>

            <button
              onClick={addToCart}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#34483B] py-4 font-bold text-white hover:bg-[#506A55]"
            >
              <ShoppingBag size={18} /> Add to cart
            </button>

            <p className="mt-3 text-xs text-[#819080]">
              Demo prices. Final prices will come from the Java backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizeMeal;