import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./TransactionSlice";


const store = configureStore({
    reducer: {
        transactions: transactionsReducer,
    }
})
export default store;