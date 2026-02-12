
import { createContext , useState , useEffect } from "react";

export const Moviecontext = createContext();

export const Watchlistprovider = ({ children }) => {

    const [watchlist,setWatchlist] = useState(() => {
        return JSON.parse(localStorage.getItem("watchlist") || [])
    });

    useEffect(()=> {
        localStorage.setItem("watchlist", JSON.stringify(watchlist))
    },[watchlist])

    const addtowatchlist = (movie) => {

        setWatchlist(prev => {

            const alreadyadded = prev.find(item => item.id === movie.id);

            if(alreadyadded){
                alert("already added")
                return prev    
            }

            return [...prev , movie]
        }

         
        )

    }

    const removefromlist = (id) => {
        setWatchlist(prev => 
            prev.filter(movie => movie.id !== id)
        )
    }


    return(
        <>
        <Moviecontext.Provider value={{watchlist,addtowatchlist,removefromlist}}>
            {children}
        </Moviecontext.Provider>
        </>
    )
}


