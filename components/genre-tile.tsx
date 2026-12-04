import { Link, router } from "expo-router";
import { View, Text, Pressable } from "react-native";

type GenreProps = {
    genre: string
   
}

export default function GenreTile({genre}: GenreProps){

    function generateColor(){
        if(genre === 'Action'){
            return 'cornflowerblue'
        }

        if(genre === 'Fantasy'){
            return 'green'
        }

        if(genre === 'Romance'){
            return 'pink'
        }

        if(genre === 'Sci-fi'){
            return 'purple'
        }

         if(genre === 'Drama'){
            return 'red'
        }

        if(genre === 'Comedy'){
            return 'green'
        }

        return 'indigo'
    }

    function handleRedirect(){
       router.push(`/browse/${genre}`)
    }
    return (
        <Pressable 
         onPress={handleRedirect}
         >
        <View style={{backgroundColor: generateColor()}} className="bg-[cornflowerblue] justify-center items-center h-[120px] mt-2  rounded-[25px] w-[185px]">
            <Text className="text-white font-extrabold text-center  font-plus_jakarta text-[1.8rem]">{genre}</Text>
            
        </View>
        </Pressable>
    )
}