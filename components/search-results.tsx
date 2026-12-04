
import { View, FlatList, Text, Pressable } from "react-native"
import type { Anime } from "../types"
import { SafeAreaView } from "react-native-safe-area-context"

import Card from "./card"
import { router } from "expo-router"

type SearchResultsProps = {
    anime: Anime[] | null | undefined
}

export default function SearchResults({anime}: SearchResultsProps){
     function handleReset(){
          
     }

     
    if(!anime ){
        return (
            <SafeAreaView className="items-center  justify-center ">
                <View className="w-[60px] text-center items-center justify-center  rounded-full bg-[#464646] h-[60px]">
                    <Text className="text-white font-extrabold text-[2rem] text-center">!</Text>
                </View>
                <Text className="text-[2rem]  font-poppins text-white">Something went wrong</Text>
                <Text className="text-[#ababab] mb-4 text-center">
                        we couldn't load anime right now.
                        Check your connection and try again

                </Text>
                <Pressable className="bg-[crimson] text-white p-2 py-4 px-8 rounded-[20px]">
                    
                    <Text className="text-white font-bold">Go back home</Text>
                </Pressable>
            </SafeAreaView>
        )
    }

    if(anime.length === 0){
        return (
            <SafeAreaView className="justify-center items-center">
                    <View className="justify-center items-center">
                        <Text className="text-[2rem] text-center  font-poppins text-white">
                        No matching search results
                    </Text>
                    <Text className="text-[#ababab] mb-4 text-center">
                        Sorry, there are no results for this, try
                        using a more specific anime name
                    </Text>
                </View>
            </SafeAreaView>
        )
    }
    return (
         <SafeAreaView className="mt-10">
               <FlatList 
               numColumns={2}
               contentContainerStyle={{gap: 15}}
               renderItem={({item}) => <Card size={180} anime={item} />}
               columnWrapperStyle={{gap: 15}}
               data={anime ?? []}/>
         </SafeAreaView>
    )
}