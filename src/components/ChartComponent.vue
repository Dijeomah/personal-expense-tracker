<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
import { useFinanceStore } from '@/store/useFinanceStore'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const { totalIncome, totalExpense } = useFinanceStore()

const chartData = computed(() => ({
  labels: ['Income', 'Expenses', 'Net Balance'],
  datasets: [
    {
      label: 'Amount ($)',
      backgroundColor: ['#10B981', '#EF4444', '#3B82F6'], // Green, Red, Blue
      data: [totalIncome.value, totalExpense.value, totalIncome.value - totalExpense.value]
    }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    title: {
      display: true,
      text: 'Income vs. Expense Summary'
    }
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md h-80">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>