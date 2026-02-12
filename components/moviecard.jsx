import { useContext } from "react"

import { Moviecontext } from "./context"



export function Moviecard({ movie }) {

    const { addtowatchlist } = useContext(Moviecontext);

    const data = useContext(Moviecontext);

    console.log(data);

    return (
        <>
            <h1 className="">moviecard</h1>
                <p className="h-[250px] w-[250px] bg-[green]">{movie.title}</p>
                <button className="bg-[blue]" onClick={()=> addtowatchlist(movie)}>add to watchlist</button>
        </>
    )
}