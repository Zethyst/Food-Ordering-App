"use client";
import React, { useState, useEffect } from 'react'
import { useCart } from '../hooks/useCart';
import { Minus, Plus, ShoppingBag, Trash2, ArrowLeft, Tag, Clock, Shield, CheckCircle, Home, Package, CreditCard, AlertCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

type CheckoutStatus = 'idle' | 'loading' | 'success';
type PaymentMethod = 'credit_card' | 'debit_card' | 'paypal' | 'cash';

interface PaymentMethodOption {
  id: PaymentMethod;
  name: string;
  last4?: string;
}

function Page() {
    const router = useRouter();
    const { items, updateQuantity, removeItem, total, clearCart } = useCart();
    const { user, isAuthenticated, canCheckout, canCancelOrder, canUpdatePayment } = useAuth();
    const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus>('idle');
    const [orderNumber, setOrderNumber] = useState('');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>([
      { id: 'credit_card', name: 'Credit Card', last4: '4242' },
      { id: 'debit_card', name: 'Debit Card', last4: '5555' },
      { id: 'paypal', name: 'PayPal' },
    ]);
    const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('credit_card');
    const deliveryFee = 3.99;
    const tax = total * 0.1;
    const grandTotal = total + deliveryFee + tax;

    // Redirect if not authenticated
    useEffect(() => {
      if (!isAuthenticated) {
        toast.error("Please login to view your cart");
        router.push("/login");
      }
    }, [isAuthenticated, router]);

    const handleCheckout = async () => {
      if (items.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      // RBAC Check: Only Admin and Manager can checkout
      if (!canCheckout()) {
        toast.error("You don't have permission to checkout. Only Admin and Manager can place orders.");
        return;
      }

      if (!user) {
        toast.error("User not authenticated");
        return;
      }
      
      setCheckoutStatus('loading');
      
      const orderNum = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setOrderNumber(orderNum);
      
      try {
        const cartItemIds = items.map(item => item.id);
        
        const mappingResponse = await fetch('/api/menu-items/by-cart-id', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ itemIds: cartItemIds }),
        });

        const mappingData = await mappingResponse.json();

        if (!mappingData.success || !mappingData.mapping) {
          throw new Error('Failed to map items to database');
        }

        const mapping = mappingData.mapping;
        
        const firstMappedItem = mapping[items[0].id];
        if (!firstMappedItem) {
          throw new Error('Could not find restaurant for items');
        }

        const restaurantId = firstMappedItem.restaurantId;
        
        const orderItems = items.map(item => {
          const mapped = mapping[item.id];
          if (!mapped) {
            throw new Error(`Could not map item ID ${item.id}`);
          }
          return {
            menuItemId: mapped.dbId,
            quantity: item.quantity,
            price: item.price,
          };
        });

        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderNumber: orderNum,
            userId: user.id,
            restaurantId: restaurantId,
            items: orderItems,
            subtotal: total,
            deliveryFee: deliveryFee,
            tax: tax,
            total: grandTotal,
            paymentMethod: selectedPayment,
            deliveryTime: '30-45 min',
          }),
        });

        const data = await response.json();

        if (data.success) {
          setTimeout(() => {
            clearCart();
            setCheckoutStatus('success');
            toast.success("Order placed and saved successfully!");
          }, 2000);
        } else {
          throw new Error(data.error || 'Failed to save order');
        }
      } catch (error) {
        console.error('Checkout error:', error);
        toast.error(`Failed to save order: ${error instanceof Error ? error.message : 'Please try again.'}`);
        setCheckoutStatus('idle');
      }
    };

    const handleCancelOrder = () => {
      // RBAC Check: Only Admin and Manager can cancel orders
      if (!canCancelOrder()) {
        toast.error("You don't have permission to cancel orders. Only Admin and Manager can cancel.");
        return;
      }
      
      clearCart();
      toast.success("Order cancelled successfully");
    };

    const handleAddPaymentMethod = () => {
      // RBAC Check: Only Admin can update payment methods
      if (!canUpdatePayment()) {
        toast.error("You don't have permission to manage payment methods. Only Admin can update payment.");
        return;
      }
      if (paymentMethods.find(method => method.id === 'cash')) {
        toast.error("Cash on Delivery is already added");
        return;
      }
      const newMethod: PaymentMethodOption = {
        id: 'cash',
        name: 'Cash on Delivery',
      };
      setPaymentMethods([...paymentMethods, newMethod]);
      toast.success("Payment method added successfully!");
      setShowPaymentModal(false);
    };

    const itemsByRestaurant = items.reduce((acc, item) => {
      if (!acc[item.restaurant]) {
        acc[item.restaurant] = [];
      }
      acc[item.restaurant].push(item);
      return acc;
    }, {} as Record<string, typeof items>);

    if (checkoutStatus === 'loading') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="relative">
              {/* Animated circles */}
              <div className="w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-20"></div>
                <div className="absolute inset-4 bg-orange-400 rounded-full animate-pulse"></div>
                <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
                  <Package className="h-12 w-12 text-orange-500 animate-bounce" />
                </div>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3 animate-pulse">Processing Your Order</h2>
            <p className="text-gray-600 mb-8 max-w-sm mx-auto">
              Please wait while we prepare your delicious meal...
            </p>
            <div className="flex flex-col gap-2 max-w-xs mx-auto">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Confirming order details</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-100"></div>
                <span>Processing payment</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse delay-200"></div>
                <span>Notifying restaurant</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (checkoutStatus === 'success') {
      return (
        <div className="pt-10 bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center">
          <div className="text-center px-4 max-w-2xl mx-auto">

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              Order Placed Successfully!
            </h1>
            <p className="text-lg text-gray-600 mb-8 animate-fade-in-delay">
              Thank you for your order. Your delicious meal is on its way!
            </p>

            {/* Order Details Card */}
            <Card className="mb-8 shadow-xl border-2 border-green-200 animate-slide-up">
              <CardHeader className="bg-gradient-to-r from-green-500 to-green-400 text-white">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Package className="h-5 w-5" />
                  Order Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Order Number</p>
                  <p className="text-2xl font-bold text-gray-900 font-mono">{orderNumber}</p>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Estimated Delivery</p>
                    <p className="font-semibold text-gray-900 flex items-center gap-1">
                      <Clock className="h-4 w-4 text-orange-500" />
                      30-45 min
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Total Amount</p>
                    <p className="font-semibold text-green-600 text-lg">${grandTotal.toFixed(2)}</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800 font-medium flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Payment confirmed - Your order is being prepared
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
              <Link href="/">
                <Button className="bg-orange-500 hover:bg-orange-600 cursor-pointer text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  <Home className="h-5 w-5 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-2 border-gray-300 cursor-pointer px-8 py-6 text-lg rounded-full hover:border-orange-500 hover:text-orange-500 transition-all"
                onClick={() => setCheckoutStatus('idle')}
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Order More
              </Button>
            </div>
          </div>
        </div>
      );
    }
  
    if (items.length === 0) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="bg-orange-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-16 w-16 text-orange-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 max-w-sm mx-auto">
              Looks like you haven't added any delicious items yet. Start exploring our restaurants!
            </p>
            <Link href="/">
              <Button className="bg-orange-500 hover:bg-orange-600 cursor-pointer text-white px-8 py-6 text-lg rounded-full">
                Browse Restaurants
              </Button>
            </Link>
          </div>
        </div>
      );
    }
  
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <Button onClick={() => router.back()} variant="ghost" size="icon" className="rounded-full cursor-pointer hover:bg-orange-500 hover:text-white">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>
                  <p className="text-sm text-gray-600">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {user && (
                <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-500 p-3 rounded-full">
                        <Shield className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Logged in as {user.name}</p>
                        <p className="text-sm text-gray-700">Role: {user.role.toUpperCase()} | Region: {user.region}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {user && user.role === 'member' && (
                <Card className="border-2 border-yellow-200 bg-gradient-to-r from-yellow-50 to-yellow-100">
                  <CardContent className="p-4 flex items-center gap-3">
                    <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Limited Access</p>
                      <p className="text-sm text-gray-700">As a Team Member, you can add items to cart but cannot checkout or cancel orders.</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="border-2 border-orange-500 bg-gradient-to-r from-orange-50 to-orange-100">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-orange-500 p-3 rounded-full">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Estimated Delivery</p>
                    <p className="text-sm text-gray-700">30-45 minutes</p>
                  </div>
                </CardContent>
              </Card>

              {Object.entries(itemsByRestaurant).map(([restaurant, restaurantItems]) => (
                <div key={restaurant}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-orange-500 w-1 h-6 rounded-full"></div>
                    <h2 className="text-xl font-bold text-gray-900">{restaurant}</h2>
                  </div>
                  
                  <div className="space-y-3">
                    {restaurantItems.map((item) => (
                      <Card key={item.id} className="hover:shadow-lg transition-shadow duration-300 border-none">
                        <CardContent className="p-0">
                          <div className="flex items-center gap-4 p-4">
                            <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-3xl">🍽️</span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-lg text-gray-900 mb-1">{item.name}</h3>
                              <p className="text-sm text-gray-600 mb-2">{item.restaurant}</p>
                              <p className="text-orange-500 font-bold text-xl">${item.price.toFixed(2)}</p>
                            </div>
                            
                            <div className="flex flex-col items-end gap-3">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  removeItem(item.id);
                                  toast.success("Item removed from cart");
                                }}
                                className="h-8 w-8 cursor-pointer text-gray-500 hover:text-red-500 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>

                              <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                  className="h-8 w-8 cursor-pointer rounded-full hover:bg-orange-500 hover:text-white"
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-8 w-8 cursor-pointer rounded-full hover:bg-orange-500 hover:text-white"
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}

              <Card className="border-dashed border-2">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Tag className="h-5 w-5 text-orange-500" />
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      className="flex-1 outline-none text-gray-900 placeholder:text-gray-400"
                    />
                    <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">
                      Apply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
  
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <Card className="shadow-lg border-none">
                  <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      Order Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal</span>
                        <span className="font-semibold">${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Delivery Fee</span>
                        <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Tax (10%)</span>
                        <span className="font-semibold">${tax.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between font-bold text-xl text-gray-900">
                      <span>Total</span>
                      <span className="text-orange-500">${grandTotal.toFixed(2)}</span>
                    </div>

                    {total > 50 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                        <p className="text-sm text-green-700 font-medium">
                          🎉 You saved $3.99 on delivery!
                        </p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Payment Method</label>
                      <div className="space-y-2">
                        {paymentMethods.map((method) => (
                          <div
                            key={method.id}
                            onClick={() => setSelectedPayment(method.id)}
                            className={`flex items-center justify-between p-3 border-2 rounded-lg cursor-pointer transition-all ${
                              selectedPayment === method.id
                                ? 'border-orange-500 bg-orange-50'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <CreditCard className="h-4 w-4 text-gray-600" />
                              <span className="font-medium text-gray-900">{method.name}</span>
                              {method.last4 && (
                                <span className="text-xs text-gray-500">****{method.last4}</span>
                              )}
                            </div>
                            {selectedPayment === method.id && (
                              <CheckCircle className="h-5 w-5 text-orange-500" />
                            )}
                          </div>
                        ))}
                      </div>
                      {canUpdatePayment() && (
                        <Button 
                          onClick={handleAddPaymentMethod}
                          variant="outline"
                          className="w-full mt-2 border-dashed"
                        >
                          + Add Payment Method (Admin Only)
                        </Button>
                      )}
                      {!canUpdatePayment() && user && (
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                          <Lock className="h-3 w-3" />
                          <span>Only Admin can manage payment methods</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex flex-col gap-3">
                    <Button 
                      className={`w-full cursor-pointer text-white py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all ${
                        canCheckout()
                          ? 'bg-orange-500 hover:bg-orange-600'
                          : 'bg-gray-400 cursor-not-allowed'
                      }`}
                      onClick={handleCheckout}
                      disabled={!canCheckout()}
                    >
                      {canCheckout() ? 'Proceed to Checkout' : 'Checkout Disabled (Admin/Manager Only)'}
                    </Button>
                    
                    {canCancelOrder() && (
                      <Button 
                        variant="outline"
                        className="w-full cursor-pointer border-red-500 text-red-500 hover:bg-red-50 py-6 text-lg rounded-full"
                        onClick={handleCancelOrder}
                      >
                        Cancel Order
                      </Button>
                    )}
                  </CardFooter>
                </Card>

                <Card className="bg-gradient-to-br from-gray-50 to-white border-none">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <Shield className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <p>
                        <span className="font-semibold">Safe & Secure:</span> Your payment information is protected
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className='border-none'>
                  <CardContent className="p-4 space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Free delivery on orders over $50
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      100% money-back guarantee
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      24/7 customer support
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default Page;