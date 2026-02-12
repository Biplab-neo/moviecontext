import { useContext } from "react"

import { Moviecontext } from "../components/context"

// import { movies } from "../components/movie"


export function Watchlistpage() {

    const { watchlist , removefromlist } = useContext(Moviecontext)


    return (
        <>
            <h1>watchlist page</h1>
            <ul className="flex gap-1 flex-wrap">
                    {watchlist.map((movie) => (
                        <li className="h-[250px] w-[250px] bg-[blue] text-center content-center" key={movie.id} >
                        <p>{movie.title}</p>
                        <button className="h-[50px] w-[150px] bg-[white]" onClick={() => removefromlist(movie.id)}>removefromlist</button>
                        </li>
                    ))}
            </ul>
        </>

    )
}