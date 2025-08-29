import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {

    return (
        <>
            <div className="min-h-screen bg-blue-50">
                <h1>Layout</h1>
                <Navbar />
                <div className="p-4">
                    <Outlet />
                </div>
            </div>
        </>
    ) 
}

export default Layout