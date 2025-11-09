import { Animated, View, Text, FlatList, Dimensions } from 'react-native';
import { slides } from '../data/onboarding';
import { useEffect, useRef, useState } from 'react';
import React from 'react';
import SingleOnboarding from './SingleOnboarding';
const { width, height } = Dimensions.get('window');

export default function Onboarding() {
  const scrollX = new Animated.Value(0);
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const AUTO_SLIDE = true; // toggle this to true to enable auto-slide

  useEffect(() => {
    if (!AUTO_SLIDE) return;
  
    const interval = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= slides.length) nextIndex = 0;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);
  
    return () => clearInterval(interval);
  }, [currentIndex]);
  

  const renderItem = ({ item, index }: { item: typeof slides[0]; index: number }) => (
    <View style={{ width }}>
      <SingleOnboarding 
        title={item.title} 
        description={item.description} 
        image={item.image} 
        bg={item.bg}
        currentSlideIndex={index}
        activeIndex={currentIndex}
        totalSlides={slides.length}
      />
    </View>
  );

  const getItemLayout = (_: any, index: number) => ({
    length: width,
    offset: width * index,
    index,
  });

  return (
    <View className="flex-1">
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemLayout={getItemLayout}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(event) => {
          const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(newIndex);
        }}
        scrollEventThrottle={16}
      />

      <View className="absolute bottom-12 flex-row justify-center w-full">
        {slides.map((_, i) => {
          const opacity = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });
          return (
            <Animated.View
              key={i.toString()}
              className="h-2 w-full  rounded-full"
              style={{ opacity }}
            />
          );
        })}
      </View>
    </View>
  );
}
