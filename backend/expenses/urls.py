
from django.urls import path

from .views import (
    ExpenseListCreateView,
    ExpenseDetailView,
    MonthlyBudgetListCreateView,
    MonthlyBudgetDetailView,
    DashboardSummaryView,
)

urlpatterns = [
    path('expenses/', ExpenseListCreateView.as_view(), name='expense-list-create'),
    path('expenses/<int:pk>/', ExpenseDetailView.as_view(), name='expense-detail'),

    path('budgets/', MonthlyBudgetListCreateView.as_view(), name='budget-list-create'),
    path('budgets/<int:pk>/', MonthlyBudgetDetailView.as_view(), name='budget-detail'),

    path('dashboard/', DashboardSummaryView.as_view(), name='dashboard-summary'),
]
