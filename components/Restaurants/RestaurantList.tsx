"use client";
import { Clock, Star, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import restaurantItalian from "@/app/assets/restaurant-italian.jpg";
import restaurantSushi from "@/app/assets/restaurant-sushi.jpg";
import restaurantBurger from "@/app/assets/restaurant-burger.jpg";
import restaurantThai from "@/app/assets/restaurant-thai.jpg";
import React from "react";
import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";

function RestaurantList() {
  const { user, isAuthenticated, getUserRegion } = useAuth();
  
  const allRestaurants = [
    {
      id: 1,
      name: "Italian Pizza",
      description: "Authentic Italian flavors with a modern twist",
      cuisine: "Italian",
      image: restaurantItalian,
      rating: 4.8,
      deliveryTime: "25-35 min",
      minOrder: "$15",
      region: "India" as const,
    },
    {
      id: 2,
      name: "Sushi Master",
      description: "Best sushi from the heart of Tokyo",
      cuisine: "Japanese",
      image: restaurantSushi,
      rating: 4.9,
      deliveryTime: "30-40 min",
      minOrder: "$20",
      region: "India" as const,
    },
    {
      id: 3,
      name: "Burger Haven",
      description: "Gourmet burgers and classic American fare",
      cuisine: "American",
      image: restaurantBurger,
      rating: 4.7,
      deliveryTime: "20-30 min",
      minOrder: "$12",
      region: "America" as const,
    },
    {
      id: 4,
      name: "Thai Kitchen",
      description: "Authentic Thai flavors with a modern twist",
      cuisine: "Thai",
      image: restaurantThai,
      rating: 4.6,
      deliveryTime: "25-35 min",
      minOrder: "$15",
      region: "America" as const,
    },
  ];

  // Regional filtering: Admin sees all, Managers and Members see only their region
  const restaurants = isAuthenticated && user && (user.role === "manager" || user.role === "member")
    ? allRestaurants.filter(r => r.region === user.region)
    : allRestaurants;
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Popular Restaurants
          </h2>
          {isAuthenticated && user && user.role !== "admin" && (
            <Badge className="bg-orange-500 text-white">
              <MapPin className="w-3 h-3 mr-1" />
              {user.region}
            </Badge>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <Link
              href={`/restaurant/${restaurant.id}`}
              key={restaurant.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
            >
              <div className="relative h-48">
                <img
                  src={restaurant.image.src as string}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Badge className="bg-white text-foreground hover:bg-orange-500 hover:text-white transition">
                    {restaurant.cuisine}
                  </Badge>
                  <Badge className="bg-gray-800 text-white">
                    {restaurant.region}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {restaurant.name}
                </h3>
                <p className="text-sm text-gray-400 font-medium mb-4">
                  {restaurant.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{restaurant.rating}</span>
                  </div>
                  <div className="flex items-center font-medium space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RestaurantList;
