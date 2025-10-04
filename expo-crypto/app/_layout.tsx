import { useColorScheme } from '@/hooks/theme/use-color-scheme';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';
import 'react-native-reanimated';

export const unstable_settings = {
    anchor: '(tabs)',
};

export const localStorage = new MMKV();

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const queryClient = new QueryClient();

    useEffect(() => {
        const storedTheme = localStorage.getString('theme');
        if (storedTheme != null) {
            Appearance.setColorScheme(storedTheme as ColorSchemeName);
        }
    }, []);

    return (
        <ThemeProvider
            value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
        >
            <QueryClientProvider client={queryClient}>
                <GestureHandlerRootView>
                    <BottomSheetModalProvider>
                        <Stack>
                            <Stack.Screen
                                name="(tabs)"
                                options={{ headerShown: false }}
                            />
                        </Stack>
                        <StatusBar style="auto" />
                    </BottomSheetModalProvider>
                </GestureHandlerRootView>
            </QueryClientProvider>
        </ThemeProvider>
    );
}
