<script setup>
import TransactionForm from '@/components/TransactionForm.vue'
import TransactionList from '@/components/TransactionList.vue'
import CategoryManagement from '@/components/CategoryManagement.vue'
import ChartComponent from '@/components/ChartComponent.vue'
import { useFinanceStore } from '@/store/useFinanceStore'

const { totalIncome, totalExpense } = useFinanceStore()
</script>

<template>
  <main class="min-h-screen bg-gray-100 p-4 md:p-8">
    <h1 class="text-3xl font-bold mb-6 text-gray-800"> Personal Finance Tracker</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="bg-green-100 p-4 rounded-lg shadow-md text-center">
        <p class="text-sm font-medium text-green-800">Total Income</p>
        <p class="text-2xl font-bold text-green-600">${{ totalIncome.toFixed(2) }}</p>
      </div>
      <div class="bg-red-100 p-4 rounded-lg shadow-md text-center">
        <p class="text-sm font-medium text-red-800">Total Expenses</p>
        <p class="text-2xl font-bold text-red-600">${{ totalExpense.toFixed(2) }}</p>
      </div>
      <div
          class="p-4 rounded-lg shadow-md text-center"
          :class="{'bg-blue-100': (totalIncome - totalExpense) >= 0, 'bg-yellow-100': (totalIncome - totalExpense) < 0}"
      >
        <p class="text-sm font-medium text-gray-800">Net Balance</p>
        <p
            class="text-2xl font-bold"
            :class="{'text-blue-600': (totalIncome - totalExpense) >= 0, 'text-yellow-800': (totalIncome - totalExpense) < 0}"
        >
          ${{ (totalIncome - totalExpense).toFixed(2) }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <div class="lg:col-span-1 space-y-6">
        <TransactionForm />
        <CategoryManagement />
        <ChartComponent />
      </div>

      <div class="lg:col-span-2">
        <TransactionList />
      </div>
    </div>
  </main>
</template>