"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Button, Card } from "@heroui/react";
import Link from "next/link";
import { FiArrowLeft, FiMail, FiUser } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const user = session?.user; 

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-10 text-center rounded-3xl">
          <h2 className="text-2xl font-bold">Login Required</h2>

          <p className="text-gray-500 my-4">
            Please login to view your profile
          </p>

          <Link href="/login">
            <Button className="bg-cyan-500 text-white rounded-full">
              Login
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <Link href="/">
        <Button variant="ghost" className="mb-5 text-cyan-500">
          <FiArrowLeft />
          Back Home
        </Button>
      </Link>

      <Card className="rounded-3xl shadow-xl border p-8">
        {/* Header */}

        <div className="flex flex-col items-center text-center">
          <Avatar className="w-32 h-32 border-4 border-cyan-500">
            <Avatar.Image
              src={user.image}
              referrerPolicy="no-referrer"
              alt={user.name}
            />

            <Avatar.Fallback>{user.name?.charAt(0)}</Avatar.Fallback>
          </Avatar>

          <h1 className="text-3xl font-bold mt-5">{user.name}</h1>

          <p className="text-gray-500">Wanderlust Traveler 🌍</p>
        </div>

        {/* Info */}

        <div className="grid md:grid-cols-2 gap-5 mt-10">
          <div className="border rounded-2xl p-5 flex gap-3 items-center">
            <div className="bg-cyan-100 p-3 rounded-full">
              <FiUser className="text-cyan-500" />
            </div>

            <div>
              <p className="text-sm text-gray-400">Name</p>

              <p className="font-bold">{user.name}</p>
            </div>
          </div>

          <div className="border rounded-2xl p-5 flex gap-3 items-center">
            <div className="bg-cyan-100 p-3 rounded-full">
              <FiMail className="text-cyan-500" />
            </div>

            <div>
              <p className="text-sm text-gray-400">Email</p>

              <p className="font-bold">{user.email}</p>
            </div>
          </div>

          <div className="border rounded-2xl p-5 flex gap-3 items-center">
            <div className="bg-cyan-100 p-3 rounded-full">
              <LuMapPin className="text-cyan-500" />
            </div>

            <div>
              <p className="text-sm text-gray-400">Status</p>

              <p className="font-bold text-cyan-500">Active Traveler</p>
            </div>
          </div>

          <div className="border rounded-2xl p-5 flex gap-3 items-center">
            <div className="bg-cyan-100 p-3 rounded-full">
              <LuMapPin className="text-cyan-500" />
            </div>

            <div>
              <p className="text-sm text-gray-400">User ID</p>

              <p className="font-bold text-sm break-all">{user.id}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
