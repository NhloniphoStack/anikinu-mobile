import { Text, View, ScrollView, FlatList } from "react-native"
import type { Anime } from "../types"
import Card from "./card"
type CategoryRow = {
    heading: string
    count: number
    anime: Anime[] | null | undefined

}

export default function CategoryRow({heading, count, anime}: CategoryRow){
    const randomId = Math.random()

    function loadSkeletons(){
        return (
             <>
             {Array.from({length: count}, (_, i) => {
           return <Card anime={undefined}  key={i} />
        })}
             </>
        )
    }
    
    return (
        <View className="mt-2 ">

                    <Text className="text-[2rem] text-white font-bold">{heading}</Text>

                  <ScrollView
                  showsHorizontalScrollIndicator={false}
                   contentContainerClassName="gap-6" horizontal className=" w-full py-4  mt-2">
                       
                       {anime && anime.length > 0 ? anime?.map(a => <Card height={240} key={a.id} anime={a} />) : 
                       loadSkeletons()
                       }
                  </ScrollView>

                 

        </View>
    )
}