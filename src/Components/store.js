import { combineReducers, createStore } from "redux";

// --- Get existing transactions from localStorage ---
const persistedDeposits = JSON.parse(localStorage.getItem("deposits")) || [];
const persistedWithdraws = JSON.parse(localStorage.getItem("withdraws")) || [];

// --- Deposit Reducer ---
const depositReducer = (state = persistedDeposits, action) => {
  if (action.type === "deposit") {
    return [...state, action.payload]; // append new deposit
  }
  return state;
};

// --- Withdraw Reducer ---
const withdrawReducer = (state = persistedWithdraws, action) => {
  if (action.type === "withdraw") {
    return [...state, action.payload]; // append new withdrawal
  }
  return state;
};

// --- Combine Reducers ---
const rootReducer = combineReducers({
  deposit: depositReducer,
  withdraw: withdrawReducer,
});

// --- Create Store ---
const store = createStore(rootReducer);

// --- Subscribe to store updates ---
store.subscribe(() => {
  const state = store.getState();
  // Save full arrays to localStorage
  localStorage.setItem("deposits", JSON.stringify(state.deposit));
  localStorage.setItem("withdraws", JSON.stringify(state.withdraw));
});

export default store;
