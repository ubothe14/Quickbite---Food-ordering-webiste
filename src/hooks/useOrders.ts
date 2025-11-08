import { useState, useEffect } from 'react';

export const useOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);

  // Load orders from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('quickbite-orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure createdAt is converted back to Date object
        setOrders(
          parsed.map((order: any) => ({
            ...order,
            createdAt: new Date(order.createdAt),
          }))
        );
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  }, []);

  // Function to add new order
  const addOrder = (order: any) => {
    setOrders((prev) => {
      const updated = [...prev, order];
      localStorage.setItem('quickbite-orders', JSON.stringify(updated));
      return updated;
    });
  };

  return { orders, addOrder };
};
