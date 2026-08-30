import { useEffect, useMemo, useRef, useState } from "react";
import useTransactions from "../hooks/useTransactions";
import type { Transaction, TransactionType } from "../types/transaction";
import { todayISO } from "../utils/helpers";
import { CATEGORIES } from "../types/categories";
import { Modal } from "./modal";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, "id">) => void;
}

export default function AddTransactionModal({
  isOpen,
  onClose,
  onAdd,
}: AddTransactionModalProps) {
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState<string>("");

  const amountRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const amountValue = amountRef.current?.value || "";
    const numAmount = parseFloat(amountValue);

    if (!amountValue || isNaN(numAmount) || numAmount <= 0) {
      alert("Input good sum");
      return;
    }

    const newTransactiion = {
      type,
      category,
      amount: numAmount,
      date: dateRef.current?.value || todayISO(),
      comment: commentRef.current?.value || undefined,
    };

    if (amountRef && amountRef.current) amountRef.current.value = "";
    if (dateRef && dateRef.current) dateRef.current.value = "";
    if (commentRef && commentRef.current) commentRef.current.value = "";

    onAdd(newTransactiion);
    setCategory(availableCats[0] || "");
    onClose();
  };

  const availableCats = useMemo(() => {
    return CATEGORIES[type] as readonly string[];
  }, [type]);

  useEffect(() => {
    if (!availableCats.includes(category)) {
      setCategory(availableCats[0] || "");
    }
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Редактировать транзакцию">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Тип
          </label>
          <div className="flex gap-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="expense"
                checked={type === "expense"}
                onChange={() => setType("expense")}
                className="form-radio text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700 dark:text-gray-300">
                Расход
              </span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="income"
                checked={type === "income"}
                onChange={() => setType("income")}
                className="form-radio text-green-600 focus:ring-green-500"
              />
              <span className="ml-2 text-gray-700 dark:text-gray-300">
                Доход
              </span>
            </label>
          </div>
        </div>

        {/* Категория */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Категория
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {availableCats.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Сумма */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Сумма (₽)
          </label>
          <input
            id="amount"
            type="number"
            step="0.01"
            // min="0.01"
            placeholder="0.00"
            ref={amountRef}
            className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 `}
          />
        </div>

        {/* Дата */}
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Дата
          </label>
          <input
            id="date"
            type="date"
            ref={dateRef}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Комментарий */}
        <div>
          <label
            htmlFor="comment"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Комментарий (необязательно)
          </label>
          <textarea
            id="comment"
            rows={2}
            ref={commentRef}
            placeholder="Куда потратили или откуда доход?"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Кнопки */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Отмена
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Добавить
          </button>
        </div>
      </form>
    </Modal>
  );
}
