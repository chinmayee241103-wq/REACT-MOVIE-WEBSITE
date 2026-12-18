import React, {useContext, useEffect, useState } from "react"

    export const API_URL =  `https://www.omdbapi.com/?&apikey=dce843a`;
const AppContext = React.createContext()

// we need to create a provider function 
const AppProvider = ({ children}) => {
    const [isLoading, setIsLoading] = useState(true)
    const [movie, setMovie] = useState([])
    const [isError, setIsError] = useState({show: "false", msg: "MOVIE NOT FOUND "})
    const [query, setQuery] = useState('Avengers') 
    
    const getMovies = async(API_URL) => {
        setIsLoading(true)
        try {
            const res = await fetch(API_URL)
            const data = await res.json()
            console.log(data)
            if (data.Response === "True") {
                setIsLoading(false)
                setMovie(data.Search)
            } else {
                setIsError({
                    show: true,
                    msg: data.Error
                })
            }
        } catch (error) {
            setIsError({show: true , msg: ' '})
        }
    }

    useEffect(() => {
        let timeOut =  setTimeout(() => {
          getMovies(`${API_URL}&s=${query}`)
        }, 700)

        return () => clearTimeout(timeOut) // subscription useeffect hook
    }, [ query ])

    return ( 
    <AppContext.Provider value= {{ movie, isLoading, isError, query, setQuery }}>
        { children}
    </AppContext.Provider>
  )
}

// Global custom hooks
const useGlobalContext = () => {
    return useContext(AppContext)
}

export {AppContext, AppProvider, useGlobalContext}



