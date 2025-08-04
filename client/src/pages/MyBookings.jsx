import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import toast from "react-hot-toast";
import axios from "axios";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const { token, navigate, setShowLogin } = useAppContext();
  const currency = import.meta.env.VITE_CURRENCY;

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/user");
      if (data.success) {
        setBookings(data.bookings);
      } else {
        if (data.message === "not authorized") {
          toast.error("Please login to view your bookings");
          setShowLogin(true);
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      if (error.response?.data?.message === "not authorized") {
        toast.error("Please login to view your bookings");
        setShowLogin(true);
        navigate("/");
      } else {
        toast.error(error.response?.data?.message || error.message);
      }
    }
  };
// Add this inside the component (MyBookings)
const cancelBooking = async (bookingId) => {
  try {
    const { data } = await axios.post("/api/bookings/cancel", { bookingId });
    if (data.success) {
      toast.success(data.message);
      fetchMyBookings(); // refresh bookings list
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};

  useEffect(() => {
    if (!token) {
      toast.error("Please login to view your bookings");
      setShowLogin(true);
      navigate("/");
      return;
    }
    fetchMyBookings();
  }, [token]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl">
      <Title
        tittle="My Bookings"
        subTitle="View and manage your all car bookings"
        align="left"
      />

      <div>
        {bookings.map((booking, index) => (
          <motion.div
            key={booking._id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-4 gap-6 p-6 border border-gray-300 rounded-lg mt-5 first:mt-12"
          >
            {/* Car Image and Details */}
            <div className="md:col-span-1">
              <div className="rounded-md overflow-hidden mb-3">
                <img
                  src={booking.car.image}
                  alt=""
                  className="w-full h-auto aspect-video object-cover"
                />
              </div>
              <p className="text-lg font-semibold text-black mt-2">
                {booking.car.brand} {booking.car.model}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {booking.car.year} &nbsp;•&nbsp; {booking.car.category}{" "}
                &nbsp;•&nbsp; {booking.car.location}
              </p>
            </div>

            {/* Booking Info */}
            <div className="md:col-span-2 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <p className="px-3 py-1.5 bg-gray-100 text-sm font-medium rounded">
                  Booking #{index + 1}
                </p>
                <p
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    booking.status === "confirmed"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {booking.status}
                </p>
              </div>

              <div className="flex items-start gap-2 mt-1">
                <img
                  src="/src/assets/calendar_icon_colored.svg"
                  alt=""
                  className="w-4 h-4 mt-1"
                />
                <div>
                  <p className="text-gray-500 text-sm">Rental Period</p>
                  <p className="text-black font-medium text-sm">
                    {booking.PickupDate?.split("T")[0] ?? "N/A"} to{" "}
                    {booking.returnDate?.split("T")[0] ?? "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 mt-1">
                <img
                  src="/src/assets/location_icon_colored.svg"
                  alt=""
                  className="w-4 h-4 mt-1"
                />
                <div>
                  <p className="text-gray-500 text-sm">Pick-up Location</p>
                  <p>{booking.car.location}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-1 flex flex-col justify-between gap-6">
              <div className="text-sm text-grey-500 text-right">
                <p>Total Price</p>
                <h1 className="text-2xl font-semibold text-primary">
                  {currency} {booking.price}
                </h1>
                <p>Booked on {booking.createdAt?.split("T")[0] ?? "N/A"}</p>
              </div>
              <button
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => cancelBooking(booking._id)}
              >
                Cancel Booking
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
