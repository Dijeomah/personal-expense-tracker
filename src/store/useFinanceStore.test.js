import { beforeEach, describe, it, expect, vi } from 'vitest'
import { useFinanceStore } from './useFinanceStore'

// Mocking localStorage
const localStorageMock = (function() {
    let store = {};
    return {
        getItem: vi.fn(key => store[key] || null),
        setItem: vi.fn((key, value) => { store[key] = value.toString() }),
        clear: vi.fn(() => { store = {} }),
        removeItem: vi.fn(key => { delete store[key] }),
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
    writable: true,
});


describe('useFinanceStore', () => {

    let store;

    beforeEach(() => {
        vi.useFakeTimers();

        // Clear the mock history and store state
        localStorageMock.clear();
        localStorageMock.getItem.mockClear();
        localStorageMock.setItem.mockClear();

        store = useFinanceStore();
    });

    it('should initialize with default categories when localStorage is empty', () => {
        expect(store.categories.value.length).toBe(5);
        expect(store.transactions.value.length).toBe(0);
        expect(localStorageMock.getItem).toHaveBeenCalledTimes(2);
    });

    it('should add a new income transaction and track persistence', async () => {
        const incomeTransaction = {
            amount: 1000,
            date: '2025-11-08',
            category: 1,
            notes: 'Monthly pay',
        };

        store.addTransaction(incomeTransaction);

        await new Promise(resolve => resolve());

        expect(store.transactions.value.length).toBe(1);
        expect(store.totalIncome.value).toBe(1000);

        // Verify persistence (setItem should have been called now)
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'financeTransactions',
            expect.stringContaining('"amount":1000')
        );
    });

    it('should add a new expense transaction and track persistence', () => {
        const expenseTransaction = {
            amount: 50,
            date: '2025-11-08',
            category: 2,
            notes: 'Weekly shop',
        };

        store.addTransaction(expenseTransaction);

        // Advance timers for clean testing, even though the assertion is on state, not persistence
        vi.runOnlyPendingTimers();

        expect(store.transactions.value.length).toBe(1);
        expect(store.totalExpense.value).toBe(50);
    });

    it('should calculate net balance correctly with multiple transactions', () => {
        // Income
        store.addTransaction({ amount: 2000, date: '2025-10-31', category: 1, notes: 'Paycheck' });
        // Expense
        store.addTransaction({ amount: 300, date: '2025-11-08', category: 2, notes: 'Rent' });

        const netBalance = store.totalIncome.value - store.totalExpense.value;
        expect(netBalance).toBe(1700);
        expect(store.transactions.value.length).toBe(2);
    });

    it('should allow adding custom categories and track persistence', async () => {
        const newCategory = { name: 'Side Gig', type: 'income' };

        store.addCategory(newCategory);

        await new Promise(resolve => resolve());

        expect(store.categories.value.length).toBe(6);

        // Verify persistence (setItem should have been called now)
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'financeCategories',
            expect.stringContaining('"name":"Side Gig","type":"income"')
        );
    });
});