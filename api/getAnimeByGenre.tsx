import { Platform } from "react-native";
import type { Anime } from "../types";

const androidurl = `http://10.0.2.2:8000`

const localhost = 'http://192.168.1.67:8000'

const url = localhost

export default async function getAnimeByGenre(genre: string){
      try{
        const res = await fetch(`${url}/api/anime/genre/${genre}`)
        if(!res.ok){
            throw new Error('Failed to Fetch anime')
            return;
        }
        
        const data = await res.json()
        return data
    }catch(error){
        throw error
        
    }
}