import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "./contactsReducer";

const store = configureStore({
    reducer:{
        Contacts: contactsReducer
    }
})

export default store