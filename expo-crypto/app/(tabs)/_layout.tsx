import { Tabs } from 'expo-router';
import React from 'react';

import Header from '@/components/atoms/header';
import { IconSymbol } from '@/components/atoms/icons/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/theme/use-color-scheme';

export default function TabLayout() {
    const colorScheme = useColorScheme();

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
                tabBarStyle: {
                    backgroundColor: Colors[colorScheme ?? 'light'].card,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Markets',
                    tabBarIcon: ({ color }) => (
                        <IconSymbol
                            size={28}
                            name="chart.line.uptrend.xyaxis"
                            color={color}
                        />
                    ),
                    header: () => <Header title="Markets" />,
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color }) => (
                        <IconSymbol
                            size={28}
                            name="gear.circle.fill"
                            color={color}
                        />
                    ),
                    header: () => <Header title="Settings" />,
                }}
            />
        </Tabs>
    );
}
