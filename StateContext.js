import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const Context = createContext();

export const StateContext = ({ children }) => {
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQty, setTotalQty] = useState(0);
  const [qty, setQty] = useState(1);

  // Add product to cart
  const onAdd = (product, quantity) => {
    const checkProductInCart = cartItems.find(item => item._id === product._id);

    if (checkProductInCart) {
      const updatedCartItems = cartItems.map(cartProduct =>
        cartProduct._id === product._id
          ? { ...cartProduct, quantity: cartProduct.quantity + quantity }
          : cartProduct
      );
      setCartItems(updatedCartItems);
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }

    setTotalPrice(prev => prev + product.price * quantity);
    setTotalQty(prev => prev + quantity);

    toast.success(`${quantity} ${product.name} added to the cart. Total: ₹${product.price * quantity}`);
  };

  // Remove product from cart
  const onRemove = (product) => {
    const foundProduct = cartItems.find(item => item._id === product._id);
    const newCartItems = cartItems.filter(item => item._id !== product._id);

    setTotalPrice(prev => prev - foundProduct.price * foundProduct.quantity);
    setTotalQty(prev => prev - foundProduct.quantity);
    setCartItems(newCartItems);
  };

  // Increment or decrement quantity in cart
  const toggleCartItemQuantity = (id, value) => {
    setCartItems(prevCartItems =>
      prevCartItems.map(item => {
        if (item._id === id) {
          const newQty = value === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1);
          setTotalPrice(prev => prev + (newQty - item.quantity) * item.price);
          setTotalQty(prev => prev + (newQty - item.quantity));
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  // Increment/decrement selected qty before adding to cart
  const incQty = () => setQty(prev => prev + 1);
  const decQty = () => setQty(prev => Math.max(1, prev - 1));

  return (
    <Context.Provider
      value={{
        showCart,
        setShowCart,
        cartItems,
        setCartItems,
        totalPrice,
        totalQty,
        qty,
        incQty,
        decQty,
        onAdd,
        toggleCartItemQuantity,
        onRemove,
        setTotalPrice,
        setTotalQty,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
