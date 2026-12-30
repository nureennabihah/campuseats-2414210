# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1 & Week 2 (PART B)

- Tool(s): ChatGPT

- What I asked for:
  how to edit commit message.

- What I kept, changed or rejected, and why:
  Change the commit message as i mistakenly looked up at a wrong file with wrong comments. Instead of Week2, I accidnetally put Week 2 comment.
- One thing the AI got wrong and how I fixed it:

## Week 2

1. Tool(s):ChatGPT

2. What I asked for:

- I asked ChatGPT to help me understand the instruction for changing MenuItemCard to receive an item as a prop instead of using a hard-coded item object.

- I asked for helping fixing mistakes in my App.jsx, including the component name capitalization and the handleAddToCart function name.

- I asked ChatGPT to check my Header.jsx to understand how the cart count was displayed.

- I asked for troubleshooting the Add to Cart button becuase clicking it did not seem to do anything.

3. What I kept, changed or rejected, and why:

- I kept the existing JSX code and canged the function parameter to MenuItemCard({item}). I also removed the hard-coded item object because the component should receive the menu item details from another component.

- I changed the Header and MenuList components to receive the necessary props for displaying the cart count and adding items.

- I followed the troubleshooting steps to identify why the page was white and why the Add to Cart button was not working.

4. One thing the AI got wrong and how I fixed it:
   The AI initially focused on displaying the cart count before confirming whether the Add to Cart button was actually working. I checked the code in App.jsx, MenuList.jsx, MenuItemCard.jsx, and Header.jsx to trace how the function and props were connected. I also followed the suggestion to use console.log() to check whether clicking the button called the function.

# Week 3

1. Tool(s): Claude

2. What I asked for:

- I ask Claude to help me complete the TODO parts in my CampusEats react project according to the lab worksheet, including fetching vendor data from a JSON file, managing the shopping cart, calculating the total price, and validating the checkout form.

- I also ask Claude to explain all the codes in details; how does it work, why it necessary.

3. What I kept, changed or rejected, and why:

- I kept the sugegsted code for fetching vendor data using useEffects
- add and removing cart items
- updating item quantities
- calculating the cart total using reduce()
- validating the checkout form.
- I kept these changes because they followed the worksheet requirements and helped me complete the missing patrts of my code.

4. One thing the AI got wrong and how I fixed it:

- The AI initially suggested code that accessed selectedVendor.name without checking whether the page loaded.
- I fixed it by adding a condition to display the menu only when selectedVendor exists.

# Week 4

1. Tool(s): Gemini

2. What I asked for:

- I ask help with updating App.jsx from the old Lab 3 structure to use React Router ( BrowserRouter, Routes, and Route ) and CartProvider.

- I also ask for help setting up search filtering using URL query parameters.

3. What I kept, changed or rejected, and why:

- I kept the main routing structure because it makes navigation between pages easier to manage. I also adjusted the import paths to match my project folders, such as ./context/CartProvider.jsx

4. One thing the AI got wrong and how I fixed it:

