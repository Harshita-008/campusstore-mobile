# CampusStore

CampusStore is a small mobile app where students can browse things sold at the campus store, like stationery, snacks, study gear, bottles and hostel room stuff. I built it with **Expo, React Native, TypeScript and Expo Router**.

It is only for browsing. There is no cart, checkout or login, and the ADD button only shows a "coming soon" alert. The categories and products come from my own **Supabase** (PostgreSQL) project, which the app reads over the Data API with a publishable key. The app can only read, it cannot change anything.

## How to run

```bash
npm install
cp .env.example .env     # then fill in the two values from Supabase
npx expo start
```

`.env` needs these two names, and `.env` itself is never committed:

```text
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

For the database, run `database/schema.sql`, `database/seed.sql` and `database/permissions.sql`
in the Supabase SQL Editor, in that order.

Scan the QR code with Expo Go (iPhone camera or Android), or press `a` for Android emulator / `w` for web.

Note: alerts (category tap in A2 and the ADD button) use React Native `Alert`, so they show on the phone, not on web.

## App screens

| <img src="screenshots/a2-search-preview.png" width="210" /> | <img src="screenshots/a5-flatlist-grid.png" width="210" /> | <img src="screenshots/a5-not-found.png" width="210" /> |
| :---: | :---: | :---: |
| Home with the search preview | Products of one category | Opening a wrong category id |

More screenshots are in the assignment sections below.

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
 - (tabs) with native tabs
     - Home (/)            search box + category grid
         tap a category -> router.push('/category/[id]')
     - Explore (/explore)  store info
 - category/[id]          /category/1, /category/2 ...
     category found, has products  -> 2 column FlatList of ProductCards
     category found, 0 products    -> ListEmptyComponent ("No products yet")
     category not found (like 999) -> separate "Category not found" screen
```

The back arrow (or swipe back) on the category screen takes you back to Home, and the search text is still there.

## Folder structure

```text
src/
  app/
    _layout.tsx            root Stack + loads the fonts
    (tabs)/
      _layout.tsx          native tabs
      index.tsx            Home
      explore.tsx          Explore
    category/
      [id].tsx             one screen for every category
  components/
    app-tabs.tsx           tab bar for Android / iOS
    app-tabs.web.tsx       tab bar for web
    CategoryCard.tsx       category photo tile
    CategoryNotFound.tsx   wrong id screen
    EmptyCategory.tsx      shown when a category has 0 products
    HomeHeader.tsx         name, logo, tagline, location
    ProductCard.tsx        product photo, price, ADD
    SearchBar.tsx          search input + Clear
  constants/
    colors.ts              all colours
    fonts.ts               font names
  types/
    category.ts            Category type
    product.ts             Product type
utils/
  supabase.ts              the Supabase client
database/
  schema.sql               tables and constraints
  seed.sql                 6 categories and 21 products
  queries.sql              the SQL exercises
  permissions.sql          grants and RLS policies
  constraint_tests.sql     the A6 failing tests
  evidence/                query and API output
postman/
  CampusStore.postman_collection.json
  CampusStore.postman_environment.example.json
.env.example               the two variable names, empty
```

## TypeScript models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // same name as the database column
  quantity: string;    // pack size like "750 ml", not cart count
  price: number;       // ₹ is added in the UI
};
```

Props of the two reusable cards:

```ts
type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};
```

## Products in the catalogue

Everything below is read from Supabase, not from the app. The ids are the real database ids,
which are not 1 to 6 because some ids were used up by the A6 constraint tests.

| Category | id | Products |
| --- | --- | --- |
| Stationery | 1 | 5 |
| Study Gear | 4 | 3 |
| Snacks | 5 | 3 |
| Bottles & Mugs | 6 | 4 |
| Room Essentials | 7 | 3 |
| Tech Add-ons | 8 | 3 |

6 categories and 21 products. Adding a product in Supabase makes it show up in the app the
next time that category is opened, with no code change.

## Look of the app

- Main colours are teal `#0B5F5C` and orange `#F47C20`, on a light orange background `#FFF1E4`
- Teal is used for the headers, the ADD button border and the Back to Home button
- Orange is used for the strip under the Home header, the price sticker, the Clear button and the active tab line
- Headings use the Bricolage Grotesque font and the rest uses Figtree. Both come from `@expo-google-fonts` and are loaded once with `useFonts` in the root layout
- The logo is an orange tile with a white graduation cap

