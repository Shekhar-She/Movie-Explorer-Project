import React from 'react'
import {useState,useEffect,useRef} from 'react'
import MovieList from '../componants/MovieList'

const Home = () => {
    const[movies,setMovies] = useState([])
    const [loading,setLoading] = useState(false)
    const inputRef = useRef()
    const handleSubmit = (e) => {
        e.preventDefault()
        const query = inputRef.current.value.trim()
        if (query === "") {
            alert("Please enter a movie name.")
            return
        }
        setLoading(true)
        fetchMovies(query)
    }
    const fetchMovies = async(query)=>{
        const res=await fetch(`http://www.omdbapi.com/?apikey=f6e9d998&s=${query}`)
        const data = await res.json()
        console.log(data)
        setMovies(data.Search || [])
        setLoading(false)
    }
    useEffect(()=>{
        fetchMovies("avengers")
    },[])
  return (
    <div>
    <div className="home">
        <form onSubmit={handleSubmit}>
          <input ref={inputRef} className="searchInput" placeholder="Search for a movie..." />
          <button type="submit">Search 🔎</button>
        </form>
        {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
        
      </div>
      
    </div>
  )
}

export default Home

