import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

export type PaymentStatus =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "timeout";

export interface Transaction {
  id: string;
  amount: string;
  currency: string;
  status: PaymentStatus;
  timestamp: string;
  reason?: string;
  attempts: number;
}

interface PaymentState {
  status: PaymentStatus;

  transactions: Transaction[];

  retryCount: number;

  selectedTransaction: Transaction | null;

  message: string;
}

const initialTransactions =
  typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("transactions") || "[]")
    : [];

const initialState: PaymentState = {
  status: "idle",

  transactions: initialTransactions,

  retryCount: 0,

  selectedTransaction: null,

  message: "",
};

const paymentSlice = createSlice({
  name: "payment",

  initialState,

  reducers: {
    setStatus: (state, action: PayloadAction<PaymentStatus>) => {
      state.status = action.payload;
    },

    setRetryCount: (state, action: PayloadAction<number>) => {
      state.retryCount = action.payload;
    },

    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },

    addTransaction: (state, action: PayloadAction<Transaction>) => {
      const existing = state.transactions.find(
        (item) => item.id === action.payload.id,
      );

      if (existing) {
        existing.status = action.payload.status;

        existing.timestamp = action.payload.timestamp;

        existing.reason = action.payload.reason;

        existing.attempts = action.payload.attempts;
      } else {
        state.transactions.unshift(action.payload);
      }

      if (typeof window !== "undefined") {
        localStorage.setItem(
          "transactions",
          JSON.stringify(state.transactions),
        );
      }
    },

    incrementRetry: (state) => {
      state.retryCount += 1;
    },

    resetRetry: (state) => {
      state.retryCount = 0;
    },

    selectTransaction: (state, action: PayloadAction<Transaction>) => {
      state.selectedTransaction = action.payload;
    },
  },
});

export const {
  setStatus,
  setRetryCount,
  setMessage,
  addTransaction,
  incrementRetry,
  resetRetry,
  selectTransaction,
} = paymentSlice.actions;

export const store = configureStore({
  reducer: {
    payment: paymentSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
