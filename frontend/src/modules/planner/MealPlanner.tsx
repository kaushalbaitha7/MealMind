
import { useState } from "react";
import { CalendarDays, Plus, Utensils } from "lucide-react";

const days = [
  "Monday", "Tuesday", "Wednesday", "Thursday",
  "Friday", "Saturday", "Sunday",
];

const MealPlanner = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const [plans, setPlans] = useState<Record<string, Record<string, string>>>({
    Monday: {
      Breakfast: "Oatmeal with fruits",
      Lunch: "Paneer rice bowl",
      Dinner: "Vegetable soup",
    },
    Tuesday: {
      Breakfast: "Avocado toast",
      Lunch: "Dal and rice",
      Dinner: "Grilled vegetables",
    },
  });

  const [editing, setEditing] = useState("Breakfast");
  const [mealInput, setMealInput] = useState("");

  const updateMeal = () => {
    if (!mealInput.trim()) return;

    setPlans((previous) => ({
      ...previous,
      [selectedDay]: {
        ...previous[selectedDay],
        [editing]: mealInput,
      },
    }));

    setMealInput("");
  };

  const mealTypes = ["Breakfast", "Lunch", "Dinner"];

  return (
    <div className="min-h-screen bg-[#F7F5ED] p-5 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="flex items-center gap-2 text-sm font-bold text-[#91A47F]">
              <CalendarDays size={18} /> YOUR WEEKLY ROUTINE
            </span>
            <h1 className="mt-3 text-4xl font-black text-[#34483B]">
              Meal Planner
            </h1>
            <p className="mt-2 text-[#819080]">
              Plan your meals and organize your week.
            </p>
          </div>
          <div className="rounded-2xl bg-[#E6EBDD] px-5 py-4">
            <p className="text-xs font-bold text-[#819080]">PLANNING DAYS</p>
            <p className="mt-1 text-2xl font-black text-[#34483B]">7 Days</p>
          </div>
        </div>

        <div className="mt-9 flex gap-2 overflow-x-auto pb-3">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold ${
                selectedDay === day
                  ? "bg-[#34483B] text-white"
                  : "bg-white text-[#718071] hover:bg-[#E6EBDD]"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_350px]">
          <div className="space-y-5">
            {mealTypes.map((type, index) => (
              <div key={type} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#91A47F]">
                      MEAL {index + 1}
                    </p>
                    <h2 className="mt-2 text-xl font-black text-[#34483B]">
                      {type}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EBDD]">
                    <Utensils size={22} />
                  </div>
                </div>

                <p className="mt-5 text-[#718071]">
                  {plans[selectedDay]?.[type] || "No meal planned yet"}
                </p>

                <button
                  onClick={() => {
                    setEditing(type);
                    setMealInput(plans[selectedDay]?.[type] || "");
                  }}
                  className="mt-5 flex items-center gap-2 text-sm font-bold text-[#60765B]"
                >
                  <Plus size={17} /> Edit meal
                </button>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-3xl bg-[#E6EBDD] p-6">
            <h2 className="text-xl font-black text-[#34483B]">
              Update your plan
            </h2>
            <p className="mt-2 text-sm text-[#819080]">
              {selectedDay} · {editing}
            </p>

            <label className="mt-6 block text-sm font-bold text-[#34483B]">
              Select meal
            </label>
            <select
              value={editing}
              onChange={(e) => setEditing(e.target.value)}
              className="mt-2 w-full rounded-xl bg-white p-4 outline-none"
            >
              {mealTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>

            <label className="mt-5 block text-sm font-bold text-[#34483B]">
              Meal name
            </label>
            <input
              value={mealInput}
              onChange={(e) => setMealInput(e.target.value)}
              placeholder="Enter your meal"
              className="mt-2 w-full rounded-xl bg-white p-4 outline-none"
            />

            <button
              onClick={updateMeal}
              className="mt-5 w-full rounded-full bg-[#34483B] py-4 font-bold text-white hover:bg-[#506A55]"
            >
              Save meal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;