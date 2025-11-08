<script setup>
import { ref } from 'vue'
import { useFinanceStore } from '@/store/useFinanceStore'

const { categories, addCategory } = useFinanceStore()

const newCategoryName = ref('')
const newCategoryType = ref('expense') // Default to expense

const handleAddCategory = () => {
  if (!newCategoryName.value.trim()) return

  addCategory({
    name: newCategoryName.value.trim(),
    type: newCategoryType.value,
  })

  newCategoryName.value = ''
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h3 class="text-xl font-semibold mb-4 text-gray-800">Manage Categories</h3>

    <div class="mb-6 border-b pb-4">
      <h4 class="font-medium mb-2">Add New</h4>
      <form @submit.prevent="handleAddCategory" class="flex space-x-2">
        <input
            type="text"
            v-model="newCategoryName"
            placeholder="Category Name"
            required
            class="flex-grow border border-gray-300 rounded-md shadow-sm p-2 text-sm"
        />
        <select
            v-model="newCategoryType"
            class="border border-gray-300 rounded-md shadow-sm p-2 text-sm bg-white"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button
            type="submit"
            class="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-medium"
        >
          Add
        </button>
      </form>
    </div>

    <div>
      <h4 class="font-medium mb-2">Existing Categories</h4>
      <ul class="space-y-2 max-h-48 overflow-y-auto pr-2">
        <li
            v-for="cat in categories"
            :key="cat.id"
            class="flex justify-between items-center p-2 rounded-md"
            :class="cat.type === 'income' ? 'bg-green-50' : 'bg-red-50'"
        >
          <span class="text-sm font-medium text-gray-800">{{ cat.name }}</span>
          <span
              class="text-xs font-semibold px-2 py-0.5 rounded-full"
              :class="cat.type === 'income' ? 'text-green-800 bg-green-200' : 'text-red-800 bg-red-200'"
          >
            {{ cat.type.charAt(0).toUpperCase() + cat.type.slice(1) }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>