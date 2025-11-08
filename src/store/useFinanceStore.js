import { ref, computed, watch } from 'vue'

const CATEGORIES_KEY = 'financeCategories'
const TRANSACTIONS_KEY = 'financeTransactions'

const defaultCategories = [
    { id: 1, name: 'Salary', type: 'income' },
    { id: 2, name: 'Groceries', type: 'expense' },
    { id: 3, name: 'Rent', type: 'expense' },
    { id: 4, name: 'Utilities', type: 'expense' },
    { id: 5, name: 'Investment', type: 'income' },
]

export function useFinanceStore() {

    // This ensures a fresh state (new refs) for every test/component instance.
    const initialCategories = JSON.parse(localStorage.getItem(CATEGORIES_KEY)) || defaultCategories
    const initialTransactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY)) || []

    const categories = ref(initialCategories)
    const transactions = ref(initialTransactions)

    watch(categories, (newCategories) => {
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(newCategories))
    }, { deep: true })

    watch(transactions, (newTransactions) => {
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(newTransactions))
    }, { deep: true })

    // --- actions and getters ---
    const addTransaction = (transaction) => {
        // Simple ID generation
        const newId = transactions.value.length ? Math.max(...transactions.value.map(t => t.id)) + 1 : 1;
        transactions.value.push({ id: newId, ...transaction })
    }

    const addCategory = (category) => {
        const newId = categories.value.length ? Math.max(...categories.value.map(c => c.id)) + 1 : 1;
        categories.value.push({ id: newId, ...category })
    }

    const totalIncome = computed(() =>
        transactions.value
            .filter(t => categories.value.find(c => c.id === t.category)?.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0)
    )

    const totalExpense = computed(() =>
        transactions.value
            .filter(t => categories.value.find(c => c.id === t.category)?.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0)
    )

    return {
        categories,
        transactions,
        addTransaction,
        addCategory,
        totalIncome,
        totalExpense,
    }
}