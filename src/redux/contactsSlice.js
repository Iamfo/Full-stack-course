import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    all: [],
    active: {},
    favourites: []
}

 const contactsSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
      setContacts(state, action) {
        state.all = action.payload
      },
      setActiveContact(state, action) {
        state.active = action.payload  
      },
      addToFavourites(state, action) {
        const contact = action.payload
        if(!state.favourites.find(c => c.id === contact.id)) {
            state.favourites.push(contact)
        }
      },
       removeFromFavourites(state, action) {
      state.favourites = state.favourites.filter(
        contact => contact.id !== action.payload
      )
    },
    deleteContact(state, action) {
      const contactId = action.payload
      state.all = state.all.filter(contact => contact.id !== contactId)
      state.favourites = state.favourites.filter(contact => contact.id !== contactId)
      if (state.active?.id === contactId) {
        state.active = {}
      }
    },
    updateContact(state, action) {
      const updated = action.payload
      state.all = state.all.map(contact =>
        contact.id === updated.id ? updated : contact
      )
      if (state.active?.id === updated.id) {
        state.active = updated
      }
    }
    }
})

export const { setContacts, setActiveContact, addToFavourites, removeFromFavourites, deleteContact, updateContact } = contactsSlice.actions

export default contactsSlice.reducer