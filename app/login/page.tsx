"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import toast from "react-hot-toast";
import heroFood from "@/app/assets/hero-food.jpg";
import { useRouter } from "next/navigation";
import { Mail, ArrowRight, Sparkles, User, Shield, Users, UserCircle } from "lucide-react";
import { useAuth, DEMO_USERS } from "../context/AuthContext";
import { Separator } from "@/components/ui/separator";

const Login = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    router.push("/");
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !name) {
      toast.error("Please enter both email and name");
      return;
    }
    
    setIsLoading(true);
    
    try {
      const success = await login(email, name);

      if (success) {
        toast.success("Welcome back! 🎉");
        setTimeout(() => router.push("/"), 300);
      } else {
        toast.error("Invalid credentials. Please use one of the demo accounts below.");
        setIsLoading(false);
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
      setIsLoading(false);
    }
  };

  const quickLogin = async (user: typeof DEMO_USERS[0]) => {
    setEmail(user.email);
    setName(user.name);
    setIsLoading(true);
    
    try {
      const success = await login(user.email, user.name);
      if (success) {
        toast.success(`Logging in as ${user.name} 🚀`);
        setTimeout(() => router.push("/"), 1000);
      } else {
        toast.error("Login failed");
        setIsLoading(false);
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
      setIsLoading(false);
    }
  };

  const getRoleIcon = (role: string) => {
    switch(role) {
      case 'admin': return <Shield className="w-4 h-4" />;
      case 'manager': return <Users className="w-4 h-4" />;
      case 'member': return <UserCircle className="w-4 h-4" />;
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
    <div className="min-h-[calc(100vh-64px)] flex">
      {/* Left side - Hero Image with Enhanced Overlay */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img 
          src={heroFood.src} 
          alt="Delicious food" 
          className="object-cover w-full h-full scale-105 animate-[scale_20s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/95 via-orange-500/90 to-amber-600/85" />
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-32 right-32 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="absolute inset-0 flex flex-col justify-center p-12 text-white z-10">
          <div className="mb-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full w-fit">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Fast & Fresh Delivery</span>
          </div>
          <h1 className="text-6xl font-bold mb-4 leading-tight">
            Order Your<br />
            <span className="text-amber-200">Favorite Food</span>
          </h1>
          <p className="text-xl opacity-90 max-w-md leading-relaxed">
            Delicious meals from top restaurants, delivered hot to your doorstep in minutes
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg">
            {[
              { label: "Restaurants", value: "500+" },
              { label: "Happy Customers", value: "50K+" },
              { label: "Avg Delivery", value: "25min" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-amber-200">{stat.value}</div>
                <div className="text-sm opacity-80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Login Form */} 
      <div className="flex-1 flex items-center p-2 justify-center">
        <Card className="w-full max-w-md border-none shadow-none bg-white/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex items-center gap-2 text-orange-600 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl">Eatzy</span>
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">Welcome Back</CardTitle>
            <CardDescription className="text-base">
              Sign in to continue your culinary journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="demo@eatzy.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                    required
                    className="pl-10 h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Nick Fury"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                    required
                    className="pl-10 h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>
              <Button 
                onClick={handleLogin}
                className="w-full h-12 cursor-pointer bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="border-l border-gray-200 h-full"></div>
        <Card className="w-full max-w-md border-none shadow-none bg-white/80 backdrop-blur-sm">

          <CardContent>
          <div className="">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-gray-500 font-medium">
                    Quick Access
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3 overflow-y-auto">
                {DEMO_USERS.map((user) => (
                  <Button
                    key={user.id}
                    variant="outline"
                    className="w-full cursor-pointer justify-between text-left h-auto py-4 px-4 border-2 border-gray-100 hover:border-orange-200 hover:bg-orange-50/50 transition-all duration-300 group"
                    onClick={() => quickLogin(user)}
                    disabled={isLoading}
                  >
                    <div className="flex flex-col items-start gap-2 flex-1">
                      <div className="flex items-center gap-2 w-full">
                        <span className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                          {user.name}
                        </span>
                        <div className="flex gap-1.5 ml-auto">
                          <Badge variant="outline" className={`text-xs ${getRoleColor(user.role)} flex items-center gap-1`}>
                            {getRoleIcon(user.role)}
                            {user.role}
                          </Badge>
                          <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600 border-gray-200">
                            {user.region}
                          </Badge>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{user.email}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all ml-2" />
                  </Button>
                ))}
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;