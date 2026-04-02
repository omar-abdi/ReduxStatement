import { configureStore } from "@reduxjs/toolkit";
import ToDoList from "./api/Userslice"
export const store = configureStore({
    reducer:{
      todo:  ToDoList
    }
})