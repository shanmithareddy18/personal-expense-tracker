
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getExpenses = () => API.get("expenses/");
export const addExpense = (expense) => API.post("expenses/", expense);

export const updateExpense = (id, expense) =>
  API.put(`expenses/${id}/`, expense);

export const deleteExpense = (id) => API.delete(`expenses/${id}/`);

export const getBudgets = () => API.get("budgets/");
export const addBudget = (budget) => API.post("budgets/", budget);

export const updateBudget = (id, budget) =>
  API.put(`budgets/${id}/`, budget);

export const getDashboard = (month) =>
  API.get(`dashboard/?month=${month}`);

export default API;
