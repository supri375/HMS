import React from "react";

interface Props {
  id: number;
  room_number: string;
  room_type: string;
  price_per_night: number;
  status: string;
  image: string;
  darkMode?: boolean;
}

const RoomCard: React.FC<Props> = ({
  room_number,
  room_type,
  price_per_night,
  status,
  image,

}) => {
  return (
    <div className={`rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 bg-white text-black dark:bg-zinc-800 dark:text-white`}>
      
      <img
        src={image}
        alt="Room"
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">Room {room_number}</h2>
        <p className="mb-1">Type: {room_type}</p>
        <p className="mb-1">Price: ${price_per_night}/night</p>

        <span
          className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
            status === "Available"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
};

export default RoomCard;