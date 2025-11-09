import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SvgProps } from 'react-native-svg'

interface SingleOnboardingProps {
    title: string;
    description: string;
    image: React.ComponentType<SvgProps>;
    bg: string;
    currentSlideIndex: number;
    activeIndex: number;
    totalSlides: number;
}

export default function SingleOnboarding({ title, description, image: ImageComponent, bg, currentSlideIndex, activeIndex, totalSlides }: SingleOnboardingProps) {
  return (
    <View className="flex-1 items-center pt-28" style={{ backgroundColor: bg, width: '100%' }}>
        {ImageComponent && <ImageComponent />}
        <View className="flex-row gap-2 mt-10">
            {Array.from({ length: totalSlides }).map((_, index) => (
                <View 
                    key={index}
                    className={`h-2 w-2 rounded-full ${index === activeIndex ? 'bg-black' : 'bg-transparent border border-black'}`}
                />
            ))}
        </View>
        <Text className="text-4xl/10 text-center font-mulishSemiBold text-black mb-3 mt-8 w-[70%]">{title}</Text>
        <Text className="text-xl text-black font-mulish text-center tracking-widest mt-1 w-[80%]">{description}</Text>
        {currentSlideIndex < totalSlides - 1 ? (
            <View className="flex-row gap-2 absolute bottom-16 w-full justify-between items-center px-10">
                <TouchableOpacity className="bg-transparent rounded-full px-9 py-5">
                    <Text className="text-black text-lg text-mulishMedium uppercase text-center">Skip</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-black rounded-full px-9 py-5">
                    <Text className="text-white text-lg text-mulishMedium uppercase text-center">Next</Text>
                </TouchableOpacity>
            </View>
        ) : (
            <View className="absolute bottom-16 w-full justify-center items-center px-10">
                <TouchableOpacity className="bg-black rounded-full px-9 py-5">
                    <Text className="text-white text-lg text-mulishMedium uppercase text-center">Start</Text>
                </TouchableOpacity>
            </View>
        )}
    </View>
  )
}