- The AI initially mixed the old Week 3 view state (if (view === 'cart)) with the new routing structure, wich caused errors. I fixed this by removing the old view-switching code and using React Router on handle navigation instead.

# Week 5

1. Tool(s): ChatGPT

2. What I asked for:

- Help completing the TODOs
- troubleshooting the white screen and Firebase errors.

3. What I kept, changed or rejected, and why:

- I kept the suggested code for the TODOs.
- I followed the troubleshooting steps to identify why the white screen happened.
- I checked the Firebase configuration and corrected it to solve the authentication error.

4. One thing the AI got wrong and how I fixed it:

- Initially, the AI thought the white screen was caused by routing or rendering issues, but it missed the actual error. I checked the browser Console and found "AuthProvider is not defined". After fixing it, I checked the Network response and found that the Firebase API key was invalid, which helped me identify the real cause of the authentication failure.

# Week 6

1. Tool(s): Claude

2. What I asked for:

- Help converting useVendors.js and VendorPage.jsx from fetch to onSnapshot.
- Help finishing TODO 1 to TODO 4: subscribeToMenu, the useVendor cleanup, the studentUid query, and the placeOrders call in CartPage.
- How to update CartProvider.jsx, CheckoutForm.jsx and OrdersPage.jsx` for orders stored in Firestore.
- Explanations of error messages from my screenshots (wrong import paths, menu is not defined, found is not defined, useAuth is not defined, OrderActions is not defined).

3. What I kept, changed or rejected, and why:

- Kept: the services-layer structure from the lab, and the unsubscribe` cleanup in useEffect, because it stops listeners when the page closes.
- Kept: my own search box (feature 0) in VendorPage.jsx, but changed it to filter the menu array coming from Firestore instead of vendor.menu.
- Changed: CartProvider.jsx. I removed the orders localStorage line and placeOrder, and added clearCart, because orders now live in Firestore.
- Changed: OrdersPage.jsx to use useMyOrders() with loading and error states.

4. One thing the AI got wrong and how I fixed it:

- The AI first told me to change CartPage.jsx and then, in a later reply, gave me a file that did not match what was in my project (I had useCart imported twice and used placeOrder instead of placeOrders). The AI only found this once I pasted my real file. I fixed it by replacing the whole file and checking each import.

# Week 7

1. Tool(s): ChatGPT

2. What I asked for:

- Helped me add Lab 7 features to my CampusEats project, including login, user roles, dashboard, order and menu management, routing, and security rules.

3. What I kept, changed or rejected, and why:

- I kept most of the suggested code because they helped me complete the lab. I made some changes to fit my project and checked that everything worked correctly.

4. One thing the AI got wrong and how I fixed it:

- The AI suggested using the Rules Playground in Firebase, but I couldn't find it. So, I had to look for another way to test my Firestore security rules.

# Week 8

1. Tool(s): ChatGPT

2. What I asked for:

I used ChatGPT to help me set up automated testing using Vitest and React Testing Library, write test cases for the checkout form, understand code coverage, and deploy my CampusEats application using Firebase Hosting.

3. What I kept, changed or rejected, and why:

I kept the suggested test cases for checkout validation and successful form submission because they helped check whether the form worked correctly. I also followed the suggested Firebase Hosting configuration using the dist folder and single-page application rewrite. I changed some test expectations to match the actual validation messages in my code.

4. One thing the AI got wrong and how I fixed it:

Initially, the AI guided me to deploy before Firebase Hosting was properly initialised. The deployment failed because firebase.json was missing. I fixed this by running firebase init hosting, selecting my existing Firebase project and configuring the correct dist folder. After that, the deployment completed successfully.

# Week 9

1. Tool(s): ChatGPT

2. What I asked for:

- Help setting up the Progressive Web App (PWA), including the web app manifest, application icons, and responsive layout.

- Help creating and registering a custom Service Worker to cache the application shell and support offline access.

- Help implementing the Install App button using the beforeinstallprompt event.

- Help completing my individual feature (Search Menu by Name), including automatically focusing the search box through the PWA shortcut.

- Help troubleshooting Service Worker errors, testing offline functionality, and deploying the updated application using Firebase Hosting.

3. What I kept, changed or rejected, and why:

- I kept the suggested manifest configuration, PWA icons, and Service Worker implementation because they followed the lab requirements.

- I kept the custom install prompt implementation so users can install CampusEats through the application interface.

- I kept the callback ref implementation in VendorPage.jsx to automatically focus the search box when opening the Search Menu shortcut.

- I added the Search Menu shortcut to the web app manifest and deployed the updated application using Firebase Hosting.

4. One thing the AI got wrong and how I fixed it:

The AI initially suggested React focus changes without identifying the Service Worker as the cause. The feature worked correctly on the development server, so I bypassed and unregistered the Service Worker in the browser before retesting the deployed application. This helped me identify the Service Worker as the source of the issue, rather than the search input code.

# Week 10

1. Tool(s): ChatGPT

2. What I asked for:

Help with implementing Workbox using vite-plugin-pwa, configuring offline support, adding an update prompt and creating a no-results illustration for the menu search.

3. What I kept, changed or rejected, and why:

I kept the suggested Workbox configuration and update prompt after reviewing and testing them. I also used the suggested SVG illustration and adapted the search results display to show it when no menu items match.

4. One thing the AI got wrong and how I fixed it:

The AI initially suggested troubleshooting the SVG display through Cache Storage, but the Cache Storage panel appeared empty even though the service worker was activated and the SVG was included in the generated precache. I verified the production build and tested the offline page instead.

# Week 11

1. Tool(s): ChatGPT

2. What I asked for:

- Implement Firestore offline persistence.
- Create an online status hook and offline banner.
- Disable login and registration when offline.
- Support offline order placement and pending order status.
- Allow vendors to add menu items offline.
- Write automated tests for the OfflineBanner component.
- Update Search Menu by Name to display an offline search message.

3. What I kept, changed or rejected, and why:

- Kept Firestore offline persistence to store data and queue pending writes locally.
- Kept the useOnlineStatus hook and OfflineBanner to notify users when offline.
- Updated CartPage.jsx and OrdersPage.jsx to support offline orders and display pending status.
- Implemented offline menu item addition with automatic syncing when online.
- Added OfflineBanner tests and confirmed all 8 tests passed.
- Updated VendorPage.jsx to show a message when searching the saved menu offline.

4. One thing the AI got wrong and how I fixed it:

The AI initially suggested changes to MenuManager.jsx without checking the existing addMenuItem() implementation. After I shared vendors.js, we kept the existing Firestore function unchanged and made the necessary updates in MenuManager.jsx.
