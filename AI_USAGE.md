# AI usage

## Tools used

- **Claude (Claude Code in VS Code)** for writing and changing code, explaining errors, and checking the app against the assignment requirements.

## What I used AI for

- Building screens from my own design mockups: splash, login, registration, profile and home.
- Setting up Redux Toolkit, RTK Query, React Navigation, SecureStore and AsyncStorage.
- Fixing TypeScript, ESLint and Expo Doctor problems.
- Writing the Jest unit tests and the React Native Testing Library component tests.


I reviewed every change, ran the app in Expo Go after each step, and asked for changes when the result wasn't what I wanted.

## Cases where I corrected or changed the AI's output

1. **Profile background hidden behind the cards.** The AI changed the profile cards to solid dark colours to match my mockup. On my phone, the planet and Earth in the background disappeared behind them. I pointed this out, and the AI explained why: the planet sits exactly where the profile card is. Then I chose which card style I wanted to keep.
2. **Hidden Android navigation bar.** I asked the AI to hide the Android back and home buttons. After trying it, I decided it made the app harder to use (the buttons only came back with a swipe), so I had the change reverted.
3. **Articles opened in the browser.** The first Home page opened each article in the phone's browser. When I checked the assignment, the Details screen had to receive an id and load the article itself. So I had it changed to a proper Details screen inside the app.
4. **"Explore by Topic" tiles removed.** The AI copied the topic tiles (Space, Physics, Earth and so on) from my mockup. The Spaceflight News API has no categories, so the tiles couldn't filter anything. I removed them instead of keeping buttons that do nothing.
5. **Lint error in AI-written code.** ESLint reported that the splash loader read a ref while rendering (`useRef(...).current`). I replaced it with `useState(() => new Animated.Value(0))`, which keeps the same animated value without breaking the rules of hooks.
6. **Screens saved the token themselves.** In the AI's first version, the Login and Profile screens called the secure storage directly to save and delete the token. When I checked the brief's "decoupled, testable, reusable" point, I saw that this mixed storage code into the UI. I had it moved into a listener middleware, so the screens now only dispatch actions.
7. **Colours written inside components.** The AI-written components had many colour values typed straight into their styles. I had all of them moved into `theme/colors.ts`, so the whole app uses the same named colours.

