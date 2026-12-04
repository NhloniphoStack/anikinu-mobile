import { useLocalSearchParams } from "expo-router"
import { View, Text, ScrollView, FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import getAnimeByGenre from "../../../../api/getAnimeByGenre"
import { useQuery } from "@tanstack/react-query"
import Card from "../../../../components/card"
import type { Anime } from "../../../../types"
import { ActivityIndicator } from "react-native"
import BrowseGrid from "../../../../components/browser-grid"
import ErrorScreen from "../../../../components/error"
export default function GenreScreen(){
    const {genre} = useLocalSearchParams<{genre: string}>()

    const animes = useQuery({
        queryKey: ["genre-anime", genre],
        queryFn: async() => {
            const data = await getAnimeByGenre(genre)

            return data ? data : null
        }
    })

    if(animes.data === null){
        return <ErrorScreen />
    }

    if(animes.isError){
        return <ErrorScreen />
    }


     if(animes.isPending){
        return <SafeAreaView className="flex-1 items-center justify-center  bg-black">
            <ActivityIndicator color="#FA699A"  size="large" />
        </SafeAreaView>
    }
    return (
         <SafeAreaView className="flex-1 bg-black px-4">
            <View className="flex-row gap-2 items-center">

            <View className="bg-indigo-600  h-[50px] rounded-lg w-[14px]"></View>
            <View>
                 <Text className="text-white font-plus_jakarta text-[2.5rem] font-extrabold">{genre}</Text>
                 <Text className="text-[#9a9999]">{animes?.data?.length ?? 0} anime</Text>
            </View>

            </View>

            <BrowseGrid anime={animes.data}/>
      
         </SafeAreaView>
    )
}