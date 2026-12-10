import type { Movie } from '../types/tmdb'

export interface RatingBucket {
    range: string
    count: number
}

// Розподіл фільмів за оцінкою: 10 кошиків 0–1 … 9–10. Фільми без голосів не рахуються.
export function ratingDistribution(movies: Movie[]): RatingBucket[] {
    const buckets: RatingBucket[] = Array.from({ length: 10 }, (_, i) => ({ range: `${i}–${i + 1}`, count: 0 }))
    for (const m of movies) {
        if (m.vote_count === 0) continue
        buckets[Math.min(Math.floor(m.vote_average), 9)].count += 1
    }
    return buckets
}