## Test scenarios

| # | What I did | What should happen |
| --- | --- | --- |
| 1 | Open the app | Home opens with header, search and 6 categories, no crash |
| 2 | Type `  pens` in search | Clear button shows and the preview says **Searching for: pens** (spaces trimmed) |
| 3 | Type only spaces | Clear button shows but no preview |
| 4 | Press Clear | Search box is empty, preview and Clear button go away |
| 5 | Tap **Stationery** | Opens `/category/1` with title "Stationery" and 5 products in 2 columns |
| 6 | Tap every other category | Each one fetches and shows only its own products, count matches the cards |
| 7 | Tap **ADD** on Black Gel Pen | Alert "Cart coming soon" - "Black Gel Pen can be added once the cart is ready." |
| 8 | Go back from a category | Back on Home, search text still there, tabs still visible |
| 9 | Switch Home / Explore tabs | Both tabs work |
| 10 | Open `/category/999` | "Category not found" screen with a Back to Home button, no crash |
| 11 | Empty category | I hid all 3 Tech Add-ons products with `is_available`, it showed "No products yet" and a count of 0, then I put them back |
| 12 | Small phone (320 px wide) | Title stays on one line, grid stays 2 columns, page scrolls |

## Assignment progress

### Assignment 1 - Static Home

In this part I only made the look of the Home screen. Nothing is clickable yet.

- The Home screen is inside `SafeAreaView` so the content does not go under the notch or status bar
- The teal header has the app name, the logo, the tagline "Ready for your next class" and the campus location with store timings
- The app name and logo sit side by side using `flexDirection: 'row'` and `justifyContent: 'space-between'`
- The search box is a `TextInput` with the placeholder "Search pens, notebooks, snacks...". It is not connected to any state yet
- Below the header there is a `ScrollView` with the "Shop by Category" title and a short line under it
- I kept all styles in `StyleSheet.create` at the bottom of each file, and every piece of text is inside a `<Text>`
- I split the header and the search box into their own components (`HomeHeader`, `SearchBar`) and kept the colours in `colors.ts` so they are easy to change later
- The Explore tab shows store timings, where the store is and what you can find there

| Home | Explore |
| --- | --- |
| <img src="screenshots/a1-home.png" width="230" /> | <img src="screenshots/a1-explore.png" width="230" /> |

### Assignment 2 - Interactive Home + Categories

Here I made the search box work and showed the categories from data instead of writing them by hand.

- Search is now controlled. I made `const [searchQuery, setSearchQuery] = useState('')` and passed it to the TextInput as `value` and `onChangeText`, so whatever is typed is saved in state
- The "Clear" button only shows when `searchQuery.length > 0`. Pressing it sets the state back to an empty string
- When `searchQuery.trim()` is not empty, a line "Searching for: ..." shows under the header. If you type only spaces, nothing shows. It does not filter anything yet, as the assignment asked
- `src/data/categories.ts` has the `Category` type (`id`, `name`, `image`) and an array of 6 categories
- `CategoryCard` is one reusable component. It gets `category` and an `onPress` function as props, shows the photo with the name on top, and calls `onPress(category)` when tapped
- On Home I used `categories.map()` to make one card for each category, with `category.id` as the key
- The cards are in a 2 column grid using `flexDirection: 'row'`, `flexWrap: 'wrap'` and `width: '48%'` for each card
- Since there is no category screen yet, tapping a card shows an Alert with that category's name

| Category grid | Search preview |
| --- | --- |
| <img src="screenshots/a2-home-grid.png" width="230" /> | <img src="screenshots/a2-search-preview.png" width="230" /> |

### Assignment 3 - Category Navigation

In this part tapping a category opens a real screen instead of the alert.

