import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function CatsScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();
  const [seed, setSeed] = useState(() => Date.now());

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Cats</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            A random cat gif, just for you.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.gifWrapper}>
          <Image
            key={seed}
            source={{ uri: `https://cataas.com/cat/gif?${seed}` }}
            style={styles.gif}
            contentFit="cover"
            cachePolicy="none"
          />
        </ThemedView>

        <ThemedView style={styles.buttonWrapper}>
          <Pressable
            onPress={() => setSeed(Date.now())}
            style={({ pressed }) => pressed && styles.pressed}>
            <ThemedView type="backgroundElement" style={styles.button}>
              <ThemedText type="link">New cat</ThemedText>
            </ThemedView>
          </Pressable>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
  gifWrapper: {
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
  },
  gif: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 360,
    borderRadius: Spacing.three,
    backgroundColor: '#00000010',
  },
  buttonWrapper: {
    alignItems: 'center',
    paddingTop: Spacing.four,
  },
  button: {
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  pressed: {
    opacity: 0.7,
  },
});
