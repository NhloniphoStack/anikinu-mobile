import type { Anime } from "../types";
import { Platform } from "react-native";

const androidurl = `http://10.0.2.2:8000`

const localhost = 'http://192.168.1.67:8000'

const url = localhost



export default async function getAnimeBySearch(search: string): Promise<Anime[] | undefined>{
     try{
        const res = await fetch(`${url}/api/anime?search=${search}`)
        if(!res.ok){
            throw new Error('Failed to Fetch Anime Details')
            return;
        }
        
        const data = await res.json()
        return data.data
    }catch(error){
         throw error
    }
}