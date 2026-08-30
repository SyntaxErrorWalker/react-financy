import { use, useEffect, useMemo, useRef, useState } from "react";
import useTransactions from "./hooks/useTransactions";
import { Modal } from "./Components/modal";
import type { TransactionType } from "./types/transaction";
import { CATEGORIES } from "./types/categories";
import { todayISO } from "./utils/helpers";
import AddTransactionModal from "./Components/addTransactionModal";

function App() {
  const { transactions, addTransaction, deleteTx } = useTransactions();

  const [isAddModal, setIsAddModal] = useState(false);

  // Доходы (сумма всех income)
  const totalIncome = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions],
  );

  // Расходы (сумма всех expense, положительное число)
  const totalExpense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions],
  );

  // Баланс = доходы - расходы
  const balance = totalIncome - totalExpense;

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
            📒 Трекер
          </h1>
          <button
            onClick={() => setIsAddModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <span className="text-xl leading-none">＋</span>
            Добавить
          </button>
        </div>

        <AddTransactionModal
          isOpen={isAddModal}
          onClose={() => setIsAddModal(false)}
          onAdd={addTransaction}
        />

        {/* Кнопка "Редактировать" */}
        <div className="mb-6">
          <button
            onClick={() => {
              /* твоя логика */
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-200/80 dark:bg-gray-700/50 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            ✏️ Редактировать
          </button>
        </div>

        {/* ===== НОВЫЙ БЛОК: Карточки доходов, расходов, баланса ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {/* Доходы */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/20 rounded-2xl p-5 border border-emerald-200 dark:border-emerald-700/50 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⬆️</span>
              <div>
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  Доходы
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  +{totalIncome.toFixed(2)} ₽
                </p>
              </div>
            </div>
          </div>

          {/* Расходы */}
          <div className="bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-900/30 dark:to-rose-800/20 rounded-2xl p-5 border border-rose-200 dark:border-rose-700/50 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⬇️</span>
              <div>
                <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                  Расходы
                </p>
                <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                  -{totalExpense.toFixed(2)} ₽
                </p>
              </div>
            </div>
          </div>

          {/* Баланс */}
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/30 dark:to-indigo-800/20 rounded-2xl p-5 border border-indigo-200 dark:border-indigo-700/50 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💰</span>
              <div>
                <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                  Баланс
                </p>
                <p
                  className={`text-2xl font-bold ${
                    balance >= 0
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {balance >= 0 ? "+" : ""}
                  {balance.toFixed(2)} ₽
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Счётчик */}
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          Всего записей:{" "}
          <span className="text-indigo-600 dark:text-indigo-400 font-bold">
            {transactions.length}
          </span>
        </p>

        {/* Список транзакций */}
        {transactions.length === 0 ? (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600">
            <p className="text-xl font-medium">Пока ничего нет</p>
            <p className="text-sm mt-2">
              Нажми «Добавить», чтобы создать первую запись
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {transactions.map((t) => (
              <li
                key={t.id}
                className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800/90 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-500 transition-all duration-200"
              >
                <div className="flex items-center gap-5">
                  <span
                    className={`text-xl font-bold ${
                      t.type === "expense"
                        ? "text-rose-500"
                        : "text-emerald-500"
                    }`}
                  >
                    {t.type === "expense" ? "↓" : "↑"}
                  </span>
                  <div>
                    <p className="text-base font-bold text-gray-900 dark:text-white">
                      {t.category}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t.date} {t.comment && `· ${t.comment}`}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-lg font-bold ${
                    t.type === "expense" ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {t.type === "expense" ? "−" : "+"} {t.amount} ₽
                </span>
                <button onClick={() => deleteTx(t.id)}>🗑️</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default App;