- The root `_layout.tsx` is now a Stack. I moved Home and Explore into the `(tabs)` folder, and `(tabs)/_layout.tsx` uses the native tabs. The brackets mean `(tabs)` does not show in the URL
- I made only one screen for all categories: `category/[id].tsx`. The `[id]` part changes for each category, like `/category/1` or `/category/4`
- On Home, `useRouter()` gives me the router, and on tap I call `router.push({ pathname: '/category/[id]', params: { id: category.id } })`
- The category screen gets the id with `useLocalSearchParams<{ id: string }>()` and finds the category using `categories.find((item) => item.id === id)`
- The header title is `category?.name ?? 'Category'`. If the category is not found, `?.` stops it from crashing and `??` shows "Category" instead
- A real category shows its name, ID, photo and a dashed "Products coming next" box
- If the id is wrong, like `/category/999`, `find` gives `undefined` and the screen shows "Category not found" with a Back to Home button
- The back arrow (or swipe back) goes back to Home, and the tabs still work

| Category screen | Wrong ID |
| --- | --- |
| <img src="screenshots/a3-category-screen.png" width="230" /> | <img src="screenshots/a3-not-found.png" width="230" /> |

### Assignment 4 - Products and Reusable Cards

Here every category screen shows its own products.

- `src/data/products.ts` has the `Product` type (`id`, `categoryId`, `name`, `price`, `quantity`, `image`) and 18 products. Every category has at least 2
- `categoryId` is how a product is linked to its category. It is the same as the `id` of that category, and I checked that every `categoryId` exists
- `price` is a number like `85`. The ₹ sign is only added when showing it, so the number can still be used for maths later
- `quantity` is the pack size like "750 ml" or "Pack of 5", not how many you are buying
- `ProductCard` is a reusable component with two props: `product` and `onAdd: (product: Product) => void`. It shows the photo, an orange ₹ price sticker on the photo, the name (max 2 lines with `numberOfLines={2}`), the pack size and an ADD button
- The category screen uses `products.filter((product) => product.categoryId === id)` to get only that category's products. `find` gives one item, `filter` gives all matching items
- The products are shown 2 per row with ScrollView + `map`, with `product.id` as the key
- ADD calls `onAdd(product)`, and the screen shows an Alert like "Black Gel Pen can be added once the cart is ready." There is no cart state, counter or storage
- A wrong category id still shows "Category not found"

| Stationery | Bottles & Mugs |
| --- | --- |
| <img src="screenshots/a4-stationery-products.png" width="230" /> | <img src="screenshots/a4-bottles-products.png" width="230" /> |

### Assignment 5 - FlatList Catalog

In the last part I changed the product list to a FlatList and handled the empty and wrong cases.

- I replaced ScrollView + map with `FlatList`, which only renders the items on screen, so it is better for long lists
- `data={categoryProducts}` is the list, `renderItem={({ item }) => ...}` draws one ProductCard, and `keyExtractor={(item) => item.id}` gives each item a unique key
- `numColumns={2}` makes the 2 column grid, and `columnWrapperStyle` spaces the 2 cards in each row. Each card is 47% wide, so if a category has an odd number of products the last card does not stretch
- `ListHeaderComponent` shows the category name and the product count (like "3 products on the shelf"), so it scrolls together with the list
- `ListEmptyComponent` shows a dashed "No products yet" box when the category is real but has 0 products. To test it, I added an empty category for a moment, took the screenshot and then removed it
- A wrong id shows a different screen: a big orange "999?", "Category not found" and a Back to Home button. So an empty category and a wrong id look different
- `SafeAreaView` with the bottom edge keeps the list away from the home bar on iPhone
- I checked that everything from A1 to A4 still works: back button, tabs, search preview, all categories and the ADD alert
- I also added this README with the navigation flow, folders, models, test scenarios and screenshots

| FlatList grid | Empty category | Wrong ID |
| --- | --- | --- |
| <img src="screenshots/a5-flatlist-grid.png" width="200" /> | <img src="screenshots/a5-empty-category.png" width="200" /> | <img src="screenshots/a5-not-found.png" width="200" /> |

### Assignment 6 - CampusStore database

From here the catalogue moves out of the app and into a real database, so the store can change
it without a new build. In A6 I only built the database. The app is untouched and still reads
`src/data/categories.ts` and `src/data/products.ts`.

- I made my own Supabase project `campusstore-harshita` in the ap-south-1 region. Supabase gives
  me a hosted PostgreSQL database and a Data API on top of it
- I used the Table Editor to see the tables, the SQL Editor to run SQL and the Data API settings
  to find the project URL and keys. The database password and secret key are not in this repo
