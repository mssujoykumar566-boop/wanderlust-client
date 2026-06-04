import Link from "next/link";
import { Button } from "@heroui/react";
import { FiArrowLeft, FiSearch } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">

      <div className="max-w-md w-full text-center bg-white border shadow-xl rounded-3xl p-10">

        {/* Icon */}
        <div className="mx-auto w-24 h-24 rounded-full bg-cyan-100 flex items-center justify-center mb-6">
          <LuMapPin className="text-6xl text-cyan-500" />
        </div>


        {/* 404 */}
        <h1 className="text-7xl font-extrabold text-cyan-500">
          404
        </h1>


        <h2 className="text-2xl font-bold text-gray-800 mt-3">
          Destination Not Found
        </h2>


        <p className="text-gray-500 mt-4 mb-8">
          Looks like this place doesn't exist anymore.
          Let's explore some amazing destinations.
        </p>


        <div className="flex flex-col gap-3">

          <Link href="/">
            <Button
              className="w-full rounded-full bg-cyan-500 text-white"
            >
              <FiArrowLeft />
              Back Home
            </Button>
          </Link>


          <Link href="/destinations">
            <Button
              variant="ghost"
              className="w-full rounded-full border border-cyan-500 text-cyan-500"
            >
              <FiSearch />
              Explore Destinations
            </Button>
          </Link>

        </div>


        <div className="mt-8 text-sm text-gray-400">
          Wanderlust • Travel Beyond Limits 🌍
        </div>


      </div>

    </div>
  );
};

export default NotFoundPage;