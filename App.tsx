import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/modules/home/view/Home';
import { StyleSheet } from 'react-native';
import { theme } from './theme/theme';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaProvider style={{ backgroundColor: theme.colors.surface, flex: 1 }}>
      <StatusBar style="light" />
      <HomeScreen />
    </SafeAreaProvider>
  );
}

