import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

    return (

        <>
            <h1>Navbar</h1>
            <nav className="bg-blue-600 text-white px-6 py-4 shadow">
                <ul className="flex gap-6">
                    <li>
                        <NavLink to="/" className={({ isActive }) => isActive ? "font-bold underlined" : ""} >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contacts" className={({ isActive }) => isActive ? "font-bold underlined" : ""} >
                            Contacts
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/favourites" className={({ isActive }) => isActive ? "font-bold underlined" : ""} >
                            Preferiti 
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar