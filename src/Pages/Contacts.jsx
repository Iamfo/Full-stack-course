import React from 'react'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { setContacts } from '../redux/contactsSlice';

const Contacts = () => {
    const dispatch = useDispatch()
    const contacts = useSelector(state => state.contacts.all)

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const response = await fetch('https://dummyjson.com/users')
                const data = await response.json()
                dispatch(setContacts(data.users))
            } catch (error) {
                console.error('Error fetching contacts:', error)
            }
        }

        fetchContacts()
    }, [dispatch])

    return (

        <>
            <div className="bg-green-300">
                <h1 className="text-xl font-bold mb-4" >Contacts</h1>
                <p>Lista dei contatti.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {contacts.map(user => (
                    <Link to={`/contacts/${user.id}`} key={user.id} className="bg-white rounded shadow p-4 flex gap-4 items-center hover:bg-blue-50 transition" >
                        <img src={user.image} alt={user.firstName} className="w-16 h-16 rounded-full object-cover" />
                        <div>
                            <h2 className="text-lg font-semibold"> {user.firstName} {user.lastName}</h2>
                            <p className="text-sm text-gray-600"> {user.email} </p>
                        </div>
                    </Link>
                ))}
            </div>

        </>
    )
}

export default Contacts