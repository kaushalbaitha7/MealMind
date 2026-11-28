
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Trash2, ArrowRight } from "lucide-react";

interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  base: string;
  protein: string;
  spiceLevel: string;
  portion: string;
  extras: string[];
  quantity: number;
  price: number;
}

const Cart = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState<CartItem[]>(() =>
    JSON.parse(localStorage.getItem("mealmind_cart") || "[]"),
  );

  const removeItem = (id: string) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem("mealmind_cart", JSON.stringify(updated));
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold tracking-widest text-[#91A47F]">YOUR SELECTION</p>
        <h1 className="mt-3 text-4xl font-black text-[#34483B]">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center">
            <ShoppingBag size={45} className="mx-auto text-[#A8B89A]" />
            <h2 className="mt-5 text-2xl font-black text-[#34483B]">Your cart is empty</h2>
            <p className="mt-3 text-[#819080]">Explore meals and create your own combination.</p>
            <Link to="/menu" className="mt-7 inline-block rounded-full bg-[#34483B] px-7 py-4 font-bold text-white">
              Explore menu
            </Link>
          </div>
        ) : (
          <div className="mt-9 grid gap-7 lg:grid-cols-[1fr_350px]">
            <div className="space-y-5">
              {items.map((item) => (
                <article key={item.id} className="rounded-3xl bg-white p-6">
                  <div className="flex flex-wrap justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-black text-[#34483B]">{item.name}</h2>
                      <p className="mt-2 text-sm text-[#819080]">
                        {item.base} · {item.protein} · {item.portion}
                      </p>
                      <p className="mt-1 text-sm text-[#819080]">
                        {item.spiceLevel} spice · {item.extras.join(", ") || "No extras"}
                      </p>
                      <p className="mt-4 text-sm text-[#718071]">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-[#34483B]">
                        ₹{item.price * item.quantity}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="mt-4 flex items-center gap-2 text-sm font-bold text-red-600"
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="h-fit rounded-3xl bg-[#E6EBDD] p-7">
              <h2 className="text-xl font-black text-[#34483B]">Order summary</h2>
              <div className="mt-6 flex justify-between text-sm text-[#718071]">
                <span>Subtotal</span><span>₹{total}</span>
              </div>
              <div className="mt-4 flex justify-between text-sm text-[#718071]">
                <span>Delivery</span><span>Calculated at checkout</span>
              </div>
              <div className="mt-6 border-t border-[#34483B]/15 pt-5">
                <div className="flex justify-between text-xl font-black text-[#34483B]">
                  <span>Total</span><span>₹{total}</span>
                </div>
              </div>
              <button
                onClick={() => navigate("/payment")}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#34483B] py-4 font-bold text-white"
              >
                Continue to checkout <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;