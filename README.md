# CampusStore

CampusStore is a small mobile app for browsing campus essentials like stationery, snacks, study gear, bottles and hostel room stuff. It is only a browsing app, there is no checkout or payment.

Built with Expo, React Native and TypeScript.

## How to run

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go on your phone, or press `a` for Android emulator / `w` for web.

## Design

- Colours: teal `#0B5F5C`, orange `#F47C20` and a light orange background `#FFF1E4`
- Fonts: Bricolage Grotesque for headings and Figtree for normal text (loaded with `useFonts` from `@expo-google-fonts`)
- Logo: an orange tile with a graduation cap

## Assignment 1 - Static Home

What I made in this milestone:

- Home screen with a teal header showing the app name, logo, tagline and campus location
- The name and logo sit in one row using `flexDirection: 'row'`
- Search box (TextInput) with a placeholder inside the header. It does nothing yet
- An orange strip under the header
- ScrollView with the "Shop by Category" title and a short intro line
- All styles are written with `StyleSheet.create`
- SafeAreaView is used so nothing goes under the notch / status bar
- Explore tab with some basic info about the store

### Screenshots

| Home | Explore |
| --- | --- |
| <img src="screenshots/a1-home.png" width="250" /> | <img src="screenshots/a1-explore.png" width="250" /> |

## Assignment 2 - Interactive Home + Categories

What changed:

- Search is now controlled. `searchQuery` is stored with `useState` and passed to the TextInput as `value` and `onChangeText`
- A "Clear" button shows only when something is typed
- When the trimmed text is not empty, it shows "Searching for: ..." (no filtering yet)
- Added `src/data/categories.ts` with a `Category` type and 6 campus categories
- Added a reusable `CategoryCard` component. It takes `category` and an `onPress` callback as props. The photo fills the tile and the name sits on a dark band
- Home uses `categories.map()` with `category.id` as key to make a 2 column grid (flexWrap)
- Tapping a tile shows an Alert with that category's name

### Screenshots

| Category grid | Search preview |
| --- | --- |
| <img src="screenshots/a2-home-grid.png" width="250" /> | <img src="screenshots/a2-search-preview.png" width="250" /> |

## Assignment 3 - Category Navigation

What changed:

- Root `src/app/_layout.tsx` is now a Stack. Home and Explore moved into `src/app/(tabs)/` and `(tabs)/_layout.tsx` uses the native tabs
- Added one dynamic screen `src/app/category/[id].tsx` for all categories
- Category tap now does `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of the alert
- Category screen reads the id with `useLocalSearchParams<{ id: string }>()` and finds the category with `categories.find()`
- Header title is `category?.name ?? 'Category'`
- Shows the category name, ID, photo and a "Products coming next" box
- A wrong id like `/category/999` shows "Category not found" with a Back to Home button, no crash

### Screenshots

| Category screen | Invalid ID (999) |
| --- | --- |
| <img src="screenshots/a3-category-screen.png" width="250" /> | <img src="screenshots/a3-not-found.png" width="250" /> |

## Assignment 4 - Products and Reusable Cards

What changed:

- Added `src/data/products.ts` with a `Product` type and 18 campus products. Every category has at least 2 products
- `product.categoryId` matches a `category.id`, that is how a product knows its category
- Price is a number in the data (like `85`), the ₹ sign is only added in the UI
- Added a reusable `ProductCard` component. It takes `product` and `onAdd(product)` as props and shows the photo, price sticker, name (max 2 lines), pack size and an ADD button
- Category screen uses `products.filter(product => product.categoryId === id)` and shows the cards in a 2 column grid with ScrollView + map
- ADD only shows an alert with that product's name saying the cart is coming soon. There is no cart state
- Wrong category id still shows "Category not found"

### Screenshots

| Stationery | Bottles & Mugs |
| --- | --- |
| <img src="screenshots/a4-stationery-products.png" width="250" /> | <img src="screenshots/a4-bottles-products.png" width="250" /> |

## Folder structure (so far)

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    CategoryNotFound.tsx
    HomeHeader.tsx
    ProductCard.tsx
    SearchBar.tsx
  constants/
    colors.ts
    fonts.ts
  data/
    categories.ts
    products.ts
```
