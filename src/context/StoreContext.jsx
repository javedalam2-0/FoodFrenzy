import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StroreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

 const addToCart = (itemId) => {
  setCartItems((prevCart) => {
    // Make a copy of the previous cart
    const updatedCart = { ...prevCart };

    // If the item is not in the cart, add it with quantity 1
    if (!updatedCart[itemId]) {
      updatedCart[itemId] = 1;
    } 
    // If the item is already in the cart, increase its quantity
    else {
      updatedCart[itemId] += 1;
    }

    // Return the new updated cart
    return updatedCart;
  });
};


  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StroreContextProvider;
