"use client";

import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  RootState,
  setStatus,
  setRetryCount,
  setMessage,
  addTransaction,
} from "@/store/paymentStore";

import { formatCardNumber } from "@/utils/formatCard";

import {
  validateCardNumber,
  validateExpiry,
  validateCVV,
  validateAmount,
  detectCardType,
} from "@/utils/validateCard";

import { makePayment } from "@/utils/paymentApi";

import StatusScreen from "./StatusScreen";
import CardPreview from "./CardPreview";

export default function PaymentForm() {
  const dispatch = useDispatch();

  const status = useSelector((state: RootState) => state.payment.status);

  const retryCount = useSelector(
    (state: RootState) => state.payment.retryCount,
  );

  const [cardHolder, setCardHolder] = useState("");

  const [cardNumber, setCardNumber] = useState("");

  const [expiry, setExpiry] = useState("");

  const [cvv, setCvv] = useState("");

  const [amount, setAmount] = useState("");

  const [currency, setCurrency] = useState("INR");
  const [transactionId] = useState(crypto.randomUUID());

  const [errors, setErrors] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    amount: "",
  });

  const cardType = detectCardType(cardNumber);

  const isValid =
    cardHolder.length > 2 &&
    validateCardNumber(cardNumber) &&
    validateExpiry(expiry) &&
    validateCVV(cvv, cardType) &&
    validateAmount(amount);

  const validateFields = () => {
    const newErrors = {
      cardHolder: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      amount: "",
    };

    if (cardHolder.length < 3) {
      newErrors.cardHolder = "Enter valid card holder name";
    }

    if (!validateCardNumber(cardNumber)) {
      newErrors.cardNumber = "Invalid card number";
    }

    if (!validateExpiry(expiry)) {
      newErrors.expiry = "Invalid expiry date";
    }

    if (!validateCVV(cvv, cardType)) {
      newErrors.cvv =
        cardType === "amex"
          ? "Amex CVV must be 4 digits"
          : "CVV must be 3 digits";
    }

    if (!validateAmount(amount)) {
      newErrors.amount = "Enter valid amount";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status === "processing") {
      return;
    }
    if (!validateFields()) {
      return;
    }

    if (retryCount >= 3) {
      return;
    }

    dispatch(setStatus("processing"));

    const response = await makePayment({
      cardHolder,
      cardNumber,
      expiry,
      cvv,
      amount,
      currency,
      transactionId,
    });

    if (response.status === "success") {
      setCardHolder("");
      setCardNumber("");
      setExpiry("");
      setCvv("");
      setAmount("");
      setCurrency("INR");

      setErrors({
        cardHolder: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
        amount: "",
      });
    }

    dispatch(setStatus(response.status));
    if (response.status === "success") {
      dispatch(setRetryCount(0));
    }
    dispatch(setMessage(response.message));

    if (response.status !== "success") {
      dispatch(setRetryCount(retryCount + 1));
    }

    dispatch(
      addTransaction({
        id: transactionId,
        amount,
        currency,
        status: response.status,
        timestamp: new Date().toLocaleString(),
        reason: response.message,
        attempts: retryCount + 1,
      }),
    );
  };

  return (
    <div>
      <div className="mb-10">
        <h2 className="text-3xl font-semibold text-neutral-900 mb-3">
          Pay with card
        </h2>

        <p className="text-neutral-500 mb-8">Complete your payment securely</p>
      </div>

      <div className="mb-10">
        <CardPreview
          cardHolder={cardHolder}
          cardNumber={cardNumber}
          expiry={expiry}
          cardType={cardType}
          amount={amount}
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        <div>
          <label className="block mb-3 text-sm font-medium text-neutral-700">
            Card Holder Name
          </label>

          <input
            type="text"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value)}
            aria-invalid={!!errors.cardHolder}
            aria-describedby="card-holder-error"
            className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
          />

          {errors.cardHolder && (
            <p id="card-holder-error" className="text-red-500 text-sm mt-1">
              {errors.cardHolder}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-3 text-sm font-medium text-neutral-700">
            Card Number
          </label>

          <div className="relative">
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              aria-invalid={!!errors.cardNumber}
              aria-describedby="card-number-error"
              className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
            />

            {errors.cardNumber && (
              <p id="card-number-error" className="text-red-500 text-sm mt-1">
                {errors.cardNumber}
              </p>
            )}

            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {cardType === "visa" && (
                <span className="text-blue-600 font-semibold text-sm">
                  VISA
                </span>
              )}

              {cardType === "mastercard" && (
                <span className="text-red-500 font-semibold text-sm">
                  MASTERCARD
                </span>
              )}

              {cardType === "amex" && (
                <span className="text-sky-500 font-semibold text-sm">AMEX</span>
              )}

              {cardType === "rupay" && (
                <span className="text-green-600 font-semibold text-sm">
                  RUPAY
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-3 text-sm font-medium text-neutral-700">
              Expiry
            </label>

            <input
              type="text"
              value={expiry}
              onChange={(e) => {
                let value = e.target.value.replace(/\D/g, "");

                if (value.length >= 3) {
                  value = value.slice(0, 2) + "/" + value.slice(2, 4);
                }

                setExpiry(value);
              }}
              aria-invalid={!!errors.expiry}
              aria-describedby="expiry-error"
              className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
            />

            {errors.expiry && (
              <p id="expiry-error" className="text-red-500 text-sm mt-1">
                {errors.expiry}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-3 text-sm font-medium text-neutral-700">
              CVV
            </label>

            <input
              type="password"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              aria-invalid={!!errors.cvv}
              aria-describedby="cvv-error"
              className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
            />

            {errors.cvv && (
              <p id="cvv-error" className="text-red-500 text-sm mt-1">
                {errors.cvv}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-3 text-sm font-medium text-neutral-700">
              Amount
            </label>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={!!errors.amount}
              aria-describedby="amount-error"
              className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
            />

            {errors.amount && (
              <p id="amount-error" className="text-red-500 text-sm mt-1">
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-3 text-sm font-medium text-neutral-700">
              Currency
            </label>

            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full h-[56px] px-4 rounded-2xl border border-[#ded7cc] bg-[#fcfbf8] text-neutral-900 outline-none transition focus:border-[#4b9b8e] focus:ring-4 focus:ring-[#4b9b8e]/10"
            >
              <option>INR</option>

              <option>USD</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-neutral-500">
          <p>Attempt {retryCount + 1} of 3</p>

          <p>{status === "processing" ? "Processing payment..." : ""}</p>
        </div>

        <button
          type="submit"
          // disabled={!isValid || status === "processing" || retryCount >= 3}
          className="w-full h-[58px] rounded-2xl bg-[#4b9b8e] hover:bg-[#438b7f] text-white text-lg font-semibold transition"
        >
          {status === "processing"
            ? "Processing..."
            : retryCount > 0
              ? "Retry Payment"
              : "Pay Securely"}
        </button>
      </form>

      <StatusScreen
        status={status}
        message={
          status === "success"
            ? "Payment completed successfully"
            : status === "failed"
              ? "Payment failed"
              : status === "timeout"
                ? "Request timed out"
                : ""
        }
      />
    </div>
  );
}
