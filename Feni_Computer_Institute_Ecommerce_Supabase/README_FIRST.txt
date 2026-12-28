SHOPEASE E-COMMERCE ASSIGNMENT — START HERE
A beginner-friendly HTML, CSS, JavaScript store with Supabase orders database and admin dashboard.

WHAT YOU NEED
1. Visual Studio Code
2. Google Chrome (or another browser)
3. Internet connection (Supabase and Google Fonts are online)
4. A free Supabase account: https://supabase.com/

PROJECT FILES
index.html              Customer storefront, products, cart and checkout
admin.html              Admin login and orders dashboard
css/style.css           All page design and responsive styles
js/config.js            Supabase project URL and public anon key go here
js/app.js               Store/cart/checkout behavior
js/products.js          Product list, photo links and fallback artwork
js/admin-products.js    Product editor in the admin panel
js/admin.js             Admin login and database orders display
supabase_setup.sql      SQL to create the orders table and security rules

STEP 1 — CREATE A SUPABASE PROJECT
1. Go to https://supabase.com/ and sign up / sign in.
2. Click New project. Give it a name such as shopease-assignment.
3. Set a database password (save it privately), choose a region, and create project.
4. Wait for project setup to finish.

STEP 2 — CREATE THE ORDERS TABLE
1. Open your project in Supabase.
2. From the left menu choose SQL Editor.
3. Click New query.
4. Open this project's supabase_setup.sql file in VS Code.
5. Copy all its SQL and paste into the Supabase SQL Editor.
6. IMPORTANT: In the SQL, find admin@example.com and replace it with the email you will use for your admin account.
7. Click Run. It should create the orders table and its security policies.

STEP 3 — CREATE ADMIN LOGIN
1. Supabase dashboard > Authentication > Users.
2. Click Add user / Create new user (wording may differ).
3. Enter the same admin email you used in the SQL policy and create a password.
4. If asked, confirm/verify the user from Supabase. For a classroom demo, you may disable email confirmation in Authentication settings if your project allows it.
5. Keep this account private. Customers do not need to sign in to place an order.

STEP 4 — CONNECT YOUR WEBSITE TO SUPABASE
1. Supabase dashboard > Project Settings > API (or Data API / API Keys depending on dashboard version).
2. Copy your Project URL.
3. Copy the anon / publishable public key. This key is designed to be used in a browser when Row Level Security is enabled.
4. In VS Code open js/config.js.
5. Replace PASTE_YOUR_SUPABASE_PROJECT_URL_HERE with your Project URL.
6. Replace PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE with the anon/public key.
7. Do NOT use the service_role or secret key in this frontend project. Never share it.

STEP 5 — RUN IT IN VS CODE
1. Extract the ZIP to a folder, for example Desktop/feni-ecommerce-supabase.
2. Open VS Code > File > Open Folder > choose that extracted folder.
3. Install the VS Code extension called Live Server (by Ritwick Dey) if not already installed.
4. Right-click index.html and choose Open with Live Server.
5. Your store opens in a browser. Keep the VS Code folder open while editing.
6. To open admin, use the Admin link at the top or visit admin.html on the same Live Server address.

STEP 6 — TEST THE FULL ORDER FLOW
1. Open the store page.
2. Add a product to cart, change quantity if needed.
3. Click Cart > Checkout.
4. Fill name, phone and delivery address; click Confirm order.
5. Open admin.html and sign in using the Supabase Authentication admin email/password.
6. Your order should appear in Recent orders. Refresh if needed.
7. Also check Supabase > Table Editor > orders to see saved database rows.

CUSTOMIZE PRODUCTS
Open admin.html, sign in, and click the Products tab to add, edit or delete products.
You can paste a photo link, upload your own photo, or use a drawn bag.
The default photos are online links from https://unsplash.com, so the store needs internet.
Product changes are saved in THIS browser only (not in Supabase). Use the same browser and
the same address (for example the same Live Server link) to see them in the store.
To keep the changes on another computer or in your submission ZIP:
  1. In the Products tab click "Download products.js" (needs Live Server).
  2. Replace js/products.js with the downloaded file.

IMPORTANT SECURITY / PROJECT NOTES
- Supabase URL and anon/public key are okay in browser code ONLY because Row Level Security policies protect the table.
- Never add a service_role key or database password to config.js.
- The included policy lets visitors INSERT orders and only the admin email SELECT/view them.
- The website currently does not verify product prices on a server. It is a classroom demo, not a production shop. A real business should validate prices, totals, inventory and payment on a trusted server/Edge Function.
- Admin email must exactly match the email in supabase_setup.sql.
- If the dashboard says permission denied, check that the admin is signed in, the email matches SQL, and the policies were run.
- Orders are not editable in this starter version; it only displays orders in the admin panel.
- Do not publish real customer personal information for a class demo.

TROUBLESHOOTING
“Please add your Supabase URL…” -> edit js/config.js and save.
“Order could not be saved” -> check Supabase URL/key, SQL table and insert policy; browser DevTools Console can show error.
Admin login fails -> create the user under Supabase Authentication > Users; verify email/password.
Admin can sign in but cannot see orders -> replace admin@example.com in SQL with exact admin email, run the policy SQL again, then sign out and sign in again.
Page changes not visible -> save file and refresh browser (Ctrl+R).
Live Server not installed -> install the Live Server VS Code extension.

PRESENTATION TIP
For your teacher, explain:
HTML creates the pages/forms, CSS styles the responsive UI, JavaScript handles product/cart/checkout behavior, Supabase stores orders, and Supabase Auth + Row Level Security protects the admin orders view.
