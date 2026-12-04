import { Text, View, Pressable } from "react-native"
import { Link, router } from "expo-router"
type PillProps = {
    text: string
}
export default function Pill({text}: PillProps){

  function handleRedirect(){
    router.push(`/(tabs)/browse/${text}`) 
  }
  return (
   <Pressable
    onPress={handleRedirect}
   >
      <View>

        <Text className="text-white  bg-[#353535] p-2 rounded-full border border-[#3f3f3f]">
              {text}
        </Text>

      </View>
      
   </Pressable>
  )
}