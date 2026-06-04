import BookingCard from "@/components/BookingCard";
import { DeleteDialog } from "@/components/DeleteDialog";
import { EditModal } from "@/components/EditModal";
import { auth } from "@/lib/auth";
import { Button } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import { BiEdit } from "react-icons/bi";
import { FaRegCalendar } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;
  const token = await auth.api.getToken({
    headers: await headers(),
  });

  

 

  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/destination/${id}`,
    
    {
    headers: {
      authorization: `Bearer ${token.token}`
    }
  });
  const destination = await res.json();
  const { imageUrl, price, destinationName, duration, country, description } =
    destination;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-3 justify-end">
        <EditModal destination={destination} />
        <DeleteDialog destination={destination} />
      </div>
      <Image
        className="w-full h-100 object-cover"
        alt={destinationName}
        src={imageUrl}
        width={500}
        height={800}
      />
      <div className="flex justify-between gap-5">

      <div className="p-2">
        <div className="flex items-center gap-2">
          
          <LuMapPin /> <span>{country}</span>
        </div>
        <div className="flex justify-between ">
          <div>
            <h2 className="text-xl font-bold">{destinationName}</h2>
            <p className="flex items-center gap-2">
              <FaRegCalendar /> {duration}
            </p>
          </div>
          {/* <div><h3 className="texy-2xl font-bold">${price}</h3></div> */}
        </div>
        <h1 className="mt-10 text-2xl font-bold">Overview</h1>
        <p className="max-w-5xl">{description}</p>
      </div>

      <BookingCard destination={destination}/>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
