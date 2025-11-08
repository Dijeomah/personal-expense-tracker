import { beforeEach, describe, it, expect, vi } from 'vitest'

// 1. Mock the localStorage object
const localStorageMock = (function() {
    let store = {};
    return {
        getItem: vi.fn(key => store[key] || null),
        setItem: vi.fn((key, value) => { store[key] = value.toString() }),
        clear: vi.fn(() => { store = {} }),
        removeItem: vi.fn(key => { delete store[key] }),
    };
})();

// Apply the mock to the global window object
Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
    writable: true, // Needed for JSDOM compatibility
});


// We declare a variable to hold the store instance
let useFinanceStore;
let store;

describe('useFinanceStore', () => {

    beforeEach(async () => {
        // 2. ISOLATION STEP: Reset the module registry to ensure a clean import of the store
        // This forces Vue to re-run the store setup logic (and the watchers) every time.
        vi.resetModules();

        // Dynamically import the store after resetting modules
        const module = await import('./useFinanceStore');
        useFinanceStore = module.useFinanceStore;
        store = useFinanceStore();

        // Reset the mock store and localStorage calls before each test
        localStorageMock.clear();
        localStorageMock.getItem.mockClear();
        localStorageMock.setItem.mockClear();

        // Ensure the initial calls from store setup (loading transactions/categories) are cleared
        // so we can test persistence calls accurately later.
        // Note: The store will have its default data now, but mock history is clean.
    });

    it('should initialize with default categories when localStorage is empty', () => {
        // Since we reset the store module above, it runs the initialization logic.
        // By default, the store uses the hardcoded defaults if getItem returns null.
        // We check the state values directly.

        expect(store.categories.value.length).toBe(5); // Default categories count
        expect(store.transactions.value.length).toBe(0);

        // Check that localStorage was attempted to be read 2 times during initialization
        // Since the actual store import happens inside beforeEach, this assertion works.
        expect(localStorageMock.getItem).toHaveBeenCalledTimes(2);
    });

    it('should add a new income transaction and track persistence', () => {
        // The default store has category ID 1 as 'Salary' (income)
        const incomeTransaction = {
            amount: 1000,
            date: '2025-01-01',
            category: 1, // Salary (income)
            notes: 'Monthly pay',
        };

        store.addTransaction(incomeTransaction);

        expect(store.transactions.value.length).toBe(1);
        expect(store.totalIncome.value).toBe(1000);
        expect(store.totalExpense.value).toBe(0);

        // Verify persistence: Check if setItem was called with the new transaction list
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'financeTransactions',
            expect.stringContaining('"amount":1000')
        );
    });

    it('should add a new expense transaction and track persistence', () => {
        // The default store has category ID 2 as 'Groceries' (expense)
        const expenseTransaction = {
            amount: 50,
            date: '2025-01-02',
            category: 2, // Groceries (expense)
            notes: 'Weekly shop',
        };

        store.addTransaction(expenseTransaction);

        expect(store.transactions.value.length).toBe(1);
        expect(store.totalExpense.value).toBe(50);
        expect(store.totalIncome.value).toBe(0);
    });

    it('should calculate net balance correctly with multiple transactions', () => {
        // Income
        store.addTransaction({ amount: 2000, date: '2025-01-01', category: 1, notes: 'Paycheck' }); // Cat 1 = income
        // Expense
        store.addTransaction({ amount: 300, date: '2025-01-02', category: 2, notes: 'Rent' }); // Cat 2 = expense

        // Net Balance should be 2000 - 300 = 1700
        const netBalance = store.totalIncome.value - store.totalExpense.value;
        expect(netBalance).toBe(1700);
        expect(store.transactions.value.length).toBe(2);
    });

    it('should allow adding custom categories and track persistence', () => {
        const newCategory = { name: 'Side Gig', type: 'income' };

        store.addCategory(newCategory);

        const categoryCount = store.categories.value.length;
        expect(categoryCount).toBe(6); // 5 defaults + 1 new
        expect(store.categories.value[categoryCount - 1].name).toBe('Side Gig');

        // Verify persistence
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'financeCategories',
            expect.stringContaining('"name":"Side Gig","type":"income"')
        );
    });
});