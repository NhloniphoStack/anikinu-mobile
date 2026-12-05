import { Platform } from "react-native";
import type { Anime } from "../types";

const androidurl = `http://10.0.2.2:8000`

const localhost = 'https://anikinu-mobile-api.onrender.com'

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