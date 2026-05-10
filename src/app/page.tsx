import PaymentForm from "@/components/payment/PaymentForm";
import TransactionHistory from "@/components/payment/TransactionHistory";

export default function HomePage() {

  return (
    <main className="min-h-screen bg-[#f6f4ef] py-10 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10 text-center">

          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-3">
            PayFlow Gateway
          </h1>

          <p className="text-neutral-500 text-lg">
            Secure and seamless payment experience
          </p>

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_0.9fr] gap-8 items-start">

          <div className="bg-white rounded-4xl border border-[#ebe6dc] p-6 md:p-8 shadow-sm">

            <TransactionHistory />

          </div>

          <div className="bg-white rounded-4xl border border-[#ebe6dc] p-6 md:p-8 shadow-sm">

            <PaymentForm />

          </div>

        </div>

      </div>

    </main>
  );
}