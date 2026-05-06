import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

  const [cartItems, setCartItems] = useState({});
  const [food_list, setFoodList] = useState([]);
  const [token, setToken] = useState("");

  const url = "http://localhost:4000";

  // 🛒 Add to cart
  const addToCart = async (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] ? prev[itemId] + 1 : 1,
    }));

    try {
      if (token) {
        await axios.post(`${url}/api/cart/add`, { itemId }, {
          headers: { token }
        });
      }
    } catch (error) {
      console.error("Add to cart failed:", error.message);
    }
  };

  // ➖ Remove from cart
  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) - 1),
    }));

    try {
      if (token) {
        await axios.post(`${url}/api/cart/remove`, { itemId }, {
          headers: { token }
        });
      }
    } catch (error) {
      console.error("Remove from cart failed:", error.message);
    }
  };

  // 💰 Total amount
  const getTotalCartAmount = () => {
    let total = 0;

    for (const itemId in cartItems) {
      const itemInfo = food_list.find(
        item => item._id.toString() === itemId.toString()
      );

      if (itemInfo) {
        total += itemInfo.price * cartItems[itemId];
      }
    }

    return total;
  };

  // 🍔 Fetch food list
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      setFoodList(response.data.data || []);
    } catch (error) {
      console.error("❌ Backend not reachable:", error.message);
    }
  };

  // 🛒 Load cart data
  const loadCartData = async (token) => {
    try {
      const response = await axios.get(`${url}/api/cart/get`, {
        headers: { token },
      });

      setCartItems(response.data.cartData || {});
    } catch (error) {
      console.error("❌ Cart load failed:", error.message);
    }
  };

  // 🔁 Load data
  useEffect(() => {
    const loadData = async () => {
      await fetchFoodList();

      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
        await loadCartData(savedToken);
      }
    };

    loadData();
  }, []);

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};