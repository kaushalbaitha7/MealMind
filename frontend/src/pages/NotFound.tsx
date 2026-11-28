
import { Link } from "react-router-dom";
import { Leaf, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5ED] px-5 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A8B89A]">
        <Leaf size={32} />
      </div>

      <p className="mt-8 text-8xl font-black text-[#A8B89A]">404</p>

      <h1 className="mt-4 text-3xl font-black text-[#34483B]">
        Oops! This page is missing.
      </h1>

      <p className="mt-3 max-w-md text-[#819080]">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 flex items-center gap-2 rounded-full bg-[#34483B] px-7 py-4 font-bold text-white hover:bg-[#506A55]"
      >
        <ArrowLeft size={18} /> Back to home
      </Link>
    </div>
  );
};

export default NotFound;