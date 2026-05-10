interface Props {
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cardType: string;
  amount: string;
}

export default function CardPreview({
  cardHolder,
  cardNumber,
  expiry,
  cardType,
  amount,
}: Props) {
  return (
    <div className="w-full rounded-[28px] bg-gradient-to-br from-[#4b9b8e] to-[#3f8579] px-8 py-7 md:px-9 md:py-8 text-white shadow-lg min-h-[260px] flex flex-col justify-between overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white/70 mb-1 text-center">
            PayFlow Gateway
          </p>

          <p className="text-lg font-medium text-white/90">Secure Payment</p>
        </div>

        {cardType && (
          <div className="uppercase text-sm font-semibold tracking-wide bg-white/10 px-3 py-1 rounded-full">
            {cardType}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          ₹{amount || "0"}
        </h2>

        <div className="w-14 h-14 rounded-2xl bg-[#e6d1ae] mb-7"></div>

        <p className="text-2xl md:text-3xl tracking-[4px] font-medium mb-7 break-all">
          {cardNumber || "XXXX XXXX XXXX XXXX"}
        </p>

        <div className="flex items-end justify-between gap-8 pr-2">
          <div className="min-w-0">
            <p className="text-xs text-white/70 mb-1 tracking-wide">
              CARD HOLDER
            </p>

            <p className="text-lg uppercase truncate">
              {cardHolder || "YOUR NAME"}
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="text-xs text-white/70 mb-1 tracking-wide">EXPIRY</p>

            <p className="text-lg">{expiry || "MM/YY"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
