import { movies } from "../components/movie"

import { Moviecard } from "../components/moviecard"


export function Movie() {

    return (
        <>  
            <h1>HOME page</h1>
            <ul className="flex gap-1">
                {movies.map((movie) => (
                    <li>
                        <Moviecard key={movie.id} movie={movie} />
                    </li>
                ))}
            </ul>

        </>
    )
}