# CampusStore — Assignment 1

CampusStore is a static home screen for college students. It introduces the store, shows the Electronic City campus location, provides an uncontrolled search field, and introduces the category section. The design uses forest green, warm cream and charcoal.

This milestone uses only the Assignment 1 foundation: React Native `View`, `Text`, `SafeAreaView`, `ScrollView`, `TextInput`, `StyleSheet` and Flexbox. The search field is intentionally not connected to state. The category section is an introduction only; it has no cards or product data.

## Run the app

1. Install Node.js and open this project folder in a terminal.
2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Start Expo:

   ```bash
   npx expo start
   ```

4. Open the app using a connected Expo Go device or an emulator. To preview it in a browser, press `w` in the Expo terminal, or run `npx expo start --web`.

The Home and Explore tabs remain available. Explore is a simple CampusStore placeholder screen.

## Check the code

Run the TypeScript check:

```bash
npx tsc --noEmit
```

Run the configured Expo lint command:

```bash
npm run lint
```

## Main files

- `src/app/index.tsx` — CampusStore Home screen and its styles.
- `src/app/explore.tsx` — simple Explore screen, keeping the existing tab route.
- `src/app/_layout.tsx` — existing Expo Router tab layout, without the Expo starter splash overlay.
- `src/components/app-tabs.tsx` and `src/components/app-tabs.web.tsx` — Home and Explore tab navigation.
- `app.json` — app display name and warm cream native splash background.

## Concepts to explain

- React Native text belongs inside `Text` components.
- `SafeAreaView` keeps screen content clear of device system areas.
- `ScrollView` allows the home content to scroll on a short screen.
- `TextInput` displays a placeholder and accepts text; it is uncontrolled in this assignment.
- `StyleSheet.create` organizes styles. Flexbox uses `flexDirection: 'row'` for horizontal rows and the default column direction for vertical layout.
## Assignment 1 verification

TypeScript compilation (`tsc --noEmit`), the Expo web export, and the Git whitespace check passed. The export ran in a temporary directory outside the repository. The owner previously verified the header and hydration fixes in Chrome. A phone or emulator interaction test is still pending.

For the mobile demo, open Home, show the campus name and location, type in the search field, scroll to Shop by Category, then switch to Explore and back. Capture Home with the keyboard closed so the header, search, section introduction and bottom tabs are visible.
