import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateContact, deleteContact, addToFavourites, removeFromFavourites } from '../redux/contactsSlice'

const ContactDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const contact = useSelector(state => state.contacts.all.find(user => user.id === parseInt(id)))
    const favourites = useSelector(state => state.contacts.favourites)
    const isFavourite = favourites.some(f => f.id === contact?.id)

    // Local form state for editing
    const [formData, setFormData] = useState(contact || {})

    if (!contact) return <p>Contatto non trovato.</p>

    // Handle input changes 
    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    // Simulate update (Redux only)
    const handleUpdate = () => {
        dispatch(updateContact(formData))
        alert('Contatto aggiornato (non realmente salvato su server)')
    }

    // Simulate delete (Redux only)
    const handleDelete = () => {
        if (confirm('Sicuro di voler cancellare questo contatto?')) {
            dispatch(deleteContact(contact.id))
            navigate('/contacts')
        }
    }

    const toggleFavourite = () => {
        if (isFavourite) {
            dispatch(removeFromFavourites(contact.id))
        } else {
            dispatch(addToFavourites(contact))
        }
    }

    return (
        <div className="max-w-xl mx-auto bg-white shadow p-6 rounded space-y-4">
            <div className="flex gap-4 items-center">
                <img src={contact.image} alt={contact.firstName} className="w-20 h-20 rounded-full object-cover" />
                <div>
                    <h2 className="text-2xl font-bold">
                        {contact.firstName} {contact.lastName}
                    </h2>
                    <p className="text-sm text-gray-600">{contact.email}</p>
                </div>
            </div>

            <div className="grid gap-2">
                <input
                    type="text"
                    name="firstName"
                    value={formData.firstName || ''}
                    onChange={handleChange}
                    className="border px-3 py-2 rounded"
                    placeholder="Nome"
                />

                <input
                    type="text"
                    name="lastName"
                    value={formData.lastName || ''}
                    onChange={handleChange}
                    className="border px-3 py-2 rounded"
                    placeholder="Cognome"
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleChange}
                    className="border px-3 py-2 rounded"
                    placeholder="Email"
                />
            </div>

            <div className="flex gap-4">
                <button
                    onClick={handleUpdate}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                > Salva </button>

                <button
                    onClick={handleDelete}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                > Cancella </button>

                <button
                    onClick={toggleFavourite}
                    className={`${isFavourite ? 'bg-yellow-500' : 'bg-blue-600'
                        } text-white px-4 py-2 rounded`}
                >
                    {isFavourite ? 'Rimuovi Preferito' : 'Aggiungi ai Preferiti'}
                </button>
            </div>
        </div>
    )
}

export default ContactDetail
