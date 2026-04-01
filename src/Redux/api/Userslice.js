import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    value : 0


}
const counterSlice = createSlice({
    name : "counter",
    initialState, 


    reducers:{
        inCreament:(state)=>{state.value +=1},
        decerement:(state)=>{state.value -=1},
        Rest: (state) =>{
            state.value = 0
        }
    }

});

export const {inCreament , decerement , Rest} =counterSlice.actions
export default  counterSlice.reducer