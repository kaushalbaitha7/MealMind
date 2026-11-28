
import { useState } from "react";
import { Flame, Droplets, Beef, Wheat, Salad, Plus } from "lucide-react";

const NutritionDashboard = () => {
  const [water, setWater] = useState(4);

  const nutrition = [
    { name: "Protein", amount: 65, target: 100, icon: Beef, color: "bg-[#A8B89A]" },
    { name: "Carbohydrates", amount: 140, target: 220, icon: Wheat, color: "bg-[#F2C8AE]" },
    { name: "Fat", amount: 42, target: 70, icon: Salad, color: "bg-[#D6CBA5]" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-widest text-[#91A47F]">
          YOUR HEALTH JOURNEY
        </p>
        <h1 className="mt-3 text-4xl font-black text-[#34483B]">
          Nutrition Dashboard
        </h1>
        <p className="mt-3 text-[#819080]">
          Keep track of your daily food and hydration.
        </p>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-[#34483B] p-7 text-white md:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#D0D8CE]">DAILY CALORIES</p>
                <h2 className="mt-3 text-5xl font-black">1,250</h2>
                <p className="mt-2 text-sm text-[#D0D8CE]">
                  Illustrative demo data · Target: 2,000 kcal
                </p>
              </div>
              <Flame size={45} className="text-[#F2C8AE]" />
            </div>

            <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-[62.5%] rounded-full bg-[#A8B89A]" />
            </div>
            <div className="mt-3 flex justify-between text-xs text-[#D0D8CE]">
              <span>1,250 consumed</span>
              <span>750 remaining</span>
            </div>
          </div>

          <div className="rounded-3xl bg-[#E6EBDD] p-7">
            <Droplets size={35} className="text-[#60765B]" />
            <h2 className="mt-5 text-xl font-black text-[#34483B]">
              Water intake
            </h2>
            <p className="mt-2 text-3xl font-black text-[#60765B]">
              {water} / 8
            </p>
            <p className="mt-1 text-sm text-[#819080]">
              Glasses logged today
            </p>
            <button
              onClick={() => setWater((value) => Math.min(value + 1, 8))}
              disabled={water >= 8}
              className="mt-5 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#34483B] disabled:opacity-50"
            >
              <Plus size={17} /> Add glass
            </button>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[#34483B]">
            Macronutrient overview
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {nutrition.map((item) => {
              const Icon = item.icon;
              const progress = Math.min((item.amount / item.target) * 100, 100);

              return (
                <div key={item.name} className="rounded-3xl bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[#34483B]">{item.name}</h3>
                    <Icon size={23} className="text-[#819080]" />
                  </div>
                  <p className="mt-5 text-3xl font-black text-[#34483B]">
                    {item.amount}g
                  </p>
                  <p className="mt-1 text-sm text-[#819080]">
                    Target {item.target}g
                  </p>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#F0F0E9]">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <p className="mt-8 text-xs text-[#819080]">
          Demo nutrition figures only. Actual nutrition estimates will be
          calculated from recipe ingredients and serving quantities.
          Dietary recommendations should not replace professional advice.
        </p>
      </div>
    </div>
  );
};

export default NutritionDashboard;