- Data API is on but no client uses it yet, that is A8
- `database/schema.sql` makes the two tables. I ran it once in the SQL Editor

`public.category`

| Column | Type | Rule |
| --- | --- | --- |
| id | bigint | identity, primary key |
| name | text | NOT NULL, UNIQUE |
| image | text | NOT NULL |
| created_at | timestamptz | default now() |

`public.products`

| Column | Type | Rule |
| --- | --- | --- |
| id | bigint | identity, primary key |
| name | text | NOT NULL |
| category_id | bigint | NOT NULL, foreign key to category.id |
| quantity | text | NOT NULL, pack size like "750 ml" |
| price | numeric(10,2) | NOT NULL, CHECK (price >= 0) |
| image | text | NOT NULL |
| stock | integer | default 0, CHECK (stock >= 0) |
| is_available | boolean | default true |
| created_at | timestamptz | default now() |

Price is numeric so I can sort and filter by it later. Quantity stays text because "Pack of 5"
is a label, not a number.

RLS is on for both tables and I made no write policy, so nothing outside the dashboard can
change the catalogue.

**One to many**

```text
category (1) ------< products (many)
   id   <---------- category_id
```

One category has many products, and a product belongs to one category. `category_id` is
NOT NULL so a product can never be without a category. The foreign key is
`ON UPDATE CASCADE ON DELETE RESTRICT`:

- ON UPDATE CASCADE: if a category id changes, the products follow it
- ON DELETE RESTRICT: a category that still has products cannot be deleted. This is what stops
  orphan rows

**Tests** (script in `database/constraint_tests.sql`, output in
`database/evidence/a6-constraint-tests.md`)

| # | What I tried | What happened |
| --- | --- | --- |
| 1 | Insert a category with no id | id and created_at were made by the database |
| 2 | Product with price -10 | rejected, 23514 products_price_check |
| 3 | Product with category_id 999999 | rejected, 23503 foreign key |
| 4 | Category with no image | rejected, 23502 not null |
| 5 | Category name that already exists | rejected, 23505 unique |
| 6 | A correct product | inserted, stock 0 and is_available true by default |
| 7 | SELECT rowsecurity FROM pg_tables | true for both tables |

The failed inserts still used up ids, because the identity counter does not go back. So my
category ids are not 1 to 6. That is why the seed looks ids up by name.

| Tables in the Table Editor | A failing constraint test |
| --- | --- |
| <img src="screenshots/a6-table-editor-category.png" width="330" /> | <img src="screenshots/a6-constraint-error.png" width="330" /> |

### Assignment 7 - Seeding and SQL

The database now has the real campus catalogue. The app still uses its local arrays, that
changes in A9 and A10.

- `database/seed.sql` inserts 6 categories and 21 products. These are my categories from A4
  plus 3 new items: Highlighter Set of 4, Desk Organiser and USB-C Charging Cable
- The categories use `ON CONFLICT (name) DO NOTHING`, so running that block again does not
  duplicate them
- The products are inserted with a join on the category name, so Postgres fills in the real
  `category_id` and I never type an id
- In my project the category ids are 1, 4, 5, 6, 7, 8, not 1 to 6, because the failed A6 tests
  used up 2 and 3
- I tried both ways of adding data. One row went in by hand with Insert row in the Table
  Editor, to see what the form asks for. All 21 catalogue rows came from the batch insert in
  seed.sql, and I removed the hand made row after so the seed file stays the only source
- The products insert ends with `WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.name = v.name)`,
  so a row that is already there is skipped. I ran the whole seed file a second time and the
  counts stayed 6 and 21, nothing was duplicated
- Prices are numbers, pack sizes are text, and all 23 image links are https and answered
  HTTP 200. Three are temporary placehold.co placeholders for the new items

| Category | id | Products |
| --- | --- | --- |
| Stationery | 1 | 5 |
| Study Gear | 4 | 3 |
| Snacks | 5 | 3 |
| Bottles & Mugs | 6 | 4 |
| Room Essentials | 7 | 3 |
| Tech Add-ons | 8 | 3 |

Four categories have an odd number of products, which I need later to check the last card in
the 2 column grid.

The queries are in `database/queries.sql` and the results in
`database/evidence/a7-query-results.md`.

