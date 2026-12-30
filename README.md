# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## lab 3

vendors 3-4 from 2415952.
vendor 5 id from 2416464.

# firebase-done

My live Hosting URL is: (https://campuseats-2414210.web.app)

## Offline behaviour

| Request                      | Handled by       | Strategy     | Why                                                                |
| ---------------------------- | ---------------- | ------------ | ------------------------------------------------------------------ |
| App shell (HTML, JS, CSS)    | Precache         | Precache     | Opens instantly, even offline.                                     |
| Page URLs (/, /vendor/:id)   | navigateFallback | index.html   | Allows users to open app pages offline using the cached app shell. |
| /\_\_/auth/ (Google sign-in) | Denylist         | Network only | Authentication requires an internet connection.                    |
| Menu photos (links)          | menu-images      | CacheFirst   | Loads previously viewed photos from cache and saves mobile data.   |
| Firestore and Auth           | Not the worker   | (Week 11)    | These services will use their own offline support in Week 11.      |

## Offline checklist

- [ ] Visit home and one vendor online, go offline, reload: menus show
- [ ] Place an order offline: the cart empties and "Waiting to send" shows
- [ ] Reconnect: the label disappears and the order is in the Firestore console
- [ ] Offline, Log in and Register are disabled with a message
- [ ] Vendor adds a menu item offline: it syncs when back online
