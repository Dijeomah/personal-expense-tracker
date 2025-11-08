<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
import { useFinanceStore } from '@/store/useFinanceStore'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const { totalIncome, totalExpense } = useFinanceStore()

const chartData = computed(() => ({
  labels: ['Total Income', 'Total Expenses', 'Net Balance'],
  datasets: [
    {
      label: 'Amount (NGN)',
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
      text: 'Summary: Income vs. Expense'
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          let label = context.dataset.label || '';
          if (label) {
            label += ': ';
          }
          if (context.parsed.y !== null) {
            label += new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(context.parsed.y);
          }
          return label;
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value) {
          return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(value);
        }
      }
    }
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-xl h-72">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>