# CampusStore — Assignment 2

Home now lets students preview a search and tap one of four campus categories. The forest-green and cream foundation is recorded at `assignment-1`.

## How the interactive Home works

- Home stores the typed text in `searchQuery`. Clear appears whenever the field contains characters. The preview uses the trimmed text, so spaces alone produce no preview. All four categories stay visible.
- `src/data/categories.ts` exports a typed local array. Each category has a stable string ID, a name and a photo URL. The photos need an internet connection.
- `src/components/CategoryCard.tsx` displays a photo and name inside an accessible button. Its typed callback passes the selected category to Home, which opens a native alert on mobile or a browser alert on web.
- Home maps each ID to one card. Flexbox wraps the cards into two columns.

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
- `TextInput` displays a placeholder and accepts text; its value comes from React state and onChangeText updates that state.
- `StyleSheet.create` organizes styles. Flexbox uses `flexDirection: 'row'` for horizontal rows and the default column direction for vertical layout.

## Assignment 1 verification

TypeScript compilation (`tsc --noEmit`), the Expo web export, and the Git whitespace check passed. The export ran in a temporary directory outside the repository. The owner previously verified the header and hydration fixes in Chrome. A phone or emulator interaction test is still pending.

For the mobile demo, open Home, show the campus name and location, type in the search field, scroll to Shop by Category, then switch to Explore and back. Capture Home with the keyboard closed so the header, search, section introduction and bottom tabs are visible.

## Assignment 2 verification

TypeScript compilation, Expo web export and Git whitespace checks passed. A terminal check with mocked state and native alerts verified empty input, spaces alone, a padded search term, clearing the field, four unique IDs and all four category callbacks.

For the demo, enter spaces, then enter "  notes  ". Check that the preview reads "Searching for: notes", all four cards remain visible, and Clear resets the field. On a narrow screen, scroll the two-column grid, check each photo and tap each card to see its name in the alert. Check Home and Explore with the keyboard closed. These visual and device interaction checks are pending.
