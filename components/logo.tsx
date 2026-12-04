import { View, Text } from "react-native";


type LogoProps = {
    size: string
}

export default function Logo({size}: LogoProps){
    return (
        <View>
               <Text className={`text-[${size}] text-[#f50873]`}>ani<Text className="text-white">kinu</Text></Text>
        </View>
    )
}


