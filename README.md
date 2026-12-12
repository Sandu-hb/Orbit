# Orbit

Orbit is a space and science discovery app built with React Native and Expo. Users sign in, scroll through the latest spaceflight news, open an article's details and save favourites that stay on the phone after the app restarts.

IN3210 Mobile Applications Development, Assignment 2.

| | |
|---|---|
| **Domain** (last digit 7) | Space & Science |
| **Twist** (second-last digit 2) | Infinite scroll |
| **News API** | [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) |
| **Auth API** | [DummyJSON](https://dummyjson.com/docs/auth) |

## Screenshots

Taken on an Android phone in Expo Go.

| Splash | Login | Register | Home |
|---|---|---|---|
| ![Splash screen](docs/screenshots/splash.jpg) | ![Login screen](docs/screenshots/login.jpg) | ![Register screen](docs/screenshots/register.jpg) | ![Home screen](docs/screenshots/home.jpg) |

| Details | Favourites | Profile |
|---|---|---|
| ![Details screen](docs/screenshots/details.jpg) | ![Favourites screen](docs/screenshots/favourites.jpg) | ![Profile screen](docs/screenshots/profile.jpg) |

## Features

- **Login and registration** with validation (react-hook-form + Zod) and clear error messages under each field.
- **Secure token storage:** the DummyJSON token is saved with `expo-secure-store` (Android Keystore / iOS Keychain) when "Remember me" is on, and the session is restored when the app starts. Logout deletes the token and clears the session.
- **Home:** a greeting with the user's name, a swipeable carousel of the newest articles, and the "Latest Discoveries" list with infinite scroll.
- **Details:** receives only the article id, loads the article itself, and has a favourite button and a "Read full article" link.
- **Favourites tab:** add or remove favourites from the list or the Details screen. They are saved with AsyncStorage and are still there after a restart.
- **Loading, error (with retry) and empty states** on every screen that loads data.
- **Profile:** the user's name and email, stats from their favourites, and logout with confirmation.
- Feather icons everywhere, theme tokens for colours, spacing and type, and touch targets of at least 48 dp.

## other features

### Animated favourite button (Reanimated)

[FavouriteButton.tsx](src/features/favourites/components/FavouriteButton.tsx) is the heart on every article card and on the Details screen. It uses `react-native-reanimated`, so the animation runs on the UI thread and stays smooth while the list scrolls.

- **Saving:** the heart squeezes and springs back (`withSequence` + `withSpring`), a cyan ring bursts out and fades, and the dark blue fill fades in.
- **Removing:** the heart gives a smaller squeeze and the fill fades out.
- The fill follows the saved state, not the tap. Removing an article on Details therefore also updates its heart in the list.
- Reanimated skips the motion when the phone's "Reduce motion" setting is on.

## Infinite scroll (the twist)

- `getArticles` in [articlesApi.ts](src/features/articles/articlesApi.ts) is an RTK Query **infinite query**. Each page asks the API for 10 articles, using `offset` to say where the page starts. `getNextPageParam` stops when the API's `next` link is empty.
- [HomeScreen.tsx](src/features/home/screens/HomeScreen.tsx) shows the pages in a `FlatList`. When the user scrolls within half a screen of the end (`onEndReachedThreshold={0.5}`), `fetchNextPage()` loads the next page. It is only called when there is a next page and none is already loading, so one scroll can't load the same page twice.
- While a page loads, the list footer shows **"Loading more articles…"**. If it fails, the footer says "Could not load more. Tap to retry". At the end it says "You're all caught up".
- **Pull to refresh** calls `refetch({ refetchCachedPages: false })`, which loads the first page again and drops the old pages.
- **No duplicate items:** the API pages by offset. If a new article is published while the user scrolls, every article moves down one place and the next page repeats one already shown. `uniqueById` in [articleUtils.ts](src/features/articles/articleUtils.ts) removes those repeats before the list is drawn, and a test covers this case.

## Setup

Requirements: Node.js 20 or later, and the Expo Go app on an Android or iOS phone (or an emulator).

```bash
git clone <this repository>
cd Orbit
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

**Demo login:** username `emilys`, password `emilyspass`. DummyJSON only simulates registration, so new accounts can't sign in. After registering, the app returns to Login.

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Starts the Expo dev server |
| `npm test` | Runs the Jest tests |
| `npm run lint` | Runs ESLint (`expo lint`) |
| `npm run typecheck` | Runs the TypeScript compiler without output |

## Architecture

```
App.tsx                      Redux Provider, splash screen, then RootNavigator
src/
  app/                       Redux store, typed hooks, start-up work (bootstrap.ts)
  navigation/                Navigators and typed route params (types.ts)
  components/                Shared UI: tab bar, buttons, empty/error states, background
  theme/                     Design tokens: colours, spacing, radius, font sizes
  services/                  Storage: secureStorage (token), favouritesStorage
  features/
    auth/                    authApi, authSlice, token listener, validation, Login/Register screens
    articles/                articlesApi, types, utils, ArticleCard, Details screen
    home/                    Home screen and featured carousel
    favourites/              favouritesSlice, save listener, Favourites screen
    profile/                 Profile screen and its components
__tests__/                   Jest unit tests and component tests
test-utils/                  Test helper: render a screen with a Redux store
jest.setup.tsx               Mocks and setup shared by all tests
```

Each feature folder holds its own API calls, state and screens. Screens don't call `fetch` or storage directly. API calls live in RTK Query `*Api.ts` files and state lives in slices. Storage code is in `services/`, and only listener middleware and start-up code (`bootstrap.ts`) use it.

### Navigation

```
RootNavigator (NavigationContainer)
├── AuthNavigator (native stack)            shown when signed out
│   ├── Login
│   └── Register
└── AppNavigator (native stack)             shown when signed in
    ├── Tabs (bottom tabs, custom floating tab bar)
    │   ├── Home
    │   ├── Favourites
    │   └── Profile
    └── Details { articleId: number }
```

All route params are typed in [navigation/types.ts](src/navigation/types.ts). The global `ReactNavigation.RootParamList` declaration makes `navigation.navigate('Details', { articleId })` type-checked everywhere.

### State management

| State | Where | Persisted |
|---|---|---|
| Articles (list and details) | RTK Query `articlesApi` cache | No (fetched again) |
| Login / register / current user | RTK Query `authApi` | — |
| Signed-in user and token | `authSlice` | Token in SecureStore, via listener middleware |
| Favourites | `favouritesSlice` | AsyncStorage, via listener middleware |

**Why Redux Toolkit with RTK Query:** most of the async work is loading data from APIs. RTK Query handles loading and error flags, caching, retries and paging for us, including the infinite query used for the twist. With thunks, I would have written that logic by hand for every request. The few things that aren't API calls (favourites, the session) are small slices. Saving to the phone is a side effect, so it runs in listener middleware, which keeps the reducers pure and easy to test:

- [authListener.ts](src/features/auth/authListener.ts) saves the token when someone signs in with "Remember me" and deletes it on logout.
- [favouritesListener.ts](src/features/favourites/favouritesListener.ts) saves the favourites whenever they change.

Screens only dispatch actions such as `setCredentials` and `clearCredentials`. They never touch storage.

## Testing

```bash
npm test
```

**Unit tests** (Jest):

| Test file | What it checks |
|---|---|
| [favouritesSlice.test.ts](__tests__/favouritesSlice.test.ts) | Adding, removing, toggling and loading favourites |
| [authValidation.test.ts](__tests__/authValidation.test.ts) | Login and registration rules and their error messages |
| [articleUtils.test.ts](__tests__/articleUtils.test.ts) | Removing duplicate articles between pages, and the "time ago" labels |
| [authSlice.test.ts](__tests__/authSlice.test.ts) | Signing in, and logout clearing the whole session |
| [authListener.test.ts](__tests__/authListener.test.ts) | The token is saved only with "Remember me", and deleted on logout |

**Component tests** (bonus, [React Native Testing Library](https://oss.callstack.com/react-native-testing-library/)). They render real components and use them like a person would: they find buttons by their role and accessible name, tap them and type into fields.

| Test file | What it checks |
|---|---|
| [LoginScreen.test.tsx](__tests__/LoginScreen.test.tsx) | Empty fields show errors without calling the server. A good login stores the user, and the auth listener saves the token. A rejected login shows the server's message and saves nothing. "Register" opens Register. |
| [FavouritesScreen.test.tsx](__tests__/FavouritesScreen.test.tsx) | The empty state and its "Browse articles" button. Only 4 favourites show until "Show more". Tapping a heart removes the article from the screen and the store. Opening Details passes only the id. |
| [ArticleCard.test.tsx](__tests__/ArticleCard.test.tsx) | The card shows the title and source and opens by id. The heart saves the article without opening it. |
| [FavouriteButton.test.tsx](__tests__/FavouriteButton.test.tsx) | The animated heart's accessible name and selected state, and that it follows changes made elsewhere |
| [StateMessage.test.tsx](__tests__/StateMessage.test.tsx) | The error state and its retry button, the empty state with no button, and the loading message read by screen readers |

How the component tests are set up:

- [test-utils/renderWithStore.tsx](test-utils/renderWithStore.tsx) renders a screen with a real Redux store, without the app's start-up listeners or storage.
- `fetch` and `secureStorage` are mocked in the Login test, so it needs no network and no device.
- [jest.setup.tsx](jest.setup.tsx) runs Reanimated's test setup, uses the safe-area mock, and replaces Feather icons, because Jest can't load their font.
- Writing the tests found a real accessibility bug: the loading message wasn't marked `accessible`, so screen readers didn't announce it. It's fixed in [StateMessage.tsx](src/components/StateMessage.tsx).

## Key decisions

1. **I used RTK Query instead of thunks.** Almost everything the app does is load data from two APIs. With RTK Query, one hook gives me the data, the loading flag and the error, and it caches the result. With thunks I would have written that by hand for every request.
2. **Infinite scroll uses RTK Query's infinite query.** I didn't keep a page number in my own state. The infinite query stores the pages and works out the next `offset`, and the `FlatList` asks for the next page when the user is near the end. Because the API pages by offset, a new article can push one into the next page twice, so I remove duplicates by id before showing the list.
3. **Folders are grouped by feature.** Each feature (auth, articles, home, favourites, profile) has its own folder with its API, slice, screens and components. When I worked on favourites, I only had to change files inside `features/favourites`. Code that several features share is in `components/`, `theme/` and `services/`.
4. **Screens don't save anything themselves.** Saving the token and the favourites happens in listener middleware. A screen only dispatches an action such as `setCredentials` or `toggleFavourite`. This keeps the screens and reducers simple, and I can test the saving on its own.
5. **The token goes in SecureStore, favourites in AsyncStorage.** The token gives access to the account, so it is kept in the phone's secure storage (Keystore on Android). Favourites aren't secret, so AsyncStorage is enough.
6. **Details gets only the article id.** The Details screen loads the article itself with `getArticleById`. It doesn't depend on which screen opened it, and the route params stay small.
7. **I used Expo.** Expo Go let me test on my own phone without Android Studio, and the modules I needed (SecureStore, LinearGradient, Reanimated) all work in Expo Go.

## Other notes

- **Different API:** none. The app uses the suggested Spaceflight News API.

