import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Seed database with restaurant data
export async function POST(request: NextRequest) {
  try {
    // Clear existing data (optional - comment out in production)
    await prisma.orderItem.deleteMany({});
    await prisma.order.deleteMany({});
    await prisma.menuItem.deleteMany({});
    await prisma.restaurant.deleteMany({});

    // Restaurant 1: Bella Italia (India)
    await prisma.restaurant.create({
      data: {
        name: 'Bella Italia',
        description: 'Authentic Italian flavors with a modern twist',
        cuisine: 'Italian',
        rating: 4.8,
        reviews: 324,
        deliveryTime: '25-35 min',
        deliveryFee: 2.99,
        minOrder: 15,
        address: '123 Pizza Street, Downtown Mumbai',
        phone: '+91 (555) 123-4567',
        region: 'India',
        image: '/assets/restaurant-italian.jpg',
        menuItems: {
          create: [
            {
              name: 'Margherita Pizza',
              description: 'Classic tomato, mozzarella, basil',
              price: 12.99,
              category: 'Pizza',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
            },
            {
              name: 'Carbonara Pasta',
              description: 'Creamy pasta with bacon',
              price: 14.99,
              category: 'Pasta',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop',
            },
            {
              name: 'Lasagna',
              description: 'Layered pasta with meat sauce',
              price: 15.99,
              category: 'Pasta',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
            },
            {
              name: 'Tiramisu',
              description: 'Coffee-flavored Italian dessert',
              price: 6.99,
              category: 'Dessert',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
            },
          ],
        },
      },
    });

    // Restaurant 2: Sushi Master (India)
    await prisma.restaurant.create({
      data: {
        name: 'Sushi Master',
        description: 'Best sushi from the heart of Tokyo',
        cuisine: 'Japanese',
        rating: 4.9,
        reviews: 512,
        deliveryTime: '30-40 min',
        deliveryFee: 3.99,
        minOrder: 20,
        address: '456 Sushi Lane, Delhi',
        phone: '+91 (555) 234-5678',
        region: 'India',
        image: '/assets/restaurant-sushi.jpg',
        menuItems: {
          create: [
            {
              name: 'California Roll',
              description: 'Crab, avocado, cucumber',
              price: 11.99,
              category: 'Rolls',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
            },
            {
              name: 'Salmon Nigiri',
              description: 'Fresh salmon on rice',
              price: 13.99,
              category: 'Nigiri',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1617196035796-6f7f2bb37fdb?w=400&h=300&fit=crop',
            },
            {
              name: 'Tuna Sashimi',
              description: 'Sliced raw tuna',
              price: 16.99,
              category: 'Sashimi',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&sat=-50',
            },
            {
              name: 'Miso Soup',
              description: 'Traditional Japanese soup',
              price: 4.99,
              category: 'Soup',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
            },
          ],
        },
      },
    });

    // Restaurant 3: Burger House (America)
    await prisma.restaurant.create({
      data: {
        name: 'Burger House',
        description: 'Gourmet burgers and classic American fare',
        cuisine: 'American',
        rating: 4.6,
        reviews: 289,
        deliveryTime: '20-30 min',
        deliveryFee: 1.99,
        minOrder: 12,
        address: '789 Burger Blvd, New York',
        phone: '+1 (555) 345-6789',
        region: 'America',
        image: '/assets/restaurant-burger.jpg',
        menuItems: {
          create: [
            {
              name: 'Classic Burger',
              description: 'Beef patty, lettuce, tomato',
              price: 10.99,
              category: 'Burgers',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
            },
            {
              name: 'Cheese Burger',
              description: 'Double cheese, special sauce',
              price: 12.99,
              category: 'Burgers',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
            },
            {
              name: 'Crispy Fries',
              description: 'Golden potato fries',
              price: 4.99,
              category: 'Sides',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop',
            },
            {
              name: 'Milkshake',
              description: 'Vanilla, chocolate, or strawberry',
              price: 5.99,
              category: 'Drinks',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
            },
          ],
        },
      },
    });

    // Restaurant 4: Thai Spice (America)
    await prisma.restaurant.create({
      data: {
        name: 'Thai Spice',
        description: 'Authentic Thai flavors with a modern twist',
        cuisine: 'Thai',
        rating: 4.7,
        reviews: 421,
        deliveryTime: '35-45 min',
        deliveryFee: 3.49,
        minOrder: 18,
        address: '321 Thai Street, Los Angeles',
        phone: '+1 (555) 456-7890',
        region: 'America',
        image: '/assets/restaurant-thai.jpg',
        menuItems: {
          create: [
            {
              name: 'Pad Thai',
              description: 'Stir-fried rice noodles',
              price: 13.99,
              category: 'Noodles',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop',
            },
            {
              name: 'Green Curry',
              description: 'Spicy coconut curry',
              price: 14.99,
              category: 'Curry',
              isPopular: true,
              image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
            },
            {
              name: 'Tom Yum Soup',
              description: 'Hot and sour Thai soup',
              price: 9.99,
              category: 'Soup',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
            },
            {
              name: 'Mango Sticky Rice',
              description: 'Sweet dessert with coconut',
              price: 6.99,
              category: 'Dessert',
              isPopular: false,
              image: 'https://images.unsplash.com/photo-1604085792782-8d92f276d7d8?w=400&h=300&fit=crop',
            },
          ],
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with 4 restaurants and their menu items',
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    );
  }
}

