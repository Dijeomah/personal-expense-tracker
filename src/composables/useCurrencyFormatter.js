/**
 * Provides a reusable function for formatting numbers as Nigerian Naira.
 * @returns { function(number): string } The currency formatting function.
 */
export function useCurrencyFormatter() {

    /**
     * Formats a number into Nigerian Naira currency string with commas.
     * @param {number} amount The numeric value to format.
     * @returns {string} The formatted currency string (e.g., "₦5,000,000.00").
     */
    const formatCurrency = (amount) => {
        // Use 'en-NG' (Nigerian locale) for comma separation and the 'NGN' currency code.
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    return {
        formatCurrency
    };
}