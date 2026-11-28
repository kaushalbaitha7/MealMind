
import { useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  ChefHat,
  PackageCheck,
} from "lucide-react";

interface KitchenOrder {
  id: string;
  customer: string;
  meal: string;
  amount: number;
  status: string;
}

const initialOrders: KitchenOrder[] = [
  {
    id: "MM1001",
    customer: "Customer One",
    meal: "Paneer Rice Bowl",
    amount: 249,
    status: "New",
  },
  {
    id: "MM1002",
    customer: "Customer Two",
    meal: "Fresh Garden Salad",
    amount: 179,
    status: "Preparing",
  },
  {
    id: "MM1003",
    customer: "Customer Three",
    meal: "Creamy Pasta",
    amount: 229,
    status: "Ready",
  },
];

const KitchenDashboard = () => {
  const [orders, setOrders] = useState(initialOrders);

  const updateStatus = (id: string, status: string) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order,
      ),
    );
  };

  const stats = [
    { label: "Total orders", value: orders.length, icon: ClipboardList },
    { label: "New orders", value: orders.filter((o) => o.status === "New").length, icon: Clock },
    { label: "Preparing", value: orders.filter((o) => o.status === "Preparing").length, icon: ChefHat },
    { label: "Ready", value: orders.filter((o) => o.status === "Ready").length, icon: PackageCheck },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-widest text-[#91A47F]">
          MEALMIND OPERATIONS
        </p>
        <h1 className="mt-3 text-4xl font-black text-[#34483B]">
          Kitchen Dashboard
        </h1>
        <p className="mt-3 text-[#819080]">
          Manage orders and keep your kitchen running smoothly.
        </p>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-3xl bg-white p-6">
                <Icon size={25} className="text-[#91A47F]" />
                <p className="mt-5 text-3xl font-black text-[#34483B]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#819080]">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <section className="mt-10 rounded-3xl bg-white p-6">
          <h2 className="text-2xl font-black text-[#34483B]">
            Incoming orders
          </h2>

          <div className="mt-7 space-y-4">
            {orders.map((order) => (
              <article
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#F7F5ED] p-5"
              >
                <div>
                  <p className="text-xs font-bold text-[#91A47F]">{order.id}</p>
                  <h3 className="mt-2 text-lg font-black text-[#34483B]">
                    {order.meal}
                  </h3>
                  <p className="mt-1 text-sm text-[#819080]">
                    {order.customer}
                  </p>
                  <p className="mt-2 font-bold text-[#34483B]">₹{order.amount}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#E6EBDD] px-4 py-2 text-xs font-bold text-[#60765B]">
                    {order.status}
                  </span>

                  {order.status === "New" && (
                    <button
                      onClick={() => updateStatus(order.id, "Preparing")}
                      className="rounded-full bg-[#34483B] px-5 py-3 text-sm font-bold text-white"
                    >
                      Accept order
                    </button>
                  )}

                  {order.status === "Preparing" && (
                    <button
                      onClick={() => updateStatus(order.id, "Ready")}
                      className="flex items-center gap-2 rounded-full bg-[#A8B89A] px-5 py-3 text-sm font-bold text-[#34483B]"
                    >
                      <CheckCircle size={16} /> Mark ready
                    </button>
                  )}

                  {order.status === "Ready" && (
                    <span className="text-sm font-bold text-[#60765B]">
                      Ready for collection
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <p className="mt-6 text-xs text-[#819080]">
          Sample kitchen orders for frontend demonstration. Live customer
          orders and payment verification will be connected later.
        </p>
      </div>
    </div>
  );
};

export default KitchenDashboard;