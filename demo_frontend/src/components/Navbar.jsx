import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <div id='nav'>
          <div className='p-5 py-1'><h2>Svarna Tales</h2></div>
            <ul className=' w-100% ms-auto gap-4 d-flex flex-row justify-content-evenly p-5 py-1 m-2 text-decoration-none text-dark'>
                <Link to="/"> <li>Home</li></Link>
                <Link to="/About">   <li>About Us</li> </Link>
                <Link to="/Collections">   <li>Collections</li> </Link>
                <Link to="/Offers"> <li>Offers</li></Link>
                <Link to="/Contact"> <li>Contact Us</li></Link>
            </ul>
        </div>
    )
}

export default Navbar 