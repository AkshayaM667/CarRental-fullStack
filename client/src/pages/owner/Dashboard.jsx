import React, { useEffect, useState } from "react";
import { dummyDashboardData } from "../../assets/assets";
import Title from "../../components/owner/Tittle";
import assets from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext();

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const dashboardCards = [
    {
      tittle: "Total Cars",
      value: data.totalCars,
      icon: assets.carIconColored,
    },
    {
      tittle: "Total Bookings",
      value: data.totalBookings,
      icon: assets.listIconColored,
    },
    {
      tittle: "Pending",
      value: data.pendingBookings,
      icon: assets.cautionIconColored,
    },
    {
      tittle: "Confirmed",
      value: data.completedBookings,
      icon: assets.listIconColored,
    },
  ];

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/owner/dashboard");
      console.log("Dashboard API response:", res.data); // Debug log
      if (res.data.success) {
        // Try both possible keys for robustness
        const dashboard =
          res.data.dashboardData  || {};
        setData({
          totalCars: dashboard.totalCars ?? 0,
          totalBookings: dashboard.totalBookings ?? 0,
          pendingBookings: dashboard.pendingBookings ?? 0,
          completedBookings: dashboard.completedBookings ?? 0,
          recentBookings: dashboard.recentBookings ?? [],
          monthlyRevenue: dashboard.monthlyRevenue ?? 0,
        });
      } else {
        console.error(res.data.message || "Failed to load dashboard data.");
      }
    } catch (error) {
      console.error(
        error.message || "Something went wrong while fetching dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData();
    }
  }, [isOwner]);

  if (loading) {
    return <div className="p-4">Loading dashboard...</div>;
  }

  return (
    <div className="px-4 pt-10 md:px-10 flex-1">
      <Title
        tittle="Admin Dashboard"
        subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"
      />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor"
          >
            <div>
              <h1 className="text-xs text-grey-500">{card.tittle}</h1>
              <p className="text-lg font-semibold">{card.value}</p>
            </div>

            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <img src={card.icon} alt="" className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-6 mb-8 w-full">
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full">
          <h1>Recent Bookings</h1>
          <p className="text-gray-500">Latest customer bookings</p>
          {data.recentBookings.length === 0 ? (
            <p className="mt-4 text-sm text-gray-400">No recent bookings</p>
          ) : (
            data.recentBookings.map((booking, index) => (
              <div
                key={index}
                className="mt-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <img
                      src={assets.listIconColored}
                      alt=""
                      className="h-5 w-5"
                    />
                  </div>
                  <div>
                    <p>
                      {booking.car?.brand || "Brand"}{" "}
                      {booking.car?.model || "Model"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {booking.createdAt?.split("T")[0] || "Unknown Date"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-medium">
                  <p className="text-sm text-gray-500">
                    {currency}
                    {booking.price}
                  </p>
                  <p className="px-3 py-0.5 border border-borderColor rounded-full text-sm">
                    {booking.status}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500">Revenue for current month</p>
          <p className="text-3xl mt-6 font-semibold text-primary">
            {currency} {data.monthlyRevenue}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
