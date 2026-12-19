
from django.db.models import Sum, Count
from django.db.models.functions import TruncMonth
from django.utils import timezone
from decimal import Decimal
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics
from rest_framework.exceptions import ValidationError
from django.utils.dateparse import parse_date

from .models import Expense, MonthlyBudget
from .serializers import ExpenseSerializer, MonthlyBudgetSerializer


# Expense APIs

class ExpenseListCreateView(generics.ListCreateAPIView):
    serializer_class = ExpenseSerializer

    def get_queryset(self):
        queryset = Expense.objects.all()

        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(title__icontains=search.strip())

        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')

        parsed_start = None
        parsed_end = None

        if start_date:
            parsed_start = parse_date(start_date)
            if parsed_start is None:
                raise ValidationError({
                    'start_date': 'Invalid date. Use YYYY-MM-DD.'
                })
            queryset = queryset.filter(expense_date__gte=parsed_start)

        if end_date:
            parsed_end = parse_date(end_date)
            if parsed_end is None:
                raise ValidationError({
                    'end_date': 'Invalid date. Use YYYY-MM-DD.'
                })
            queryset = queryset.filter(expense_date__lte=parsed_end)

        if parsed_start and parsed_end and parsed_start > parsed_end:
            raise ValidationError({
                'date_range': 'Start date cannot be after end date.'
            })

        return queryset


class ExpenseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer


# Monthly Budget APIs

class MonthlyBudgetListCreateView(generics.ListCreateAPIView):
    queryset = MonthlyBudget.objects.all().order_by('-month')
    serializer_class = MonthlyBudgetSerializer


class MonthlyBudgetDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = MonthlyBudget.objects.all()
    serializer_class = MonthlyBudgetSerializer


class DashboardSummaryView(APIView):

    def get(self, request):
        # Get the selected month from query parameters.
        month = request.query_params.get('month')

        if month:
            parsed_month = parse_date(month)

            if parsed_month is None or parsed_month.day != 1:
                raise ValidationError({
                    'month': 'Use a valid month in YYYY-MM-01 format.'
                })
        else:
            today = timezone.localdate()
            parsed_month = today.replace(day=1)

        # Calculate the first and last day of the selected month.
        if parsed_month.month == 12:
            next_month = parsed_month.replace(
                year=parsed_month.year + 1,
                month=1
            )
        else:
            next_month = parsed_month.replace(
                month=parsed_month.month + 1
            )

        expenses = Expense.objects.filter(
            expense_date__gte=parsed_month,
            expense_date__lt=next_month
        )

        # Total amount and expense count.
        summary = expenses.aggregate(
            total_spent=Sum('amount'),
            total_expenses=Count('id')
        )

        total_spent = summary['total_spent'] or Decimal('0.00')
        total_count = summary['total_expenses']

        # Category-wise spending.
        category_totals = expenses.values('category').annotate(
            total=Sum('amount')
        ).order_by('-total')

        category_data = [
            {
                'category': item['category'],
                'total': item['total']
            }
            for item in category_totals
        ]

        # Highest-spending category.
        highest_category = (
            category_data[0]['category'] if category_data else None
        )

        # Get the monthly budget.
        budget = MonthlyBudget.objects.filter(
            month=parsed_month
        ).first()

        budget_amount = (
            budget.amount if budget else Decimal('0.00')
        )

        remaining_budget = budget_amount - total_spent

        return Response({
            'month': parsed_month,
            'total_spent': total_spent,
            'total_expenses': total_count,
            'category_totals': category_data,
            'highest_spending_category': highest_category,
            'monthly_budget': budget_amount,
            'remaining_budget': remaining_budget,
            'budget_exceeded': total_spent > budget_amount
                if budget else False,
            'exceeded_amount': max(
                total_spent - budget_amount,
                Decimal('0.00')
            ) if budget else Decimal('0.00')
        })

