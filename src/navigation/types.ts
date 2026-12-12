import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/** Screens shown before the user signs in. */
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

/** Tabs shown after sign-in. */
export type MainTabParamList = {
  Home: undefined;
  Favourites: undefined;
  Profile: undefined;
};

/**
 * Stack shown after sign-in. Details sits above the tabs, so it can be opened
 * from Home and from Favourites and covers the tab bar.
 */
export type AppStackParamList = {
  Tabs: NavigatorScreenParams<MainTabParamList>;
  /** Only the id is passed. The Details screen loads the article itself. */
  Details: { articleId: number };
};

export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;
export type DetailsScreenProps = NativeStackScreenProps<AppStackParamList, 'Details'>;

/** A tab screen that can also open screens in the app stack, such as Details. */
export type TabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<AppStackParamList>
>;

// Lets useNavigation() know every route name and its params.
declare global {
  namespace ReactNavigation {
    interface RootParamList extends AppStackParamList, AuthStackParamList {}
  }
}
