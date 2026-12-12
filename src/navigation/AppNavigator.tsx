import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ArticleDetailsScreen from '../features/articles/screens/ArticleDetailsScreen';
import { colors } from '../theme';
import MainTabs from './MainTabs';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Tabs" component={MainTabs} />
      <Stack.Screen
        name="Details"
        component={ArticleDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
}
