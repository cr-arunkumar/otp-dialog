export const isValidDigit = (digit?: string) => {
  if (!digit) return true;
  const numericDigit = parseInt(digit, 10);
  return (
    typeof numericDigit === "number" && numericDigit >= 0 && numericDigit <= 9
  );
};
