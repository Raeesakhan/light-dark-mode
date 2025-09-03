import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
    name: "theme",
    initialState: {
         mode: localStorage.getItem("theme") || "light" 
    },
    reducers: {
        toggletheme: (state) => {
            state.mode = state.mode === "light" ? "dark" : "light";
        },
        setTheme: (state, action) => {
            state.mode = action.payload;
        },
    },
})

export default themeSlice.reducer
export const { toggletheme, setTheme } = themeSlice.actions