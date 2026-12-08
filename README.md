# CampusStore - Assignment 5

CampusStore lets students browse eight campus essentials across four categories. Each category opens a two-column catalogue with its own product count. See [Assignment 5](#assignment-5--browse-a-category) for the project structure, data models, verification results and submission instructions. Earlier milestone sections describe the code at their respective tags.

## How the interactive Home works

- Home stores the typed text in `searchQuery`. Clear appears whenever the field contains characters. The preview uses the trimmed text, so spaces alone produce no preview. All four categories stay visible.
- `src/data/categories.ts` exports a typed local array. Each category has a stable string ID, a name and a photo URL. The photos need an internet connection.
- `src/components/CategoryCard.tsx` displays a photo and name inside an accessible button. Its typed callback passes the selected category to Home, which pushes /category/[id] onto the root Stack with the selected ID.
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

- `src/app/(tabs)/index.tsx` — CampusStore Home screen and its styles.
- `src/app/(tabs)/explore.tsx` — simple Explore screen, keeping the existing tab route.
- `src/app/_layout.tsx` — root Stack; (tabs)/_layout.tsx supplies the Home and Explore navigator.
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

At the assignment-2 tag, enter spaces, then enter "  notes  ". Check that the preview reads "Searching for: notes", all four cards remain visible, and Clear resets the field. On a narrow screen, scroll the two-column grid, check each photo and tap each card to see its name in the alert. Check Home and Explore with the keyboard closed. These visual and device interaction checks are pending.

## Assignment 3 — Category navigation

Home and Explore live under the (tabs) route group. Tapping a category pushes a screen above those tabs. The single route in `src/app/category/[id].tsx` reads the string ID with typed useLocalSearchParams and finds the matching local category. The name becomes the stack title. A valid category shows "Products coming next." An unknown ID shows "Category not found". The stack starts at the tabs so a directly opened category also has a Home destination.

TypeScript compilation, web export and the Git whitespace check passed. Local HTTP checks verified both tab links on Home and Explore, the four named category pages, and the invalid ID 999. Each category page's server-rendered Back link returned Home. Five stack reducer tests checked that PUSH followed by GO_BACK restored the original tab route.

For the demo, type a padded search term, open each card and compare the title with its label. Use Back and confirm the Home query is retained, then try Clear and Explore. Open /category/999 directly and use its header Back button. Check mobile safe areas and reload Home and a detail page with the Chrome console open to check hydration. Browser interactions and native device layout still require manual verification.

## Assignment 4 — Products and reusable cards

The local catalogue in `src/data/products.ts` contains two products each for Reading Room, Lecture Notebooks, Canteen Coffee and Campus Backpacks. Each Product has a string ID, categoryId, name, quantity and image URL, plus a numeric rupee price. Quantity describes the pack size or serving.

The category route filters products by categoryId and maps each match to a ProductCard inside a ScrollView. Each card uses the product ID as its key. ProductCard receives a product and an onAdd callback. Tapping ADD passes that product to the screen, which shows its name in a cart-coming-soon alert. Book covers and product photos load from remote URLs.

The root Stack uses anchor set to (tabs), the supported setting in Expo Router 58.0.33 for returning to the tabs from a direct category link.

### Manual demo

1. Run npx expo start and open the app on a phone, or press w for web. Type a padded search term and open a category.
2. Scroll the two product cards. Check the photos, names, pack sizes and rupee prices. Tap each ADD and check the name in the dialog. Repeat for the other categories.
3. Use Back, confirm the search preview is retained, tap Clear and switch to Explore. Open /category/999 directly and use its Back control.
4. Check the cards at a narrow width and with larger text. On web, reload a category with the console open to check hydration.

### Verification results

TypeScript compilation, Expo web export and the Git whitespace check passed. A terminal component check verified eight unique product IDs, all category references, the exact filtered contents of each screen, and all eight ADD callbacks with mocked native and web alerts. Local HTTP tests verified four direct category routes, the invalid route, Explore, and all five rendered header Back links returning Home. Visual layout, remote images, actual dialogs, native gestures and browser hydration require the manual demo above.

## Assignment 5 — Browse a category

From Home, pressing a CategoryCard pushes /category/[id] above the Home and Explore tabs. The ID selects one category with find and all its products with filter. Back returns to the tab screen. Search on Home previews the trimmed text and Clear resets the input. Each ADD button reports the selected product in a placeholder alert.

### Catalogue models

~~~ts
type Category = { id: string; name: string; image: string };
type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
~~~

Product.categoryId matches Category.id. Price is a number in rupees, quantity describes the pack or serving, and image holds a remote URL.

### Project structure

~~~text
campusstore-mobile/
  app.json, package.json, package-lock.json, tsconfig.json
  AGENTS.md, LICENSE, README.md, .gitignore
  .vscode/                editor configuration
  assets/
    expo.icon/            native icon layers and configuration
    images/               app, splash and starter images
      tabIcons/           Home and Explore icon variants
  scripts/reset-project.js
  src/
    app/
      _layout.tsx         root Stack and tabs anchor
      (tabs)/             _layout.tsx, index.tsx (Home), explore.tsx
      category/[id].tsx   category lookup, filtered list and invalid ID screen
    components/
      CategoryCard.tsx, ProductCard.tsx
      app-tabs.tsx, app-tabs.web.tsx
      animated-icon.tsx, animated-icon.web.tsx, animated-icon.module.css
      external-link.tsx, hint-row.tsx, themed-text.tsx, themed-view.tsx, web-badge.tsx
      ui/collapsible.tsx
    constants/theme.ts
    data/categories.ts, data/products.ts
    hooks/use-color-scheme.ts, hooks/use-color-scheme.web.ts, hooks/use-theme.ts
    global.css
~~~

### How the list works

FlatList can render a window of items as the user scrolls. Its data prop receives categoryProducts. renderItem passes each item to ProductCard and keyExtractor returns its stable product ID. numColumns groups products in pairs and columnWrapperStyle spaces the cards in each row. Each card has a square image above the product details.

ListHeaderComponent displays the category name and the length of its filtered array. ListEmptyComponent explains a zero count for a known category. An unknown ID takes a separate branch and displays “Category not found”.

### Submission screenshots

**Home.** The campus header, search field, category grid and bottom tabs in the mobile web preview.

![CampusStore Home](docs/screenshots/home.png)

**Search.** The typed query appears in the preview beside a populated search field with Clear available. All four categories remain visible.

![Search preview and category grid](docs/screenshots/search.png)

**Reading Room.** The header counts two products. The Hobbit and Atomic Habits appear side by side with their prices and ADD buttons.

![Reading Room product grid](docs/screenshots/reading-room.png)

**Canteen Coffee.** Selecting this category displays the coffee beans and latte.

![Canteen Coffee product grid](docs/screenshots/coffee.png)

**Campus Backpacks.** Both bags have their own image, capacity, price and ADD button.

![Campus Backpacks product grid](docs/screenshots/backpacks.png)

**ADD alert.** Pressing ADD on The Hobbit opens a browser dialog that names the book and explains that cart functionality is coming soon.

![ADD dialog for The Hobbit](docs/screenshots/add-alert.png)

**Valid empty category.** For this capture, the product filter temporarily returned an empty list for the Reading Room preview. The category still existed, so its title, zero count and empty-list message appeared. The saved screen again filters by `product.categoryId === id` and Reading Room has both books.

![Reading Room with zero products during the temporary test](docs/screenshots/empty-category.png)

**Invalid category.** Opening /category/999 shows “Category not found” and directions to return Home.

![Unknown category ID](docs/screenshots/invalid-category.png)

For the demo recording, show search, Clear, a category, ADD, Back and Explore. Use the empty and invalid captures to explain the two outcomes. The screenshots document mobile web previews. Native Back gestures, device safe areas and alerts still need a phone or emulator check.

### Assignment 5 verification results

TypeScript compilation, Expo web export and Git whitespace checks passed. A terminal component test inspected the actual FlatList props and its rendered card callbacks with mocked platform APIs. Each of the four categories supplied exactly its two matching products, a matching header count and distinct product ID keys. All eight cards produced the correct product name through both native and web alert callbacks (16 checks).

For a controlled test, the process temporarily excluded Reading Room products from its in-memory catalogue. The real category screen supplied zero rows, the Reading Room title, a zero count and the empty-list message. Restoring the array returned two rows. ID 999 took the separate invalid screen branch. Git confirmed the saved data files match assignment-4. The Home component checks covered empty, spaces-only and padded inputs, Clear, all four cards and their route parameters.
Production HTTP checks passed for Home, Explore, all four category URLs and /category/999. Each valid category rendered two ADD controls. All five category header Back links returned Home. Both tab destinations were present on Home and Explore.
