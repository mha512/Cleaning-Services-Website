import { createContext, useContext, useState } from 'react';

const LocationContext = createContext(null);

export const SERVICE_LOCATIONS = [
  { id: 'toronto', city: 'Toronto, ON', region: 'Canada', phone: '1-800-555-0192', emergency: '1 800 555 0199' },
  { id: 'new-york', city: 'New York, NY', region: 'USA', phone: '1-800-555-0148', emergency: '1 800 555 0199' },
  { id: 'chicago', city: 'Chicago, IL', region: 'USA', phone: '1-800-555-0164', emergency: '1 800 555 0199' },
  { id: 'vancouver', city: 'Vancouver, BC', region: 'Canada', phone: '1-800-555-0173', emergency: '1 800 555 0199' },
  { id: 'miami', city: 'Miami, FL', region: 'USA', phone: '1-800-555-0185', emergency: '1 800 555 0199' },
  { id: 'calgary', city: 'Calgary, AB', region: 'Canada', phone: '1-800-555-0151', emergency: '1 800 555 0199' },
];

export function LocationProvider({ children }) {
  const [selectedLocation, setSelectedLocation] = useState(SERVICE_LOCATIONS[0]);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    { id: 'window-pkg', title: 'Exterior & Interior Window Package', price: '$189', frequency: 'One-Time' },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item) => {
    setCartItems((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <LocationContext.Provider
      value={{
        selectedLocation,
        setSelectedLocation,
        isLocationModalOpen,
        setIsLocationModalOpen,
        isLoginModalOpen,
        setIsLoginModalOpen,
        cartItems,
        addToCart,
        removeFromCart,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error('useLocationContext must be used inside LocationProvider');
  }
  return ctx;
}
