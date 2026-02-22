import { calculateRewardPoints } from "./rewardCalculator";

/* transactions per customer */

export const prepareRewardsData = (transactions) => {
  console.log("Preparing reward data...");
  debugger;

  const result = {};

  transactions.forEach((txn) => {
    const { customerId, customerName, amount, date } = txn;
    const month = new Date(date).toLocaleString("default", { month: "long" });

    const points = calculateRewardPoints(amount);

    if (!result[customerId]) {
      result[customerId] = {
        id: customerId,
        name: customerName,
        totalAmount: 0,
        totalRewardPoints: 0,
        monthly: {},
      };
    }

    result[customerId].totalAmount += amount;
    result[customerId].totalRewardPoints += points;

    if (!result[customerId].monthly[month]) {
      result[customerId].monthly[month] = 0;
    }

    result[customerId].monthly[month] += points;
  });

  return Object.values(result);
};