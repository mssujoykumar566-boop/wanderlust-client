import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FaRegCalendar } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";


const DestinationsCard = ({destination}) => {
    const {_id, imageUrl, price, destinationName, duration, country} = destination;

    

    return (
        <div className="border">
            <Image
           className="w-full h-[200px] object-cover"
                src={imageUrl}
                alt={destinationName}
                width={300}
                height={300}
            
            />
            <div className="p-2">
              <div className="flex items-center gap-2">  <LuMapPin /> <span>{country}</span></div>
                <div className="flex justify-between">
              <div>
                <h2 className="text-xl font-bold">{destinationName}</h2>
              <p className="flex items-center gap-2"><FaRegCalendar /> {duration}</p>
              </div>
                <div><h3 className="texy-2xl font-bold">${price}</h3></div>
                </div>
            <Link href={`/destinations/${_id}`}>
            <Button variant="ghost" className='mt-1 text-cyan-500'> <FiArrowUpRight />Book Now</Button>
            </Link>
            </div>
        </div>
    );
};

export default DestinationsCard;