import { configureStore } from "@reduxjs/toolkit";
import themeSlice from '../redux/Slice'
const store = configureStore({
    reducer:{
       theme :themeSlice,
    }
})
export default store