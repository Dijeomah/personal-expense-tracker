<script setup>
import { ref, computed } from 'vue'
import { useFinanceStore } from '@/store/useFinanceStore'

const { categories, addTransaction } = useFinanceStore()

const amount = ref(0)
const date = ref(new Date().toISOString().substring(0, 10))
const category = ref(null)
const notes = ref('')
const type = ref('expense') // Default to expense

const filteredCategories = computed(() =>
    categories.value.filter(c => c.type === type.value)
)

const handleSubmit = () => {
  if (amount.value <= 0 || !category.value) return

  const newTransaction = {
    amount: parseFloat(amount.value),
    date: date.value,
    category: category.value,
    notes: notes.value,
    timestamp: Date.now(), // For sorting by creation time
  }
  addTransaction(newTransaction)

  // Reset form
  amount.value = 0
  notes.value = ''
  category.value = filteredCategories.value[0]?.id || null
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h3 class="text-xl font-semibold mb-4 text-gray-800">Record New Transaction</h3>
    <form @submit.prevent="handleSubmit" class="space-y-4">

      <div class="flex space-x-4">
        <label class="flex items-center cursor-pointer">
          <input type="radio" value="expense" v-model="type" class="form-radio text-red-600" />
          <span class="ml-2 font-medium text-red-600">Expense</span>
        </label>
        <label class="flex items-center cursor-pointer">
          <input type="radio" value="income" v-model="type" class="form-radio text-green-600" />
          <span class="ml-2 font-medium text-green-600">Income</span>
        </label>
      </div>

      <div>
        <label for="amount" class="block text-sm font-medium text-gray-700">Amount</label>
        <input
            type="number"
            id="amount"
            v-model.number="amount"
            required
            min="0.01"
            step="0.01"
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      <div>
        <label for="date" class="block text-sm font-medium text-gray-700">Date</label>
        <input
            type="date"
            id="date"
            v-model="date"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      <div>
        <label for="category" class="block text-sm font-medium text-gray-700">Category</label>
        <select
            id="category"
            v-model="category"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white"
        >
          <option :value="null" disabled>Select a category</option>
          <option
              v-for="cat in filteredCategories"
              :key="cat.id"
              :value="cat.id"
          >
            {{ cat.name }}
          </option>
        </select>
      </div>

      <div>
        <label for="notes" class="block text-sm font-medium text-gray-700">Notes (Optional)</label>
        <textarea
            id="notes"
            v-model="notes"
            rows="2"
            class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        ></textarea>
      </div>

      <button
          type="submit"
          class="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition duration-150"
          :class="type === 'income' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'"
      >
        Record {{ type === 'income' ? 'Income' : 'Expense' }}
      </button>
    </form>
  </div>
</template>