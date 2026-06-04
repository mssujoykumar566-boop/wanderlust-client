"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { FiRefreshCcw, FiHome } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";

const ErrorPage = ({ reset }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">

      <div className="max-w-md w-full text-center bg-white shadow-xl rounded-3xl p-10 border">

        <div className="mx-auto w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center mb-6">
          <LuMapPin className="text-5xl text-cyan-500" />
        </div>


        <h1 className="text-5xl font-bold text-cyan-500">
          Oops!
        </h1>


        <h2 className="text-2xl font-bold mt-3 text-gray-800">
          Something went wrong
        </h2>


        <p className="text-gray-500 mt-3 mb-8">
          We couldn't find your destination. 
          Please try again or explore other places.
        </p>


        <div className="flex flex-col gap-3">

          <Button
            onClick={() => reset()}
            className="w-full rounded-full bg-cyan-500 text-white"
          >
            <FiRefreshCcw />
            Try Again
          </Button>


          <Link href="/" className="w-full">
            <Button
              variant="ghost"
              className="w-full rounded-full border border-cyan-500 text-cyan-500"
            >
              <FiHome />
              Back Home
            </Button>
          </Link>


        </div>


        <p className="mt-8 text-sm text-gray-400">
          Wanderlust • Discover the world 🌍
        </p>


      </div>

    </div>
  );
};

export default ErrorPage;