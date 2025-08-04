import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
export const AppContext = createContext();

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/data");
      console.log("User fetch success:", data); // ✅ Debug log

      if (data.success) {
        setUser(data.user);
        setIsOwner(data.user.role === "owner");
      } else {
        // Only logout if the token is invalid, not for other errors
        if (data.message === "not authorized") {
          logout();
        } else {
          toast.error(data.message || "Failed to fetch user");
        }
      }
    } catch (error) {
      console.error("User fetch error:", error); // ✅ Debug log
      
      // Only logout if it's an authentication error (401/403)
      if (error.response?.status === 401 || error.response?.status === 403 || 
          error.response?.data?.message === "not authorized") {
        logout();
      } else {
        // For network errors or other issues, don't logout
        console.warn("Network error during user fetch, keeping user logged in");
      }
    } finally {
      setIsLoading(false);
    }
  };


  const fetchCars = async () => {
    try {
      const { data } = await axios.get("/api/user/cars");
      console.log("Fetched cars:", data.cars); // Debug line
      data.success ? setCars(data.cars) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsOwner(false);
    axios.defaults.headers.common["Authorization"] = "";
    toast.success("You have been logged out ");
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    
    if (storedToken) {
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
      setIsLoading(false); // No token, so no need to fetch user
    }
  }, []);


  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      fetchUser();
      fetchCars();
    } else {
      // Clear user data when no token
      setUser(null);
      setIsOwner(false);
    }
  }, [token]);

  const value = {
    navigate,
    currency,
    axios,
    user,
    setUser,
    token,
    setToken,
    isOwner,
    setIsOwner,
    fetchUser,
    showLogin,
    setShowLogin,
    logout,
    fetchCars,
    cars,
    setCars,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
    isLoading,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
