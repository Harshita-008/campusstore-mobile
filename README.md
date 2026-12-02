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

## Folder structure (so far)

```text
src/
  app/
    _layout.tsx
    index.tsx
    explore.tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    HomeHeader.tsx
    SearchBar.tsx
  constants/
    colors.ts
    fonts.ts
  data/
    categories.ts
```
