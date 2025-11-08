import { useState, useEffect } from 'react';
import { Order, CartItem } from '@/types/menu';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (items: CartItem[], total: number, pickupTime: string) => {
    const newOrder: Order = {
      id: `ORD${String(orders.length + 1).padStart(3, '0')}`,
      items,
      total,
      status: 'preparing',
      pickupTime,
      studentName: 'Student', // This would come from auth in real app
      studentId: 'STU001', // This would come from auth in real app
      createdAt: new Date(),
    };
    
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  return {
    orders,
    addOrder,
    updateOrderStatus,
  };
};