| Question | SQL |
| --- | --- |
| Show everything | `SELECT * FROM category` and `FROM products` |
| What is in Snacks | `WHERE category_id = (SELECT id FROM category WHERE name = 'Snacks')` |
| Find anything with "pen" | `WHERE name ILIKE '%pen%'` |
| What is under 100 | `WHERE price < 100 ORDER BY price ASC` |
| Which category is this in | `JOIN category ON products.category_id = category.id` |
| How many per category | `LEFT JOIN` with `COUNT(p.id)` and `GROUP BY` |
| Fix one photo | `UPDATE ... WHERE name = 'Black Gel Pen' RETURNING ...` |

What I learnt here:

- ILIKE ignores capitals, LIKE does not
- LEFT JOIN keeps a category with 0 products in the count, a normal JOIN drops it
- `price < 100` works because price is numeric
- RETURNING showed the one row that changed. I checked the other Stationery rows and they were
  the same. Without a WHERE the update would have hit all 21 rows

| Products per category | The 21 rows in the Table Editor |
| --- | --- |
| <img src="screenshots/a7-count-per-category.png" width="330" /> | <img src="screenshots/a7-products-table.png" width="330" /> |

The manual Insert row form in the Table Editor. The id box says it is generated, so I left it
empty and Postgres gave the row id 25:

<img src="screenshots/a7-manual-insert.png" width="640" />

| Saved by hand, 22 rows | Removed again, back to 21 |
| --- | --- |
| <img src="screenshots/a7-manual-insert-added.png" width="330" /> | <img src="screenshots/a7-manual-insert-removed.png" width="330" /> |

### Assignment 8 - Securing and testing the Data API

The catalogue should be readable by anyone but changeable by nobody from the app side. The app
still uses local arrays here, this assignment is only about the backend and Postman.

**The keys**

| Key | Where it goes |
| --- | --- |
| project url | the app and Postman |
| publishable key `sb_publishable_...` | the app and Postman |
| secret key `sb_secret_...` | nowhere near the app |
| database password | only my password manager |

A publishable key only says which project the request is for. It is not a login and it is not
the thing that keeps the data safe, the grants and the policies are. A secret key skips RLS, so
if I put it in the app anyone could pull it out of the bundle and edit the catalogue.

**What I set up** (`database/permissions.sql`)

- Data API on, public schema exposed, `category` and `products` visible to it
- `REVOKE ALL` on both tables from PUBLIC, anon and authenticated first, so nothing is left
  over from the defaults
- Then `GRANT USAGE ON SCHEMA public` and `GRANT SELECT` on the two tables to anon and
  authenticated. No insert, update or delete
- RLS stays on, with one SELECT policy per table. Categories use `USING (true)`. Products use
  `USING (is_available = true)`, so a product can be hidden from the app without deleting it
- No write policy anywhere

**Checks**

```text
role          | table            | read | insert | update | delete
anon          | public.category  | true | false  | false  | false
anon          | public.products  | true | false  | false  | false
authenticated | public.category  | true | false  | false  | false
authenticated | public.products  | true | false  | false  | false
```

**Postman** (`postman/CampusStore.postman_collection.json`)

The collection uses `{{SUPABASE_URL}}` and `{{SUPABASE_PUBLISHABLE_KEY}}` from an environment,
so no key is saved in the file. `postman/CampusStore.postman_environment.example.json` has the
same two variables with empty values. Auth is No Auth, the key goes in the `apikey` header.

| Request | Result |
| --- | --- |
| GET `/rest/v1/category?select=*` | 200, 6 categories |
| GET `/rest/v1/products?select=*` | 200, 21 products |
| GET `/rest/v1/products?category_id=eq.5` | 200, the 3 Snacks products |
| GET `/rest/v1/products?price=lt.100&order=price.asc` | 200, 7 products cheapest first |
| GET with no apikey header | 401, "No API key found in request" |
| PATCH `/rest/v1/products?id=eq.6` with `{"price":1}` | 401, 42501 permission denied |

After the failed PATCH I read the product again and the price was still 20.00, so nothing was
written. 42501 is a grant error, the request was stopped before RLS was even checked.

I also set `is_available = false` on one product. It disappeared from the public GET right away
(21 rows became 20) and came back when I set it to true again. The row never left the database,
the policy just stopped it being read.

