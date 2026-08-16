// src/utils/formatCurrency.js
/**
 * Format number as Indian Rupees currency
 * @param {number} amount - Amount to format
 * @param {boolean} showSymbol - Whether to show ₹ symbol
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, showSymbol = true) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return showSymbol ? '₹0.00' : '0.00';
  }

  const formatted = Number(amount).toFixed(2);
  const [rupees, paise] = formatted.split('.');
  
  // Indian number formatting (lakhs/crores)
  const lastThree = rupees.substring(rupees.length - 3);
  const otherNumbers = rupees.substring(0, rupees.length - 3);
  const formattedRupees = otherNumbers !== '' 
    ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
    : lastThree;

  return showSymbol ? `₹${formattedRupees}.${paise}` : `${formattedRupees}.${paise}`;
};

/**
 * Calculate GST amounts
 * @param {number} amount - Base amount
 * @param {number} gstRate - GST percentage (default 5%)
 * @returns {object} Object with base, cgst, sgst, total
 */
export const calculateGST = (amount, gstRate = 5) => {
  const base = Number(amount);
  const gstAmount = (base * gstRate) / 100;
  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;
  const total = base + gstAmount;

  return {
    base: Number(base.toFixed(2)),
    cgst: Number(cgst.toFixed(2)),
    sgst: Number(sgst.toFixed(2)),
    gstAmount: Number(gstAmount.toFixed(2)),
    total: Number(total.toFixed(2))
  };
};

/**
 * Calculate discount
 * @param {number} amount - Original amount
 * @param {number} discount - Discount percentage or fixed amount
 * @param {boolean} isPercentage - Whether discount is percentage
 * @returns {object} Object with original, discount, final
 */
export const calculateDiscount = (amount, discount, isPercentage = true) => {
  const original = Number(amount);
  const discountValue = isPercentage 
    ? (original * discount) / 100 
    : discount;
  const final = original - discountValue;

  return {
    original: Number(original.toFixed(2)),
    discount: Number(discountValue.toFixed(2)),
    final: Number(final.toFixed(2))
  };
};