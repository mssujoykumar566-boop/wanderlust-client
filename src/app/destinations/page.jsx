import DestinationsCard from "@/components/DestinationsCard";


const DestinationPage = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/destination`)
    const destinations = await res.json()

    // console.log(destinations)

    return (
        <div className="max-w-6xl mx-auto">
            <h1>All Destinations</h1>

            <div className="grid grid-cols-4 gap-5 mt-10">
                {
                    destinations.map(destination => <DestinationsCard key={destination._id} destination={destination}/>)
                }
            </div>
        </div>
    );
};

export default DestinationPage;