import { ArrowUpRight, Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Recipes", href: "/recipes" },
    { name: "Meal Planner", href: "/planner" },
    { name: "Order Food", href: "/menu" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[#34483B]/10 bg-[#F7F5ED]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">

        <a href="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A8B89A]">
            <Leaf size={25} />
          </div>
          <span className="text-2xl font-black tracking-tight text-[#34483B]">
            meal<span className="text-[#91A47F]">mind.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#34483B] transition hover:text-[#91A47F]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/login"
            className="rounded-full px-5 py-3 text-sm font-semibold hover:bg-[#EAEDE3]"
          >
            Log in
          </a>

          <a
            href="/register"
            className="flex items-center gap-2 rounded-full bg-[#34483B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#506A55]"
          >
            Get started <ArrowUpRight size={17} />
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2 md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-5 border-t border-[#34483B]/10 px-6 py-6 md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-semibold"
            >
              {link.name}
            </a>
          ))}

          <a href="/login" className="font-semibold">
            Log in
          </a>

          <a
            href="/register"
            className="rounded-full bg-[#34483B] px-5 py-3 text-center font-semibold text-white"
          >
            Get started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;