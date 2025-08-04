import React, { useEffect, useState } from "react";
import Tittle from "../../components/owner/Tittle";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const { axios, currency, isOwner } = useAppContext();

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post("/api/bookings/change-status", {
        bookingId,
        status,
      });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/owner");
      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    isOwner && fetchOwnerBookings();
  }, [isOwner]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  };
  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Tittle
        tittle="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
      />

      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings && bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr key={booking._id}>
                  <td className="p-3">{booking.car.name}</td>
                  <td className="p-3 max-md:hidden">
                    {booking.pickupDate && booking.returnDate
                      ? `${formatDate(booking.pickupDate)} - ${formatDate(
                          booking.returnDate
                        )}`
                      : "N/A"}
                  </td>
                  <td className="p-3">
                    {currency} {booking.price}
                  </td>
                  <td className="p-3">
                    <span
                      className={`${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-600"
                          : booking.status === "pending"
                          ? "bg-orange-100 text-orange-600"
                          : "bg-red-100 text-red-600"
                      } py-1 px-2 rounded-md`}
                    >
                      {booking.status}
                    </span>
                  </td>
                 <td className="p-3">
  {booking.status !== "cancelled" ? (
    <>
      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-2"
        onClick={() => changeBookingStatus(booking._id, "confirmed")}
      >
        Confirm
      </button>
      <button
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => changeBookingStatus(booking._id, "cancelled")}
      >
        Cancel
      </button>
    </>
  ) : (
    <span className="text-gray-400 italic">No actions</span>
  )}
</td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-3 text-center">
                  No bookings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
