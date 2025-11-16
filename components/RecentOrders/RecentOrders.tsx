"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Package, CheckCircle, User, MapPin } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext';

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  menuItem: {
    id: string;
    name: string;
    image?: string;
  };
}

interface Order {
  id: string;
  orderNumber: string;
  total: number;
  status: string;
  createdAt: string;
  deliveryTime: string;
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    region: string;
  };
  user: {
    id: string;
    name: string;
    region: string;
  };
  items: OrderItem[];
}

function RecentOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Fetch recent orders (limit to 6 for display)
        const response = await fetch('/api/orders?limit=6');
        const data = await response.json();

        if (data.success) {
          setOrders(data.orders);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'preparing':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Recent Orders</h2>
            <p className="text-gray-600 mt-2">Loading recent orders...</p>
          </div>
        </div>
      </section>
    );
  }

  if (orders.length === 0) {
    return (
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Orders</h2>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-8 max-w-md mx-auto">
              <Package className="w-16 h-16 text-orange-400 mx-auto mb-4" />
              <p className="text-gray-600">No orders yet. Be the first to order!</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full mb-4">
            <Package className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-600">Live Orders</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Recent Orders
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what others are ordering right now
          </p>
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <Card
              key={order.id}
              className="hover:shadow-xl transition-all duration-300 border-none hover:border-orange-300 overflow-hidden group"
            >
              <CardContent className="p-0">
                {/* Order Header */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-400 p-4 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm font-semibold">
                      {order.orderNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm opacity-90">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(order.createdAt)}</span>
                  </div>
                </div>

                {/* Order Details */}
                <div className="p-4 space-y-3">
                  {/* Restaurant */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1 group-hover:text-orange-500 transition-colors">
                        {order.restaurant.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Badge variant="outline" className="text-xs">
                          {order.restaurant.cuisine}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {order.restaurant.region}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="border-t pt-3">
                    <div className="text-sm text-gray-600 mb-2">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}:
                    </div>
                    <div className="space-y-1">
                      {order.items.slice(0, 2).map((item) => (
                        <div
                          key={item.id}
                          className="text-sm flex items-center justify-between"
                        >
                          <span className="text-gray-700">
                            {item.quantity}x {item.menuItem.name}
                          </span>
                          <span className="text-gray-500 font-medium">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                      {order.items.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{order.items.length - 2} more items
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Customer Info (only show if not the current user or if admin) */}
                  {isAuthenticated && user && (user.role === 'admin' || order.user.id !== user.id) && (
                    <div className="border-t pt-3 flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      <span>{order.user.name}</span>
                      <Badge variant="outline" className="text-xs ml-auto">
                        {order.user.region}
                      </Badge>
                    </div>
                  )}

                  {/* Total */}
                  <div className="border-t pt-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Total</span>
                    <span className="text-xl font-bold text-orange-500">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>

                  {/* Delivery Time */}
                  <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-gray-700">
                      Estimated: {order.deliveryTime}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Orders Link */}
        {orders.length >= 6 && (
          <div className="text-center mt-12">
            <a
              href="/orders"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold text-lg group"
            >
              View All Orders
              <CheckCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentOrders;

