"use client";
import React, { useState } from "react";
import { ShoppingCart, LogOut, User, Shield, Users, UserCircle, ChevronDown } from "lucide-react";
import { useCart } from "@/app/hooks/useCart";
import { useAuth } from "@/app/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

function Navbar() {
    const { items } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const router = useRouter();
    const [showDropdown, setShowDropdown] = useState(false);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
      logout();
      toast.success("Logged out successfully!");
      router.push("/login");
    };

    const getRoleIcon = (role: string) => {
      switch(role) {
        case 'admin': return <Shield className="w-3 h-3" />;
        case 'manager': return <Users className="w-3 h-3" />;
        case 'member': return <UserCircle className="w-3 h-3" />;
        default: return null;
      }
    };

    const getRoleColor = (role: string) => {
      switch(role) {
        case 'admin': return 'bg-purple-100 text-purple-700 border-purple-200';
        case 'manager': return 'bg-blue-100 text-blue-700 border-blue-200';
        case 'member': return 'bg-green-100 text-green-700 border-green-200';
        default: return 'bg-gray-100 text-gray-700 border-gray-200';
      }
    };
  
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">EZ</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">Eatzy</span>
          </Link>

          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <Link href="/cart" className="relative cursor-pointer rounded-2xl hover:bg-orange-300 hover:text-white p-2 transition">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {itemCount > 0 && (
                  <span className="absolute -top-0 -right-0 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.region}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500 mb-2">{user.email}</p>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={`text-xs ${getRoleColor(user.role)} flex items-center gap-1`}>
                          {getRoleIcon(user.role)}
                          {user.role}
                        </Badge>
                        <Badge variant="outline" className="text-xs bg-gray-50">
                          {user.region}
                        </Badge>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition cursor-pointer">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
