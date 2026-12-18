import React from 'react'
import { NavLink } from 'react-router-dom'
import { useGlobalContext } from './Context'
import Lottie from "lottie-react";
import anime from "./assets/anime.json"


const Movies = () => {
  const { movie, isLoading } = useGlobalContext()

  if (isLoading) {
    return (
      <div className=' ' style={{display:"flex",justifyContent:"center",alignItems:"center", flexDirection:"column"}}>
        {/* <div className='loading'>Loading...</div> */}
        <Lottie animationData={anime} loop={true} style={{width:300,height:300}}/>
        <h1>Wait for the movies</h1>
      </div>
    )
  }
    return (
         <section className='movie-page'>
          <div className=' container grid grid-4-col'>
            {movie.map((curMovie) => {
              const { imdbID, Title, Poster } = curMovie 
              const movieName = Title.substring(0,15)

              return ( 
              <NavLink to={`movie/${imdbID}`} key={imdbID} >
                <div className='card'>
                  <div className='card-info'>
                    <h3> { movieName.length >= 15 ? `${movieName}...` : movieName } </h3>
                    <img src={ Poster } alt={ imdbID } />
                  </div>
                </div>
              </NavLink>
            )
            })}
         </div>
       </section>     
  )
}

export default Movies

