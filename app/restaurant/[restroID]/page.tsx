"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import restaurantItalian from "@/app/assets/restaurant-italian.jpg";
import restaurantSushi from "@/app/assets/restaurant-sushi.jpg";
import restaurantBurger from "@/app/assets/restaurant-burger.jpg";
import restaurantThai from "@/app/assets/restaurant-thai.jpg";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Plus, 
  Star, 
  MapPin, 
  Phone, 
  Info,
  Check,
  ChevronRight,
  Heart,
  Share2,
  AlertCircle
} from "lucide-react";
import { useCart } from "@/app/hooks/useCart";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import toast from "react-hot-toast";

function Page() {
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please login to view restaurants");
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const restaurantData = {
    1: {
      name: "Bella Italia",
      cuisine: "Italian",
      rating: 4.8,
      reviews: 324,
      deliveryTime: "25-35 min",
      deliveryFee: 2.99,
      minOrder: 15,
      address: "123 Pizza Street, Downtown Mumbai",
      phone: "+91 (555) 123-4567",
      region: "India" as const,
      image: restaurantItalian,
      menu: [
        {
          id: 1,
          name: "Margherita Pizza",
          description: "Classic tomato, mozzarella, basil",
          price: 12.99,
          category: "Pizza",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
        },
        {
          id: 2,
          name: "Carbonara Pasta",
          description: "Creamy pasta with bacon",
          price: 14.99,
          category: "Pasta",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
        },
        {
          id: 3,
          name: "Lasagna",
          description: "Layered pasta with meat sauce",
          price: 15.99,
          category: "Pasta",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop",
        },
        {
          id: 4,
          name: "Tiramisu",
          description: "Coffee-flavored Italian dessert",
          price: 6.99,
          category: "Dessert",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        },
      ],
    },
    2: {
      name: "Sushi Master",
      cuisine: "Japanese",
      rating: 4.9,
      reviews: 512,
      deliveryTime: "30-40 min",
      deliveryFee: 3.99,
      minOrder: 20,
      address: "456 Sushi Lane, Delhi",
      phone: "+91 (555) 234-5678",
      region: "India" as const,
      image: restaurantSushi,
      menu: [
        {
          id: 5,
          name: "California Roll",
          description: "Crab, avocado, cucumber",
          price: 11.99,
          category: "Rolls",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        },
        {
          id: 6,
          name: "Salmon Nigiri",
          description: "Fresh salmon on rice",
          price: 13.99,
          category: "Nigiri",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1617196035796-6f7f2bb37fdb?w=400&h=300&fit=crop",
        },
        {
          id: 7,
          name: "Tuna Sashimi",
          description: "Sliced raw tuna",
          price: 16.99,
          category: "Sashimi",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&sat=-50",
        },
        {
          id: 8,
          name: "Miso Soup",
          description: "Traditional Japanese soup",
          price: 4.99,
          category: "Soup",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop",
        },
      ],
    },
    3: {
      name: "Burger House",
      cuisine: "American",
      rating: 4.6,
      reviews: 289,
      deliveryTime: "20-30 min",
      deliveryFee: 1.99,
      minOrder: 12,
      address: "789 Burger Blvd, New York",
      phone: "+1 (555) 345-6789",
      region: "America" as const,
      image: restaurantBurger,
      menu: [
        {
          id: 9,
          name: "Classic Burger",
          description: "Beef patty, lettuce, tomato",
          price: 10.99,
          category: "Burgers",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        },
        {
          id: 10,
          name: "Cheese Burger",
          description: "Double cheese, special sauce",
          price: 12.99,
          category: "Burgers",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
        },
        {
          id: 11,
          name: "Crispy Fries",
          description: "Golden potato fries",
          price: 4.99,
          category: "Sides",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop",
        },
        {
          id: 12,
          name: "Milkshake",
          description: "Vanilla, chocolate, or strawberry",
          price: 5.99,
          category: "Drinks",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop",
        },
      ],
    },
    4: {
      name: "Thai Spice",
      cuisine: "Thai",
      rating: 4.7,
      reviews: 421,
      deliveryTime: "35-45 min",
      deliveryFee: 3.49,
      minOrder: 18,
      address: "321 Thai Street, Los Angeles",
      phone: "+1 (555) 456-7890",
      region: "America" as const,
      image: restaurantThai,
      menu: [
        {
          id: 13,
          name: "Pad Thai",
          description: "Stir-fried rice noodles",
          price: 13.99,
          category: "Noodles",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
        },
        {
          id: 14,
          name: "Green Curry",
          description: "Spicy coconut curry",
          price: 14.99,
          category: "Curry",
          isPopular: true,
          image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
        },
        {
          id: 15,
          name: "Tom Yum Soup",
          description: "Hot and sour Thai soup",
          price: 9.99,
          category: "Soup",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
        },
        {
          id: 16,
          name: "Mango Sticky Rice",
          description: "Sweet dessert with coconut",
          price: 6.99,
          category: "Dessert",
          isPopular: false,
          image: "https://images.unsplash.com/photo-1604085792782-8d92f276d7d8?w=400&h=300&fit=crop",
        },
      ],
    },
  };

  const { restroID } = useParams<{ restroID: string }>();
  const { addItem } = useCart();
  const restaurant = restroID ? restaurantData[restroID as '1' | '2' | '3' | '4'] : undefined;

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Restaurant not found</h1>
        </div>
      </div>
    );
  }

  // Regional Access Control: Check if user has access to this restaurant
  if (user && (user.role === 'manager' || user.role === 'member') && user.region !== restaurant.region) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4">
          <div className="bg-red-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-16 w-16 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Access Denied</h1>
          <p className="text-gray-600 mb-8 max-w-sm mx-auto">
            This restaurant is in {restaurant.region}. You can only access restaurants in your region ({user.region}).
          </p>
          <Button onClick={() => router.push("/")} className="bg-orange-500 hover:bg-orange-600">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (item: typeof restaurant.menu[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      restaurant: restaurant.name,
    });
    
    setAddedItems(prev => new Set(prev).add(item.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.id);
        return newSet;
      });
    }, 2000);
  };

  const categories = Array.from(new Set(restaurant.menu.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header with Hero Image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={restaurant.image.src}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur">
            <Heart className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="max-w-7xl mx-auto">
            <Badge className="mb-3 bg-orange-500 hover:bg-orange-600 text-white border-0">
              {restaurant.cuisine}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur px-3 py-1.5 rounded-full">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{restaurant.rating}</span>
                <span className="text-white/80">({restaurant.reviews})</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur px-3 py-1.5 rounded-full">
                <Clock className="h-4 w-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur px-3 py-1.5 rounded-full">
                <Info className="h-4 w-4" />
                <span>Min ${restaurant.minOrder}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {/* Category Tabs */}
        <div className="mb-8 sticky top-0 bg-gray-50 py-4 z-20">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <Button
              onClick={() => setActiveCategory("")}
              className={activeCategory === "" ? "bg-orange-500 hover:bg-orange-600 border-none shadow cursor-pointer" : "border-none shadow cursor-pointer"}
            >
              All Items
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "default"}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "bg-orange-500 hover:bg-orange-600 border-none shadow" : "border-none shadow cursor-pointer"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items by Category */}
        {categories
          .filter(cat => activeCategory === "" || cat === activeCategory)
          .map((category) => (
          <div key={category} className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-900">{category}</h2>
              <ChevronRight className="h-6 w-6 text-gray-400" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurant.menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <Card 
                    key={item.id} 
                    className="group hover:shadow-xl border-none transition-all duration-300 border-2 hover:border-orange-500 overflow-hidden"
                  >
                    <CardContent className="p-0">
                      {/* Item Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        {item.isPopular && (
                          <Badge className="border-none absolute top-3 left-3 bg-orange-500 text-white border-0">
                            Popular
                          </Badge>
                        )}
                      </div>

                      {/* Item Details */}
                      <div className="p-5">
                        <div className="mb-3">
                          <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-orange-500 transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-orange-500">
                            ${item.price}
                          </div>
                          <Button
                            onClick={() => handleAddToCart(item)}
                            className={`cursor-pointer text-white transition-all duration-300 ${
                              addedItems.has(item.id)
                                ? "bg-green-500 hover:bg-green-600"
                                : "bg-orange-500 hover:bg-orange-600"
                            }`}
                            size="sm"
                          >
                            {addedItems.has(item.id) ? (
                              <>
                                <Check className="h-4 w-4 mr-1" />
                                Added
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4 mr-1" />
                                Add
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page;