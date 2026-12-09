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

# Week 7

1. Copy one rule from your firestore.rules (the order or the
   menu rule) and explain it line by line: who is allowed, and which
   condition stops everyone else.

- I chose the menu rule:

match /menu/{itemId} {
allow read: if true;

allow write: if isAdmin()
|| (signedIn()
&& vendorOwner(vendorId) == request.auth.uid);
}

- match /menu/{itemId} identifies each menu item under a vendor.

- allow read: if true allows anyone to view the menu items.

- allow write controls who can create, update or delete menu items.

- isAdmin() allows an admin to manage menu items.

- signedIn() checks whether the user is logged in.

- vendorOwner(vendorId) == request.auth.uid checks whether the logged-in user owns that vendor.

- If the user is not an admin or the vendor owner, the write request is denied.

2. For users, vendors, menu and orders: who can read and who
   can write each one, according to your rules?

- users:
  1.  Who can read
  - The user themselves and admins
  2.  Who can write each one
  - Users can create their own student profile and update their profile without changing their role. Admins can create, update and delete user documents.

- vendors:
  1.  Who can read
  - Everyone can read approved vendors, admins and the vendor owner
  2.  Who can write each one
  - Admins can create, update and delete. A signed-in user can create their own unapproved vendor profile. Vendor owners can update their own vendor details without changing ownership or approval status.

- menu:
  1.  Who can read
  - everyone
  2.  Who can write each one
  - Admins and the owner of the vendor can create, update and delete menu items.

- orders:
  1.  Who can read
  - The student who placed the order, the vendor owner and admins
  2.  Who can write each one
  - Students can create their own orders, update the pickup time of their own orders while the status is Received, and delete their own orders while the status is Received. Vendor owners can update only the order status.

3. Why is hiding the vendor buttons in React not enough to stop a
   student changing a menu price? What actually stops it?

Hiding vendor buttons in React only hides them from the user. A student can still try to change the menu price through browser developer tools or directly from Firebase. Firestore Security Rules prevent this by checking who is allowed to make changes. In my project, only admins and the vendor owner can change menu items. If a student tries to change a menu price, Firestore will reject the request.

# Week 8

1. List your tests (at least 3). For each: what it checks, and what
   bug it would catch.

I created six automated tests using Vitest and React Testing Library. Four tests check the checkout validation function, including valid details, a name shorter than three characters, a missing mahallah, and a pickup time outside the allowed hours. These tests help catch incorrect validation logic before an order is submitted. Another test checks whether the form displays error messages when submitted empty. The final test checks whether the form successfully submits valid details and passes them to the order function. All six tests passed, and the code coverage report showed 100% coverage.

2. Your deployment: the steps you ran, your live URL, and one
   problem you hit (e.g. 404 on refresh) with its fix.

I deployed my CampusEats application using Firebase Hosting. First, I ran npm run build to generate the production files in the dist folder. I configured Firebase Hosting to use dist as the public directory and added a rewrite rule in firebase.json to direct requests to index.html. Initially, refreshing a page such as /vendor/kafe-ali caused a 404 error because Firebase Hosting could not recognise the React Router route. I fixed this by adding the SPA rewrite rule and deployed again using firebase deploy only hosting. My live Hosting URL is: (https://campuseats-2414210.web.app)

3. One decision from Weeks 5–8 you would make differently now,
   and why.

One decision I would make differently is planning the role-based access control earlier in the development process. I initially focused more on building the main pages and features before completing the student, vendor and admin permissions. This meant I had to make additional changes to the authentication flow, Firestore security rules and protected routes later. If I could do it again, I would plan the user roles and permissions before developing the related features. This would make the development process more organised and reduce the need for major changes later.
