import { configureStore } from "@reduxjs/toolkit";
import ToDoLists from "./api/Userslice"
export const store = configureStore({
    reducer:{
      todo:  ToDoLists
    }
})