**Three different things**

- exposure: can the Data API see the table at all
- grants: what the role is allowed to do, anon has SELECT only
- policies: which rows the role may read

A query that works in the SQL Editor proves nothing about the app, because the SQL Editor runs
as a privileged role. That is why all of this was tested with the publishable key over HTTPS.
Full output is in `database/evidence/a8-api-tests.md`.

On the Policies page both tables show an **API DISABLED** badge. That does not mean the Data
API is off. It is how Supabase marks a table whose Data API grants are not the default full set,
and the line under it says so: "This table has custom Data API permissions". That is exactly what
this assignment asked for, SELECT only. The Postman results below are the proof that reads still
work and writes do not.

| Privileges of anon and authenticated | The SELECT policies |
| --- | --- |
| <img src="screenshots/a8-privileges.png" width="330" /> | <img src="screenshots/a8-policies.png" width="330" /> |

| Postman GET products | Postman denied PATCH |
| --- | --- |
| <img src="screenshots/a8-postman-get-products.png" width="330" /> | <img src="screenshots/a8-postman-denied-patch.png" width="330" /> |

### Assignment 9 - Connecting Expo to Supabase

Home no longer uses a local array. It asks Supabase for the categories every time it opens, so
the store can rename a category or change its photo and the app shows it without a new build.

- Installed the SDK with `npx expo install @supabase/supabase-js`
- `utils/supabase.ts` makes the client from `process.env.EXPO_PUBLIC_SUPABASE_URL` and
  `process.env.EXPO_PUBLIC_SUPABASE_KEY`. Only the publishable key is used
- The `EXPO_PUBLIC_` prefix is what lets Expo put the value into the app. The values have to be
  written as `process.env.EXPO_PUBLIC_SUPABASE_URL` exactly, a variable or a destructure does
  not get replaced
- `.env` is in `.gitignore` and `.env.example` has the two names with empty values
- If the `.env` is missing, `isSupabaseReady` is false and the screen shows a message telling
  me to copy `.env.example`. It does not crash
- `Category` moved to `src/types/category.ts`. `src/data/categories.ts` still exists for the
  category screen, but its ids are now the real database ids
- Home uses `useState` and `useEffect` with an empty dependency array, so the fetch happens once
  per mount. The query is `.from('category').select('id, name, image').order('id')`, the columns
  are listed instead of `*`
- The database id is a number and the router needs a string, so each row is mapped with
  `String(row.id)`
- The effect has an `active` flag and the cleanup sets it to false. If the screen is closed
  while the request is still going, the answer is ignored instead of setting state on a screen
  that is gone
- Four states: loading spinner, request error, empty catalogue and the normal grid. They never
  show at the same time
- `CategoryCard`, the search preview, the Clear button, the tabs and the navigation are all
  unchanged

**Limitation at this milestone:** the category screen still reads products from
`src/data/products.ts`. To stop Home sending it an id it does not know, I changed the ids in
the local files to the real database ids (1, 4, 5, 6, 7, 8). Both local files are deleted
in A10.

**Tests**

| What I did | What happened |
| --- | --- |
| Opened Home | Spinner, then the 6 categories from the database |
| Renamed `Snacks` to `Snacks & Drinks` in the SQL Editor and reopened Home | New name showed, no code change. I set it back to `Snacks` after |
| Deleted `.env` and restarted | "Supabase is not set up" message, no crash |
| Put a wrong project url in `.env` | "Could not load the categories. TypeError: Failed to fetch" |
| Typed in the search box | Preview and Clear still work |
| Tapped a category | Opens the right category screen |

| Live categories | Search still works |
| --- | --- |
| <img src="screenshots/a9-live-categories.png" width="230" /> | <img src="screenshots/a9-search-still-works.png" width="230" /> |

| Missing .env | Failed request |
| --- | --- |
| <img src="screenshots/a9-missing-config.png" width="230" /> | <img src="screenshots/a9-request-error.png" width="230" /> |

Home after the rename in the database, with no change to the code:

<img src="screenshots/a9-category-renamed.png" width="230" />

### Assignment 10 - Live product catalogue

The migration is done. Both local data files are deleted and every category and product in the
app comes from Supabase.

