


export type Anime = {
    title_english: string | null
    title_native: string | null
    title_romaji: string | null
    cover_image: string 
    id: number
    average_score: number | null
    episodes: number | null
    season_year: number
    status: string
    banner_image: string | null
    genres: string[] | null
    description: string

}