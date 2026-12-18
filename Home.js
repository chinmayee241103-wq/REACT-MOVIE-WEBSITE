// import React, { useContext } from 'react'
// import { AppContext } from './Context'
// import { useGlobalContext } from './Context'
import Movies from './Movies'
import Search  from './Search' 

const Home = () => {
  // const name = useContext(AppContext)
  // const name = useGlobalContext()
  return (
    <div>
      <Search />
      <Movies />
    </div>
  )
}

export default Home
