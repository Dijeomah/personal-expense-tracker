<script setup>
import { ref, computed } from 'vue'
import { useFinanceStore } from '@/store/useFinanceStore'
import { useCurrencyFormatter } from '@/composables/useCurrencyFormatter'
const { formatCurrency } = useCurrencyFormatter()


const { transactions, categories } = useFinanceStore()

// Filtering State
const filterCategory = ref('all')
const filterType = ref('all') // 'all', 'income', 'expense'

// Sorting State
const sortBy = ref('date') // 'date', 'amount', 'category'
const sortDirection = ref('desc') // 'asc', 'desc'

// Function to find category name
const getCategoryName = (id) => categories.value.find(c => c.id === id)?.name || 'Unknown'
const getCategoryType = (id) => categories.value.find(c => c.id === id)?.type || 'expense'

// 7. Transaction Management (Filtering & Sorting)
const filteredAndSortedTransactions = computed(() => {
  let filtered = transactions.value

  // 1. Filtering
  if (filterCategory.value !== 'all') {
    filtered = filtered.filter(t => t.category === parseInt(filterCategory.value))
  }
  if (filterType.value !== 'all') {
    const type = filterType.value;
    filtered = filtered.filter(t => getCategoryType(t.category) === type);
  }

  // 2. Sorting
  return filtered.sort((a, b) => {
    let aVal, bVal;

    switch (sortBy.value) {
      case 'amount':
        aVal = a.amount;
        bVal = b.amount;
        break;
      case 'category':
        aVal = getCategoryName(a.category).toLowerCase();
        bVal = getCategoryName(b.category).toLowerCase();
        break;
      case 'date':
      default:
        // Use date string for date sorting
        aVal = a.date;
        bVal = b.date;
        break;
    }

    // Comparison logic
    if (aVal < bVal) return sortDirection.value === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection.value === 'asc' ? 1 : -1;

    // Secondary sort by timestamp (creation time) for stability if primary keys are equal
    if (a.timestamp < b.timestamp) return -1;
    if (a.timestamp > b.timestamp) return 1;

    return 0
  })
})

// 9. CSV Exports Feature
const exportToCSV = () => {
  const headers = ["ID", "Date", "Amount", "Type", "Category", "Notes"];

  const csvRows = filteredAndSortedTransactions.value.map(t => {
    const type = getCategoryType(t.category);
    const categoryName = getCategoryName(t.category);

    return [
      t.id,
      t.date,
      t.amount,
      type,
      categoryName,
      `"${t.notes.replace(/"/g, '""')}"` // Escape double quotes in notes
    ].join(',');
  });

  // Combine headers and rows
  const csvContent = [headers.join(','), ...csvRows].join('\n');

  // Create a Blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'transactions.csv');
  link.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h3 class="text-xl font-semibold mb-4 text-gray-800">Transaction History</h3>

    <div class="mb-4 flex flex-wrap gap-4 items-center">

      <div>
        <label class="block text-sm font-medium text-gray-700">Type</label>
        <select v-model="filterType" class="mt-1 border border-gray-300 rounded-md p-2 text-sm bg-white">
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Category</label>
        <select v-model="filterCategory" class="mt-1 border border-gray-300 rounded-md p-2 text-sm bg-white">
          <option value="all">All Categories</option>
          <option
              v-for="cat in categories"
              :key="cat.id"
              :value="cat.id"
          >
            {{ cat.name }} ({{ cat.type }})
          </option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Sort By</label>
        <select v-model="sortBy" class="mt-1 border border-gray-300 rounded-md p-2 text-sm bg-white">
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="category">Category</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Direction</label>
        <select v-model="sortDirection" class="mt-1 border border-gray-300 rounded-md p-2 text-sm bg-white">
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <button
          @click="exportToCSV"
          class="mt-4 sm:mt-0 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md text-sm font-medium transition duration-150"
      >
        Export to CSV
      </button>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
        </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
        <tr v-if="filteredAndSortedTransactions.length === 0">
          <td colspan="4" class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
            No transactions found.
          </td>
        </tr>
        <tr v-for="t in filteredAndSortedTransactions" :key="t.id">
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ t.date }}</td>
          <td class="px-6 py-4 whitespace-nowrap">
              <span
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getCategoryType(t.category) === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
              >
                {{ getCategoryName(t.category) }}
              </span>
          </td>
          <td
              class="px-6 py-4 whitespace-nowrap text-sm font-medium"
              :class="getCategoryType(t.category) === 'income' ? 'text-green-600' : 'text-red-600'"
          >
            {{ getCategoryType(t.category) === 'income' ? '+' : '-' }}{{ formatCurrency(t.amount).replace('₦', '') }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">{{ t.notes }}</td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>