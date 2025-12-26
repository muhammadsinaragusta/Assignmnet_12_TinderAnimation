import TinderCard, { CardData } from '@/components/TinderCard';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const DUMMY_DATA: CardData[] = [
  {
    id: '1',
    image: require('../../assets/images/download (1).jpeg'),
  },
  {
    id: '2',
    image: require('../../assets/images/download.jpeg'),
  },
  {
    id: '3',
    image: require('../../assets/images/huh.jpeg'),
  },
  {
    id: '4',
    image: require('../../assets/images/Jangan lupa sigma.jpeg'),
  },
  {
    id: '5',
    image: require('../../assets/images/rabbids invasion icon.jpeg'),
  },
];

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastDirection, setLastDirection] = useState<string | null>(null);

  const onResponse = (isRight: boolean) => {
    setLastDirection(isRight ? 'Liked!' : 'Nope!');
    setTimeout(() => {
      setActiveIndex((prev) => prev + 1);
      setLastDirection(null);
    }, 500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Tinder Clone</Text>
        {lastDirection && (
          <Text style={[styles.status, { color: lastDirection === 'Liked!' ? '#4CCC93' : '#FF5864' }]}>
            {lastDirection}
          </Text>
        )}
      </View>
      <View style={styles.cardsContainer}>
        {/* Render a sliding window of 4 cards */}
        {Array.from({ length: 4 }).map((_, i) => {
          const index = activeIndex + 3 - i; // Render from back (activeIndex+3) to front (activeIndex)
          // Actually, since we use ZIndex in TinderCard, order doesn't strictly matter for visibility,
          // but rendering reverse helps if ZIndex fails or for debugger clarity.
          // However, to keep it simple and match standard array map:

          return null; // Logic moved to below for cleaner replace
        })}

        {/* 
           We map the indices [0, 1, 2, 3] relative to activeIndex. 
           We map them in REVERSE order so the 'bottom' cards are rendered first in the view hierarchy,
           although zIndex handles the visual stacking.
        */}
        {Array.from({ length: 4 }).map((_, i) => i).reverse().map((offset) => {
          const index = activeIndex + offset;
          const dataIndex = index % DUMMY_DATA.length;
          const item = DUMMY_DATA[dataIndex];

          return (
            <TinderCard
              key={index} // Unique key based on absolute index ensures stable identity for animation
              item={item}
              index={index}
              activeIndex={activeIndex}
              onResponse={onResponse}
              totalCards={DUMMY_DATA.length}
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
    backgroundColor: '#f0f0f0',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    fontSize: 18,
    fontWeight: '600',
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  noCards: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  noCardsText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 20,
  }
});