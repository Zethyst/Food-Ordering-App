import Hero from "@/components/Hero/Hero";
import Categories from "@/components/Categories/Categories";
import RestaurantList from "@/components/Restaurants/RestaurantList";
import Features from "@/components/Features/Features";
import RecentOrders from "@/components/RecentOrders/RecentOrders";
import Footer from "@/components/Footer/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      <Hero />
      <Categories />
      <RestaurantList />
      <Features />
      <RecentOrders />
      <Footer />
    </div>
  );
}
