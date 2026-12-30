# CampusCart: business assumptions

These are working assumptions for a learning project. No real shop owner has confirmed them.

## Scope

- One campus stationery shop. Prices in whole Sri Lankan rupees (LKR). Interface in English.
- Students order online and pick up and pay in cash at the shop.
- Not in the first release: delivery, online payment, several shops, reviews, wishlists, coupons, email or SMS messages, mobile app.

## Rules

1. Anyone can browse products. Sign-in is needed only to place an order.
2. Students see stock as text, never as an exact number:

   | Stock | Shown as |
   |---|---|
   | 1 or more | In stock |
   | 0 | Out of stock |
   | `null` (not counted yet) | Availability unknown |

3. The page shows when the stock was last updated.
4. Only products with known stock of 1 or more can be ordered.
5. Quantity must be a positive whole number and not more than the available stock.
6. Placing an order reserves the stock at once.
7. If two students want the last item, only the first successful order gets it. The other sees `Out of stock` and no order is created.
8. An order keeps the product name and price from the moment it was placed.
9. A student can cancel until the order is collected. Stock goes back at once.
10. An uncollected order expires at closing time the next day, and the stock goes back. Closing time is a setting: 17:00, Asia/Colombo.
11. Clicking the order button twice does not create two orders.
12. A student can see only their own orders. Any other order number shows `Order not found`.
13. Counter sales are not automatic. The admin updates stock by hand. This is a known limitation.

## Order status

```text
Placed --> Ready for pickup --> Collected
   |              |
   +--------------+--> Cancelled or Expired (stock returns once)
```

Every other change is rejected. A cancelled, expired or collected order never changes again.
