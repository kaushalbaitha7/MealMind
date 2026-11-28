import { Camera, AtSign, Mail, Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#34483B] px-5 py-14 text-white md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">

        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A8B89A] text-[#34483B]">
              <Leaf size={23} />
            </div>

            <span className="text-3xl font-black">
              meal<span className="text-[#A8B89A]">mind.</span>
            </span>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-7 text-[#D0D8CE]">
            Think smarter. Eat better. Make every meal count.
            Discover recipes, plan your nutrition and enjoy food
            made just the way you love it.
          </p>

          <div className="mt-6 flex gap-3">
            {[Camera, AtSign, Mail].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label={["Social media", "Community", "Email"][index]}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#A8B89A] hover:text-[#34483B]"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Explore</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D0D8CE]">
            <a href="/recipes">Recipes</a>
            <a href="/planner">Meal Planner</a>
            <a href="/nutrition">Nutrition</a>
            <a href="/menu">Order Food</a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Account</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D0D8CE]">
            <a href="/login">Login</a>
            <a href="/register">Create Account</a>
            <a href="/cart">My Cart</a>
            <a href="/kitchen">Kitchen Dashboard</a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#D0D8CE]">
        © 2026 MealMind. All rights reserved.
        <p className="mt-2">Made with care for better food choices.</p>
      </div>
    </footer>
  );
};

export default Footer;