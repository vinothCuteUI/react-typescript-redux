import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
    id: string;
    title: string;
    price: number;
    quantity: number;
}
type CartState = {
    items: CartItem[]
}

const initialState: CartState = {
    items: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers:{
        addToCart(state, action: PayloadAction<{id: string, title: string, price: number}>){
            const existIndex = state.items.findIndex((item) => item.id === action.payload.id);
            if(existIndex >= 0){
                state.items[existIndex].quantity++;
            }else{
                state.items.push({...action.payload, quantity:1})
            }
        },
        removeCart(state, action: PayloadAction<string>){
            const existIndex = state.items.findIndex((item) => item.id === action.payload);
            if(existIndex >= 0){
                if(state.items[existIndex].quantity == 1){
                    state.items.splice(existIndex, 1)
                }else{
                    state.items[existIndex].quantity--;
                }
            }
        }

    }
})

export const {addToCart, removeCart} = cartSlice.actions;
export default cartSlice.reducer;