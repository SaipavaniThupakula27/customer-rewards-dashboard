// Calculates reward points based on business rule:
// - No points for amount <= 50
// - 1 point per $ between 50 and 100
// - 2 points per $ above 100

export const calculateRewardPoints = (amount) => {
  console.log("Calculating reward for amount:", amount);
  debugger;

  if (amount <= 50) return 0;

  if (amount <= 100) {
    return 1;
  }

  const rewardPoints= Math.floor(amount/50);
  console.log("Calculated reward points", rewardPoints);
  return rewardPoints
};