import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const region = searchParams.get('region');

    let restaurants;
    
    if (region && region !== 'Global') {
      restaurants = await prisma.restaurant.findMany({
        where: { region },
        include: {
          menuItems: true,
        },
      });
    } else {
      restaurants = await prisma.restaurant.findMany({
        include: {
          menuItems: true,
        },
      });
    }

    return NextResponse.json({ success: true, restaurants });
  } catch (error) {
    console.error('Fetch restaurants error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const restaurant = await prisma.restaurant.create({
      data: {
        name: data.name,
        description: data.description,
        cuisine: data.cuisine,
        rating: data.rating,
        reviews: data.reviews || 0,
        deliveryTime: data.deliveryTime,
        deliveryFee: data.deliveryFee,
        minOrder: data.minOrder,
        address: data.address,
        phone: data.phone,
        region: data.region,
        image: data.image,
        menuItems: {
          create: data.menuItems || [],
        },
      },
      include: {
        menuItems: true,
      },
    });

    return NextResponse.json({ success: true, restaurant });
  } catch (error) {
    console.error('Create restaurant error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

