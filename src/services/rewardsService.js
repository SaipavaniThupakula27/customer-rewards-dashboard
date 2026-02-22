import { mockTransactions } from "../data/mockTransactions";

export const getTransactions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTransactions);
    }, 700);
  });
};