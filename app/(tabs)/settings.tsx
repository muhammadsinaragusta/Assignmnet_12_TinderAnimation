import TinderCard, { CardData } from '@/components/TinderCard';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// 5 Placeholders as requested
const DATA: CardData[] = [
  { id: '1', image: require('../../assets/images/download (1).jpeg'), name: 'User 1', age: 25 },
  { id: '2', image: require('../../assets/images/download.jpeg'), name: 'User 2', age: 26 },
  { id: '3', image: require('../../assets/images/huh.jpeg'), name: 'User 3', age: 27 },
  { id: '4', image: require('../../assets/images/Jangan lupa sigma.jpeg'), name: 'User 4', age: 28 },
  { id: '5', image: require('../../assets/images/rabbids invasion icon.jpeg'), name: 'User 5', age: 29 },
];

export default function SettingsSwipe() {
  const [activeIndex, setActiveIndex] = useState(0);

  const onResponse = (isRight: boolean) => {
    setTimeout(() => {
      setActiveIndex((prev) => prev + 1);
    }, 500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.cardsContainer}>
        {Array.from({ length: 4 }).map((_, i) => i).reverse().map((offset) => {
          const index = activeIndex + offset;
          const dataIndex = index % DATA.length;
          const item = DATA[dataIndex];

          return (
            <TinderCard
              key={index}
              item={item}
              index={index}
              activeIndex={activeIndex}
              onResponse={onResponse}
              totalCards={DATA.length}
            />
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // Clean background
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});