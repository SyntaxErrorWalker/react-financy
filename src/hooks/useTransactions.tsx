import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";
import { generateId, todayISO } from "../utils/helpers";

export default function useTransactions() {
  const getInitialTransactions = (): Transaction[] => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Ошибка парсинга", e);
      }
    }
    return [];
  };

  const [transactions, setTransactions] = useState<Transaction[]>(
    getInitialTransactions(),
  );

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (data: Omit<Transaction, "id">) => {
    const newTx = { ...data, id: generateId() };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const addTest = () => {
    const nexTx: Transaction = {
      id: generateId(),
      type: "expense",
      category: "food",
      amount: 350,
      date: todayISO(),
      comment: "Obed",
    };
    setTransactions((prev) => [nexTx, ...prev]);
  };

  const deleteTx = (id: string) => {
    const newTransactions = transactions.filter((t) => t.id !== id);

    setTransactions(newTransactions);
  };

  return { transactions, addTransaction, deleteTx };
}
