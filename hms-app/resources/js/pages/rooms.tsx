import React, { useState } from "react";
import RoomCard from "../components/Frontend/RoomCard";
import { usePage } from "@inertiajs/react";
import Navbar from "@/components/Frontend/NavBar";

interface Room {
  id: number;
  room_number: string;
  room_type: string;
  price_per_night: number;
  status: string;
  image: string;
}

const mockRooms: Room[] = [
  {
    id: 1,
    room_number: "101",
    room_type: "Deluxe",
    price_per_night: 120,
    status: "Available",
    image: "/images/Premium.jpg"
  },
  {
    id: 2,
    room_number: "102",
    room_type: "Suite",
    price_per_night: 200,
    status: "Booked",
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  }
];

const Rooms: React.FC = () => {
  const [rooms] = useState<Room[]>(mockRooms);
  const [filter, setFilter] = useState("All");
    const { auth } = usePage().props;
    
  const filteredRooms =
    filter === "All"
      ? rooms
      : rooms.filter(room => room.status === filter);

  return (
    <div className={` bg-gray-100 text-black min-h-screen  transition-all duration-300 dark:bg-stone-900 dark:text-white`}>
        <Navbar  auth={auth}  />
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Available Rooms</h1>
      </div>

      {/* Filter Buttons */}
      <div className="mb-6 flex gap-4">
        {["All", "Available", "Booked"].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg border transition ${
              filter === status
                ? "bg-slate-500 text-white"
                : "bg-white dark:bg-slate-700 dark:text-white"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Rooms Grid */}
      {filteredRooms.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} {...room}  />
          ))}
        </div>
      ) : (
        <p className="text-lg opacity-70">No rooms available at the moment.</p>
      )}
      </div>
    </div>
  );
};

export default Rooms;