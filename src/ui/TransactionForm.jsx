import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNewTransaction } from "../state/TransactionSlice";

function TransactionForm() {

    const dispatch = useDispatch();
    const [description , setDescription] = useState("");
    const [amount , setAmount] = useState("");
    const [category , setCategory] = useState("");
    const [date , setDate] = useState("");

    function handleSubmit(event){
        event.preventDefault();
        if(!description || !amount || !category || !date){
            alert("Please fill all fields");
            return;
        }
        dispatch(addNewTransaction(description , Number(amount) , category , date));
        setDescription("");
        setAmount("");
        setCategory("");
        setDate("");
    }
  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-md mb-8">
      <form className="space-y-6 " onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <input
            type="date"
            name="date"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            step="0.01"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-2 rounded-md shadow hover:bg-purple-700 transition"
          >
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  );
}

export default TransactionForm;
