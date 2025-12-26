import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

export type CardData = {
    id: string;
    name?: string;
    age?: number;
    image: any;
    bio?: string;
};

interface TinderCardProps {
    item: CardData;
    index: number;
    activeIndex: number;
    onResponse: (res: boolean) => void;
    totalCards: number;
}

const TinderCard = ({ item, index, activeIndex, onResponse, totalCards }: TinderCardProps) => {
    const translationX = useSharedValue(0);
    const translationY = useSharedValue(0);

    // Stack logic
    const cardIndex = index - activeIndex;

    useEffect(() => {
        // If looping, we might need to reset values more aggressively or handle ID changes
        if (cardIndex < 0) {
            // swiped
        } else {
            translationX.value = 0;
            translationY.value = 0;
        }
    }, [activeIndex, index]); // Added index dependency for when data array loops/shifts

    const pan = Gesture.Pan()
        .enabled(cardIndex === 0)
        .onChange((event) => {
            translationX.value = event.translationX;
            translationY.value = event.translationY;
        })
        .onEnd((event) => {
            if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
                const isRight = event.translationX > 0;
                translationX.value = withSpring(isRight ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5, { damping: 20, stiffness: 90 });
                runOnJS(onResponse)(isRight);
            } else {
                translationX.value = withSpring(0, { damping: 20, stiffness: 90 });
                translationY.value = withSpring(0, { damping: 20, stiffness: 90 });
            }
        });

    // Smoother spring config for stack transitions
    const springConfig = {
        damping: 18,
        stiffness: 90,
        mass: 1,
        overshootClamping: true, // Prevents bouncing past the target
        restDisplacementThreshold: 0.1,
        restSpeedThreshold: 0.1,
    };

    const animatedStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translationX.value,
            [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
            [-15, 0, 15],
            Extrapolation.CLAMP
        );

        // Stack visual effect
        // We handle logic for if cardIndex is 'wrapped' around in the parent, 
        // but here we just render based on relative index.
        // NOTE: For infinite loop, the Parent needs to supply correct indices relative to 'activeIndex'.
        // If we implement simple "reset at end", this standard logic works fine.

        const currentScale = withSpring(1 - (Math.abs(cardIndex) * 0.05), springConfig);
        const currentTranslateY = withSpring(Math.abs(cardIndex) * 15, springConfig);

        if (cardIndex === 0) {
            return {
                transform: [
                    { translateX: translationX.value },
                    { translateY: translationY.value },
                    { rotate: `${rotate}deg` },
                    { scale: 1 }
                ],
                zIndex: 100, // Top
            };
        }

        return {
            transform: [
                { scale: currentScale },
                { translateY: currentTranslateY },
            ],
            // Ensure proper layering
            zIndex: 100 - Math.abs(cardIndex),
        };
    });

    const likeOpacity = useAnimatedStyle(() => {
        const opacity = interpolate(
            translationX.value,
            [0, SCREEN_WIDTH / 4],
            [0, 1],
            Extrapolation.CLAMP
        );
        return { opacity };
    });

    const nopeOpacity = useAnimatedStyle(() => {
        const opacity = interpolate(
            translationX.value,
            [-SCREEN_WIDTH / 4, 0],
            [1, 0],
            Extrapolation.CLAMP
        );
        return { opacity };
    });

    // Hide if far away to avoid rendering too many
    const containerStyle = useAnimatedStyle(() => {
        if (cardIndex < 0) {
            return { display: 'none' };
        }
        return { display: 'flex' };
    });

    return (
        <GestureDetector gesture={pan}>
            <Animated.View style={[styles.card, animatedStyle, containerStyle]}>
                {item.image ? (
                    <Image
                        source={item.image}
                        style={styles.image}
                        contentFit="cover"
                    />
                ) : (
                    <View style={styles.placeholder}>
                        {/* Placeholder if no image provided yet */}
                    </View>
                )}

                {/* Overlay Icons */}
                <Animated.View style={[styles.overlay, styles.likeOverlay, likeOpacity]}>
                    <Ionicons name="heart" size={100} color="#4CCC93" />
                </Animated.View>
                <Animated.View style={[styles.overlay, styles.nopeOverlay, nopeOpacity]}>
                    <Ionicons name="close" size={100} color="#FF5864" />
                </Animated.View>
            </Animated.View>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    card: {
        position: 'absolute',
        width: '90%',
        height: '70%',
        borderRadius: 20,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        backgroundColor: '#eee',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#e1e1e1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 20,
        right: 20,
        left: 20,
        bottom: 20,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
        pointerEvents: 'none', // Allow touch through
    },
    likeOverlay: {

    },
    nopeOverlay: {

    }
});

export default TinderCard;
