import {View} from 'react-native'
import CategoryRow from './category-row'
import Pill from './pill'
import type { Anime } from '../types'
type HomeSectionsProps = {
    genres: string[]
    trendingAnime: Anime[] | null | undefined
    topRatedAnime: Anime[] | null | undefined

}
export default function HomeSections({genres, trendingAnime, topRatedAnime}: HomeSectionsProps){
    return (
         <>
         <View className="flex-row gap-3 mt-4 flex-wrap">
                    {genres.map(genre => <Pill key={genre} text={genre}/>)}
               </View>


                 <View className="mt-6">

                  <CategoryRow anime={trendingAnime} heading="Trending now" count={6}/>

                   <CategoryRow anime={topRatedAnime} heading="Top rated" count={6}/>
                  
                   
          </View>
         </>
    )
}