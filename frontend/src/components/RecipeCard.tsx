import { Clock3, Heart, Flame, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export interface Recipe {
  id: string;
  name: string;
  category: string;
  time: string;
  calories: number;
  image: string;
  difficulty: string;
}

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <article className="group overflow-hidden rounded-[2rem] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="relative overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <button
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove favourite" : "Add favourite"}
          className={`absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full shadow-sm ${
            liked ? "bg-[#F2C8AE] text-red-600" : "bg-white text-[#34483B]"
          }`}
        >
          <Heart size={20} fill={liked ? "currentColor" : "none"} />
        </button>

        <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#34483B]">
          {recipe.category}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-black text-[#34483B]">
          {recipe.name}
        </h3>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-[#819080]">
          <span className="flex items-center gap-2">
            <Clock3 size={16} /> {recipe.time}
          </span>

          <span className="flex items-center gap-2">
            <Flame size={16} /> {recipe.calories} kcal
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#34483B]/10 pt-4">
          <span className="text-sm font-semibold text-[#819080]">
            {recipe.difficulty}
          </span>

          <button
            aria-label={`View ${recipe.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6EBDD] transition hover:bg-[#A8B89A]"
          >
            <ArrowUpRight size={19} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;