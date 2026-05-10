export default function TransactionCard() {
  return (
    <div className="bg-[#faf7f2]/80 border border-slate-700 rounded-2xl p-4 hover:border-blue-500 transition cursor-pointer">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-neutral-900">TXN-1001</h3>

        <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full">
          Success
        </span>
      </div>

      <div className="flex items-center justify-between text-sm text-neutral-500">
        <p>₹1,000</p>
        <p>10:45 AM</p>
      </div>
    </div>
  );
}
