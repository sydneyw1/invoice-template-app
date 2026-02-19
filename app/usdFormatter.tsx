"use client";
export const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2, // This suffices for whole numbers, but will
  maximumFractionDigits: 2, // Causes 2500.99 to be printed as $2,501
});
