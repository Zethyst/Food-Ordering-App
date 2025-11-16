# Database Integration Fix - ObjectID Issues

## Problem
The initial implementation was passing hardcoded IDs (1, 2, 3, 4) which aren't valid MongoDB ObjectIDs. MongoDB ObjectIDs must be 24-character hexadecimal strings (12 bytes).

## Error Message
```
Malformed ObjectID: provided hex string representation must be exactly 12 bytes, 
instead got: "1", length 1 for the field 'restaurantId'
```

## Solution Implemented

### 1. Created Menu Item Mapping API (`/api/menu-items/by-cart-id`)
This endpoint maps hardcoded cart item IDs (1-16) to actual MongoDB MenuItem IDs.

**How it works:**
- Takes array of cart item IDs
- Uses a mapping dictionary to get item names
- Queries database for actual MenuItem documents
- Returns mapping of cart ID → {dbId, restaurantId, restaurantName}

### 2. Created Restaurant Lookup API (`/api/restaurants/by-name`)
Fetches restaurant by name to get the actual MongoDB ObjectId.

### 3. Updated Cart Checkout Flow
The checkout process now:
1. Collects all cart item IDs
2. Calls `/api/menu-items/by-cart-id` to get database mappings
3. Extracts actual MongoDB ObjectIDs for menu items and restaurant
4. Creates order with proper ObjectIDs
5. Saves successfully to MongoDB

## Important Notes

### Before Using the App:

**YOU MUST SEED THE DATABASE FIRST!**

1. Start your dev server:
   ```bash
   npm run dev
   ```

2. Visit the seed endpoint:
   ```
   http://localhost:3000/api/seed
   ```

3. Or use curl/Postman:
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

This creates:
- 4 restaurants in MongoDB
- 16 menu items linked to restaurants
- Proper MongoDB ObjectIDs for all records

### Why This Is Needed:

The app uses hardcoded item IDs (1-16) in the frontend for simplicity, but the database needs actual MongoDB ObjectIDs. The mapping API bridges this gap by:

1. Converting cart IDs to menu item names
2. Finding those items in the database
3. Returning the real MongoDB ObjectIDs
4. Using those IDs when creating orders

## Updated Files

### New API Routes:
- `app/api/menu-items/by-cart-id/route.ts` - Maps cart IDs to DB IDs
- `app/api/restaurants/by-name/route.ts` - Gets restaurant by name

### Modified Files:
- `app/cart/page.tsx` - Updated checkout to use mapping API

## Testing the Fix

### 1. Verify Database is Seeded
```bash
# Visit in browser or use curl
POST http://localhost:3000/api/seed

# Should return:
{
  "success": true,
  "message": "Database seeded successfully with 4 restaurants and their menu items"
}
```

### 2. Check Restaurant IDs in Database
```bash
# Using Prisma Studio
npx prisma studio

# Navigate to Restaurant table
# Copy an ObjectId (should be 24 characters like: 6750a1b2c3d4e5f6g7h8i9j0)
```

### 3. Test Checkout Flow
1. Login as Admin or Manager
2. Add items to cart from any restaurant
3. Go to cart page
4. Click "Proceed to Checkout"
5. Should see loading state for 2-3 seconds
6. Should see "Order placed and saved successfully!"
7. Check MongoDB - order should be created with proper ObjectIDs

### 4. Verify Recent Orders Display
1. Go to home page
2. Scroll to "Recent Orders" section
3. Should see your order displayed
4. All data should be properly formatted

## Error Handling

The updated checkout now includes better error messages:

- "Failed to map items to database" - Seed endpoint not run yet
- "Could not find restaurant for items" - Restaurant not in database
- "Could not map item ID X" - Menu item not found in database

## Item ID Mapping Reference

```typescript
{
  // Bella Italia (India)
  1: 'Margherita Pizza',
  2: 'Carbonara Pasta',
  3: 'Lasagna',
  4: 'Tiramisu',
  
  // Sushi Master (India)
  5: 'California Roll',
  6: 'Salmon Nigiri',
  7: 'Tuna Sashimi',
  8: 'Miso Soup',
  
  // Burger House (America)
  9: 'Classic Burger',
  10: 'Cheese Burger',
  11: 'Crispy Fries',
  12: 'Milkshake',
  
  // Thai Spice (America)
  13: 'Pad Thai',
  14: 'Green Curry',
  15: 'Tom Yum Soup',
  16: 'Mango Sticky Rice',
}
```

## Production Considerations

For production deployment, consider:

1. **Pre-seed database** during deployment
2. **Cache menu item mappings** to reduce DB queries
3. **Add item IDs to cart** when adding items (use DB IDs from start)
4. **Implement proper error recovery** if items are deleted
5. **Add validation** to ensure all items belong to same restaurant

## Troubleshooting

### "Malformed ObjectID" Error
- **Cause:** Database not seeded
- **Fix:** Run `POST /api/seed`

### "Restaurant not found" Error
- **Cause:** Restaurant name mismatch
- **Fix:** Check restaurant names in seed data match cart

### "Failed to map items" Error
- **Cause:** Menu items not in database
- **Fix:** Re-run seed endpoint

### Order Not Showing in Recent Orders
- **Cause:** Order creation failed silently
- **Fix:** Check browser console and server logs for errors

## Database Queries Performance

Current implementation makes these queries per checkout:
1. Find menu items by names (1 query)
2. Create order with items (1 transaction)

Total: 2 database operations per checkout - this is optimal.

## Summary

✅ ObjectID validation fixed
✅ Proper MongoDB IDs used throughout
✅ Mapping system handles ID conversion
✅ Better error messages for debugging
✅ Checkout flow works end-to-end
✅ Orders save successfully to database
✅ Recent orders display correctly

**Remember:** Always seed the database before testing checkout!

