# Personal Expense Tracker

A comprehensive application for tracking personal finances, enabling users to monitor and analyze their income and expenses with categorization and filtering options.

## Features

* **Input Forms:** Easily record income and expenses with fields for amount, date, category, and optional notes.
* **Detailed Categorization:** Create custom income and expense tracking categories.
* **Transaction Management:** Sort and filter transactions by date, category, and amount.
* **Data Persistence:** Records are saved locally in the browser's storage (`localStorage`) to persist across sessions.
* **Responsive Design:** Optimized for usability on various device sizes using **Tailwind CSS**.
* **Visual Charts (Optional):** A summary bar chart visualizes total income vs. total expenses (**Chart.js/Vue-Chartjs**).
* **CSV Export (Optional):** Export the transaction list as a CSV file.

## Tech Stack

* **Framework:** Vue 3 (Composition API with `<script setup>`)
* **Styling:** Tailwind CSS
* **Charting:** Chart.js with `vue-chartjs`
* **Build Tool:** Vite
* **Data Storage:** Browser `localStorage`

## Setup and Installation

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (which includes npm) installed.

### 2. Clone the Repository

```bash
git clone https://github.com/Dijeomah/personal-expense-tracker
cd personal-expense-tracker