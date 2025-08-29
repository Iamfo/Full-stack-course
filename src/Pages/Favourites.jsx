import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromFavourites } from '../redux/contactsSlice';

const Favourites = () => {
    const dispatch = useDispatch();
    const favourites = useSelector((state) => state.contacts.favourites);

    const handleRemove = (id) => {
        dispatch(removeFromFavourites(id));
    };

    return (

        <>
            <div className="bg-green-500 p-4">
                <h1 className="text-xl font-semibold mb-4"> I tuoi Contatti Preferiti</h1>
                {favourites.length === 0 ? (
                    <p>Nessun contatto aggiunto ai preferiti.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {favourites.map((contact) => (
                            <div key={contact.id} className="border p-4 rounded shadow">
                                <img src={contact.image} alt={contact.firstName} className="w-24 h-24 rounded-full mx-auto mb-2" />
                                <h2 className="text-lg font-semibold text-center">
                                    {contact.firstName} {contact.lastName}
                                </h2>
                                <p className="text-center text-sm text-gray-500">{contact.email}</p>

                                <button
                                    className="mt-3 bg-red-500 text-white px-4 py-1 rounded w-full hover:bg-red-600"
                                    onClick={() => handleRemove(contact.id)}
                                > Rimuovi dai Preferiti </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}

export default Favourites