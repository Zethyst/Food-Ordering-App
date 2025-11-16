import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { itemIds } = await request.json();

    if (!itemIds || !Array.isArray(itemIds)) {
      return NextResponse.json(
        { error: 'Invalid item IDs' },
        { status: 400 }
      );
    }

    const itemNameMap: Record<number, string> = {
      1: 'Margherita Pizza',
      2: 'Carbonara Pasta',
      3: 'Lasagna',
      4: 'Tiramisu',
      5: 'California Roll',
      6: 'Salmon Nigiri',
      7: 'Tuna Sashimi',
      8: 'Miso Soup',
      9: 'Classic Burger',
      10: 'Cheese Burger',
      11: 'Crispy Fries',
      12: 'Milkshake',
      13: 'Pad Thai',
      14: 'Green Curry',
      15: 'Tom Yum Soup',
      16: 'Mango Sticky Rice',
    };

    const itemNames = itemIds.map(id => itemNameMap[id]).filter(Boolean);

    const menuItems = await prisma.menuItem.findMany({
      where: {
        name: { in: itemNames },
      },
      include: {
        restaurant: true,
      },
    });

    const mapping: Record<number, { dbId: string; restaurantId: string; restaurantName: string }> = {};
    
    itemIds.forEach(cartId => {
      const itemName = itemNameMap[cartId];
      const dbItem = menuItems.find(item => item.name === itemName);
      if (dbItem) {
        mapping[cartId] = {
          dbId: dbItem.id,
          restaurantId: dbItem.restaurantId,
          restaurantName: dbItem.restaurant.name,
        };
      }
    });

    return NextResponse.json({ success: true, mapping });
  } catch (error) {
    console.error('Map menu items error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

