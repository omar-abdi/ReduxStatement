import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./api/Userslice"
export const store = configureStore({
    reducer:{
      counter :  counterReducer
    }
})