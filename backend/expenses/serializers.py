
from rest_framework import serializers
from decimal import Decimal
from .models import Expense, MonthlyBudget


class ExpenseSerializer(serializers.ModelSerializer):

    class Meta:
        model = Expense

        fields = [
            'id',
            'title',
            'amount',
            'category',
            'expense_date',
            'description',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]

    def validate_title(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Expense title cannot be empty."
            )

        return value

    def validate_amount(self, value):

        if value <= Decimal('0'):
            raise serializers.ValidationError(
                "Expense amount must be greater than zero."
            )

        return value

    def validate_category(self, value):

        valid_categories = [
            'Food',
            'Travel',
            'Shopping',
            'Bills',
            'Entertainment',
            'Others'
        ]

        if value not in valid_categories:
            raise serializers.ValidationError(
                "Please select a valid expense category."
            )

        return value


class MonthlyBudgetSerializer(serializers.ModelSerializer):

    class Meta:
        model = MonthlyBudget

        fields = [
            'id',
            'month',
            'amount',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]

    def validate_amount(self, value):

        if value <= Decimal('0'):
            raise serializers.ValidationError(
                "Budget amount must be greater than zero."
            )

        return value

    def validate_month(self, value):

        if value.day != 1:
            raise serializers.ValidationError(
                "Budget month must be the first day of a month."
            )

        return value
