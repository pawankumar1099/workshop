import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

    const [value, setValue] = React.useState("")
  
const searchHandle = (e) => {
  e.preventDefault()
  console.log(value);
  
}


  return (


  
      <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Job Portal</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <Link className="nav-link active" aria-current="page" to="/">All Jobs</Link>
        <Link className="nav-link" to="/favourites">Favourites</Link>
        <Link className="nav-link" to="/about">About us</Link>
      </div>
      <form class="d-flex" role="search">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={value} onChange={(e) => setValue(e.target.value)}/>
      <button onClick={searchHandle} class="btn btn-outline-success" type="submit">Search</button>
    </form>
    </div>
  </div>
</nav>
    
  )
}

export default Navbar
