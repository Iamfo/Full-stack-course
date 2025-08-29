import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layouts/Layout'
import Home from './Pages/Home'
import Contacts from './Pages/Contacts'
import Favourites from './Pages/Favourites'
import ContactsDetails from './Pages/ContactDetails'

const App = () => {

  return ( 
    <>
     <h1>App</h1>

     <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="" element={<Home />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/contacts/:id" element={<ContactsDetails />} />
          <Route path="/favourites" element={<Favourites />} />
        </Route>
      </Routes>
     </div>
    </>
  ) 
}

export default App

