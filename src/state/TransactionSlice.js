import { createSlice } from "@reduxjs/toolkit";

const initiatialTransactionsState = {
  transactions: [],
  loading: false, // idle | loading | succeeded | failed
  error: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState: initiatialTransactionsState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload; // Set loading state
      state.error = null; // Clear any previous errors
    },
    setTransactions: (state, action) => {
      state.transactions = action.payload;
    },
    // add a transaction
    addTransaction: {
      prepare(description, amount, category, date) {
        return {
          payload: { description, amount, category, date }, // Generate a unique id
        };
      },
      reducer(state, action) {
        state.description = action.payload.description;
        state.amount = action.payload.amount;
        state.category = action.payload.category;
        state.date = action.payload.date;
      },
    },

    // Action to delete a transaction by id
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload.id
      );
    },
  },
});
export const { setTransactions, setLoading, deleteTransaction ,addTransaction } =
  transactionSlice.actions;
export default transactionSlice.reducer;

const API_URL = "http://localhost:8001/transactions";

// thunk to fetch transactions
export function fetchTransactions() {
  return async function (dispatch) {
    dispatch(setLoading(true));
    const res = await fetch(API_URL);
    if (!res.ok) {
      throw new Error("Failed to fetch transactions");
    }
    const data = await res.json();
    dispatch(setTransactions(data));
    dispatch(setLoading(false)); // Set loading to false after fetching
  };
}

export function deleteTransactionById(id) {
  return async function (dispatch) {
    dispatch(setLoading(true));
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error("Failed to delete transaction");
    }
    dispatch(deleteTransaction({ id }));
    dispatch(setLoading(false)); // Set loading to false after deletion
  };
}

export function addNewTransaction(description , amount , category ,date){
      const formattedDate = date.split("T")[0];
    return async function (dispatch){
        const newTransaction ={
            description,
            amount ,
            category,
            date: formattedDate, 
        }
        //make the API call to add the transaction
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newTransaction),
        });
        if (!res.ok) {
            throw new Error("Failed to add transaction");
        }
        const savedTransaction = await res.json();
        dispatch(addTransaction(savedTransaction))
    }
}