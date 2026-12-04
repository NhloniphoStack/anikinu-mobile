import { Text, View, StyleSheet, Pressable } from "react-native";
import Pill from "../../components/pill";
import { Image } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from "expo-router";
export default function OnBoardingScreen(){

   async function handleBoarding(){
        try{

            const boardUser = await AsyncStorage.setItem("onBoard", "true")
            return router.push('/(tabs)')
        }catch(error){
            console.log("Failed to onBoard user")
        }
      

       
    }
    return (
         <View className="flex-1 bg-black h-full items-center justify-center w-full">
      <Text className="text-[#FA699A] text-[2rem]">ani<Text className="text-white">kinu</Text></Text>
      <View className="w-full items-center">

        <Image className="w-[370px] h-[320px]" source={require('../../assets/images/anikinu-card-stack.png')}/>

      </View>
      
      <Text className="font-plus_jakarta  text-white font-semibold text-[2.6rem]">Find your next anime.</Text>
      <Text className="text-gray-400 mt-2 text-[0.9rem]">Browse by genre, mood and more. Free, with no account needed</Text>
      
      <View className="w-full flex-wrap justify-center flex-row gap-4 mt-4">
        <Pill text="Action"/>
        <Pill text="Romance"/>
        <Pill text="Slice of life"/>
        <Pill text="Fantasy"/>
        <Pill text="Sci-fi"/>
        <Pill text="Comedy"/>

      </View>
      <View className="mt-3">
        <Pressable onPress={handleBoarding} className="bg-[#FF6b9d] px-36 py-5 rounded-lg">
          <Text className="font-semibold text-[1.3rem]">Start streaming</Text>
        </Pressable>
      </View>
    </View>
    )
}