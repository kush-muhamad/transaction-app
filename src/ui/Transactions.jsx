import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteTransactionById,
  fetchTransactions,
} from "../state/TransactionSlice";
import TransactionRow from "./TransactionRow";
import Search from "./Search";

function Transactions() {
  const dispatch = useDispatch();

  const { transactions, loading } = useSelector((state) => state.transactions);

  const [searchTerm, setSearchTerm] = useState("");


   const filteredTransactions = transactions.filter((t) =>
     t.description.toLowerCase().includes(searchTerm.toLowerCase())
   );




  useEffect(
    function () {
      dispatch(fetchTransactions());
    },
    [dispatch]
  );

  function handleDelete(id) {
    dispatch(deleteTransactionById(id));
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
    <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <table className="w-full bg-shadow-md border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border border-gray-200">Date</th>
            <th className="px-4 py-2 border border-gray-200">Description</th>
            <th className="px-4 py-2 border border-gray-200">Category</th>
            <th className="px-4 py-2 border border-gray-200">Amount</th>
            <th className="px-4 py-2 border border-gray-200">Delete</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.length === 0 ? (
              <tr>
      <td colSpan="5" className="text-center py-4 text-gray-500">
        No  such transactions found .
      </td>
      </tr>
          ):(
          
          filteredTransactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              handleDelete={handleDelete}
            />
          ))
          )}
        </tbody>
      </table>
    </>
  );
}

export default Transactions;
