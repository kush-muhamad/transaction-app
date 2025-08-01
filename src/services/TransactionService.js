const API_URL = "http://localhost:8001/transactions";

export async function fetchTransactions() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }
  const data = await response.json();
  return data;
}

export async function deleteTransaction(id){
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    })
    if (!response.ok) {
        throw new Error("Failed to delete transaction");
    }
    return id; // Return the id of the deleted transaction
}
export async function addTransaction(transaction){
    const response = await fetch(API_URL,{
        method:"POST",
        headers:{
            "content-type": "application/json"
        },
        body: JSON.stringify(transaction)
    })
    if (!response.ok) {
        throw new Error("Failed to add transaction");
    }
    const data = await response.json();
    return data; // Return the newly added transaction
}
export default fetchTransactions;
