1. DATABASE - Must Do First 🔧Full DB fix SQL (profiles, admin_users, user_id link, RLS, indexes)Create orders, order_items, wishlists, reviews tablesBrand applications -> brands auto-flow
2. ONE LOGIN FOR EVERYONE 🔐Build /login (Customer + Brand + Admin auto-detect)Protect /admin + /brand-dashboardHeader Login/Logout stateRemove footer secret linksLong-press logo = secret loginForgot password
3. CUSTOMER SIDE 🛒Cart persistence (localStorage -> Supabase when logged in)Checkout (guest + logged in)Paystack / Yoco paymentsOrders + success pageMy Account (/account)Wishlist, Search + filters, Related products
4. BRAND SIDE 👕Brand apply -> approve -> signup flowLink auth user to brandDashboard: add/edit products + image uploadView orders for their brand onlyEdit profile2-product rule enforcement
5. ADMIN SIDE 👮View applications, Approve/RejectView all brands/products/ordersDeactivate brand / hide productStats + WhatsApp notifications
6. SCALING 📈Add indexes, .limit(50), image compressionPhase 1-3 plan
7. DESIGN + UX 🎨Mobile test, empty states, skeletons, toasts, About/Contact/FAQ
8. BEFORE LAUNCH 🚀Test all 3 flows, delete fake data, add 5 real brands, deploy to Vercel