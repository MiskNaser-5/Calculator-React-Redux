import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    result : null
};

export const calcSlice = createSlice({
    name: "calcu",
    initialState,
    reducers: {
        sum: (state, action) => {
            const {n1, n2} = action.payload;
            state.result = Number(n1) + Number(n2);
        },
        
        subtract: (state, action) => {
            const {firstNum, secondNum} = action.payload;
            state.result = Number(firstNum) - Number(secondNum);
        },

        multiply: (state, action) =>{
            const {firstNum, secondNum} = action.payload;
            state.result = Number(firstNum) * Number(secondNum);
        },

        divide: (state, action) =>{
            const {n1, n2} = action.payload;
            state.result = Number(n1) / Number(n2);
        }

    }

})

export const {sum, subtract, multiply, divide} = calcSlice.actions;
export default calcSlice.reducer;

