
import { View, FlatList } from "react-native"
import type { Anime } from "../types"
import Card from "./card"

type BrowserGridProps = {
    anime: Anime[] | undefined
}

export default function BrowseGrid({anime}: BrowserGridProps){

     function loadSkeletons(){
        return (
             <View className="flex flex-row flex-wrap gap-5">
             {Array.from({length: 20}, (_, i) => {
           return <Card size={180} anime={undefined}  key={i} />
        })}
             </View>
        )
    }

    if(!anime || anime.length === 0){
        return <View className="flex-row flex-wrap gap-15 mt-4">
                 {loadSkeletons()}
                </View>
    }
    return(
         <View   className="mt-4 ">
             <FlatList 
             showsHorizontalScrollIndicator={false}
             showsVerticalScrollIndicator={false}
             numColumns={2}
             contentContainerStyle={{gap: 15}}
             columnWrapperStyle={{gap: 15}}
             renderItem={({item}) => <Card size={180} anime={item}/>
            }
            keyExtractor={(item) => item?.id?.toString()}
             data={anime ? anime : []}/>
            </View>
    )
}