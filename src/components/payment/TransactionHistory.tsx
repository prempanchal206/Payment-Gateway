"use client";

import { useDispatch, useSelector } from "react-redux";

import { RootState, selectTransaction } from "@/store/paymentStore";

export default function TransactionHistory() {
  const dispatch = useDispatch();

  const transactions = useSelector(
    (state: RootState) => state.payment.transactions,
  );

  return (
    <div className="bg-white border border-[#e8e1d8] rounded-4xl p-6 shadow-sm min-h-180">
      <h2 className="text-3xl font-bold text-neutral-900 mb-6">
        Transaction History
      </h2>

      <div className="space-y-4">
        {transactions.length === 0 ? (
          <div className="flex items-center justify-center h-125 text-neutral-400">
            No transactions yet
          </div>
        ) : (
          transactions.map((transaction) => (
            <button
              key={transaction.id}
              onClick={() => dispatch(selectTransaction(transaction))}
              className="w-full h-[58px] rounded-2xl bg-[#4b9b8e] hover:bg-[#438b7f] text-white text-lg font-semibold transition"
            >
              <div className="flex justify-between mb-3">
                <p className="font-semibold text-neutral-900">
                  {transaction.id.slice(0, 8)}
                </p>

                <p className="text-white/90 font-medium">
                  {transaction.status}
                </p>
              </div>

              <div className="flex justify-between text-sm text-neutral-500">
                <p className="text-white/90 font-medium">
                  {transaction.currency} {transaction.amount}
                </p>

                <p className="text-white/90 font-medium">
                  {transaction.timestamp}
                </p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
