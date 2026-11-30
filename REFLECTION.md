# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   I learned that plain DOM code requires us to change the UI step by step, while React describe what we want the UI to look like.

2. Why must a component name start with a capital letter?
   So that React can recognize them as components.

3. What does a fragment <>...</> do, and why not just use a <div>?
   Fragment is used to group elements together without adding an extra <div>.

4. Name one benefit of splitting the UI into small components.
   it makes the code easier to understand and maintain because each component handles a specific part of the UI.

# Week 6

1. Explain, step by step, what happens from the moment you click
   Place order until the new order appears on your Orders page.
   Name the functions in your own code that run, and say why you
   never call setOrders yourself.

- When I click Place Order, handleSubmit in CheckoutForm validates the form using validate(values).
- If there are no errors, it triggers handlePlaceOrderin CartPage.jsx.
- handlePlaceOrder calls placeOrders (user, cart, details) in order.js.
- Each order is saved with:
  - status: 'Received'
  - createdAt: serverTimestamp()
- batch.commit() saves all orders together. If one fails, none are saved.
- After saving successfully, handlePlaceOrder clears the cart using clearCart() and navigates to the Orders page using navigate('/orders').
- On the Orders page, useMyOrders listens for order updates using onSnapshot.
- It retrieves orders where studentUid matches yhe current student,
- When new orders are saves, Firestone automatically updates the listener, and setOrders (data) updates the page.
- I dont need to manually update teh orders because the listener already updates them automatically.

2. Why is orders a top-level collection, and why does each order
   copy vendorName and each item’s name and price instead of
   storing only IDs?

- The orders collection is stored at the top level because orders belong to both students and vendors.
- This allows the system to retrieve all orders belonging to one student using a single query:
  - where('studentUid', '==', uid)
- If orders were stored inside each vendor's collection, I would need to query each vendor separately.
- I copy the vendor name, item names and prices into the order document because Firestore does not support joins.
- Storing the information directly in the order makes it easier to display order details without extra database reads.
- It also keeps the order history accurate if a vendor changes an item name or price, or deletes the item later.
- The copied data represents the details of the order at the time it was placed.

3. Your personal feature: which Firestore path and fields hold its
   data, and which line of your code reads it? Paste that line

- Personal feature - digit 0: Search menu by name
- Menu items are stored in vendors/{vendorId}/menu/{itemId}.
- Each menu item has a lowercase keywords array containing words related to its name.
  - Example: ["nasi", "ayam", "penyet"]
- The system searches for menu items by checking whether the keywords array contains the search word.
- It uses the following query:
  - where('keywords', 'array-contains', word)
- This allows users to search for menu items by name using matching keywords.
