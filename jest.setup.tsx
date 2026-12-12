// Runs before every test file.

// Lets components that use Reanimated run in Jest (Reanimated's own test setup).
require('react-native-reanimated').setUpTests();

// Icons load a font file, which Jest cannot do. The tests check text and roles, not icons.
jest.mock('@expo/vector-icons/Feather', () => {
  function Feather() {
    return null;
  }
  return { __esModule: true, default: Feather };
});

// Gives screens fixed safe-area insets instead of reading them from a device.
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default
);
