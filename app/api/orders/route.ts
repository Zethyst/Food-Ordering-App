import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const limit = searchParams.get('limit');

    let orders;

    if (userId) {
      orders = await prisma.order.findMany({
        where: { userId },
        include: {
          restaurant: true,
          user: true,
          items: {
            include: {
              menuItem: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: limit ? parseInt(limit) : undefined,
      });
    } else {
      // Get recent orders for all users (for home page display)
      orders = await prisma.order.findMany({
        include: {
          restaurant: true,
          user: true,
          items: {
            include: {
              menuItem: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: limit ? parseInt(limit) : 10,
      });
    }

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error('Fetch orders error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const {
      orderNumber,
      userId,
      restaurantId,
      items,
      subtotal,
      deliveryFee,
      tax,
      total,
      paymentMethod,
      deliveryTime,
    } = data;

    if (!orderNumber || !userId || !restaurantId || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId,
        restaurantId,
        subtotal,
        deliveryFee,
        tax,
        total,
        paymentMethod,
        deliveryTime,
        status: 'pending',
        items: {
          create: items.map((item: any) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        restaurant: true,
        user: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