- `Product` moved to `src/types/product.ts`. `categoryId` is now `category_id`, the same name as
  the column, and `price` is a number
- `src/data/categories.ts` and `src/data/products.ts` are deleted. Nothing imports them any more
- `src/app/category/[id].tsx` reads the id with `useLocalSearchParams` and asks the database
  for that category and its products
- The two queries do not need each other, so they run together in `Promise.all` instead of one
  after the other
- The category query uses `.eq('id', id).maybeSingle()`. `maybeSingle` gives `null` when there
  is no such row, where `single` would give an error. That null is what shows "Category not
  found"
- The products query uses `.eq('category_id', id)`, so the filtering happens in the database
  and only that category's rows come back. In A4 the whole array was downloaded and filtered
  with `.filter()` in the app
- The effect depends on `[id]`, so tapping a different category reloads. The old category and
  products are cleared first, so the previous category's products never flash on the new screen
- The same `active` flag stops a slow answer from overwriting a newer one
- Database ids are turned into strings and `price` into a number with `Number(row.price)`,
  because `numeric` arrives as a string over the API
- The screen tells apart loading, a request error, category not found and a real empty category
- The FlatList is still 2 columns with `keyExtractor` and the reusable `ProductCard`. The header
  shows the real product count
- For an odd number of products I add one `null` at the end of the list and render an empty
  `View` for it, so the last card keeps its 47% width. The count in the header uses
  `categoryProducts.length`, so the empty box is not counted. Nothing fake is added to the
  database
- ADD still only shows the product alert. No cart, no counter, no login, no storage

**Tests**

| What I did | What happened |
| --- | --- |
| Opened Stationery (5 products) | 5 cards, last one normal width, header says 5 |
| Opened Snacks (3 products) | Only the 3 Snacks products |
| Switched between categories and went back | Each one loaded its own products, back worked |
| Changed a product name and price in Supabase and reopened the category | Showed "Wooden Desk Organiser" at 329 without any code change |
| Hid all 3 Tech Add-ons products with `is_available` | "No products yet" and the count showed 0, then they came back |
| Opened `/category/999` | "Category not found" with Back to Home, no crash |
| Pressed ADD | "Cart coming soon" alert with that product's name |
| `npx tsc --noEmit` and `npx expo lint` | Both passed with no errors |

| Odd grid (5 products) | Snacks | Updated from the database |
| --- | --- | --- |
| <img src="screenshots/a10-stationery-products.png" width="200" /> | <img src="screenshots/a10-snacks-products.png" width="200" /> | <img src="screenshots/a10-room-after-update.png" width="200" /> |

| Empty category | Wrong id |
| --- | --- |
| <img src="screenshots/a10-empty-category.png" width="230" /> | <img src="screenshots/a10-not-found.png" width="230" /> |

**Architecture**

```text
Supabase (PostgreSQL)
  category  1 ------< products  (category_id)
        |
        | Data API over HTTPS, publishable key, SELECT only
        v
utils/supabase.ts  createClient from EXPO_PUBLIC_ variables
        |
        v
Home   src/app/(tabs)/index.tsx     select id, name, image from category
Category  src/app/category/[id].tsx  maybeSingle category + eq(category_id) products
        |
        v
CategoryCard and ProductCard
```

**Setup**

```bash
npm install
cp .env.example .env     # then fill in the two values from Supabase
npx expo start
```

`.env` needs:

```text
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

Run `database/schema.sql`, `database/seed.sql` and `database/permissions.sql` in the SQL Editor
in that order.

**Security**

- Only the project url and the publishable key are in the app. The database password and the
  secret key are not in this repo
- anon and authenticated have SELECT only on both tables, no insert, update or delete
- RLS is on with one SELECT policy per table and no write policy
- A PATCH with the publishable key is refused with 42501 permission denied and the row does not
  change
- ADD writes nothing to the database

**Known limitations**

- The product images are outside links. Three are temporary placehold.co placeholders. A link
  can break later without anything changing in the database, so a card can show a blank photo
  while the data is still correct
- The images need internet. On a slow or offline phone the cards show but the photos do not
- Alerts use React Native `Alert`, so ADD shows on a phone, not on web
- The search box still only shows a preview. Real searching is not part of this milestone
