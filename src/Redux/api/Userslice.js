import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    Todo:[],


}
const counterSlice = createSlice({
   name : "Todo",
   initialState,


    reducers:{
        // inCreament:(state)=>{state.value +=1},
        // decerement:(state)=>{state.value -=1},
        // Rest: (state) =>{state.value = 0}
        AddTodo: (state , action)=>{
           const newTodos={
            id : Date.now(),
             text:action.payload

           }
           state.Todo.push(newTodos)
        },
       deleteTodo : (state , action)=>{
    state.Todo = state.Todo.filter((t)=> t.id !== action.payload)
}
    }

});

export const {AddTodo , deleteTodo} =counterSlice.actions
export default  counterSlice.reducer