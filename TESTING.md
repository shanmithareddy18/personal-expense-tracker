# Expense Tracker – Testing Documentation

## 1. Testing Overview

The Personal Expense Tracker application was tested manually to verify its functionality, input validation, business logic, dashboard calculations, and optional enhancements.

**Testing Type:** Manual Testing

**Technologies Tested:**
- Frontend: React.js
- Backend: Django REST Framework
- Database: MySQL
- API Testing: Postman

## 2. Core Test Scenarios

| Test ID | Scenario | Input / Action Performed | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Add a valid expense | Enter title, amount, category, and date, then save. | Expense should be saved successfully and displayed on the dashboard. | Expense was saved and displayed correctly. | PASS |
| TC02 | Validate zero amount | Enter amount as 0 and submit. | Application should reject the amount. | Validation message displayed: value must be greater than 0.01. | PASS |
| TC03 | Validate negative amount | Enter amount as -100 and submit. | Application should reject the amount. | Application rejected the invalid amount. | PASS |
| TC04 | Validate empty title | Leave the title field empty and submit. | Application should prevent submission. | Browser displayed a required-field validation message. | PASS |
| TC05 | Prevent future expense dates | Try selecting a future date. | Future dates should not be selectable. | Date picker prevented selection of future dates. | PASS |
| TC06 | Edit an expense | Change an existing expense amount from ₹250 to ₹300. | Existing expense should be updated without creating a duplicate. | Expense updated successfully; transaction count remained unchanged. | PASS |
| TC07 | Delete an expense | Delete an existing expense and confirm. | Expense should be removed and dashboard totals recalculated. | Expense was deleted and dashboard totals updated correctly. | PASS |
| TC08 | Search expenses | Search using an expense title such as Lunch. | Only matching expenses should be displayed. | Matching expense was displayed correctly. | PASS |
| TC09 | Filter by category | Select Food from the category dropdown. | Only Food expenses should be displayed. | Expenses belonging to Food were displayed correctly. | PASS |
| TC10 | Filter by date range | Select a start date and end date. | Only expenses within the selected date range should appear. | Matching expenses were displayed correctly. | PASS |
| TC11 | Monthly budget management | Set different budgets for December 2026 and January 2027. | Each month should retain its own budget. | Both monthly budgets were saved and displayed correctly. | PASS |
| TC12 | Budget exceeded validation | Add expenses until total spending exceeds the monthly budget. | Application should display an exceeded-budget warning and correct exceeded amount. | Warning and exceeded amount were displayed correctly. | PASS |
| TC13 | Responsive layout | Open the application using Chrome mobile device emulation. | Dashboard and forms should fit mobile screen dimensions. | Mobile layout displayed correctly. | PASS |

## 3. Optional Enhancement Test Scenarios

| Test ID | Scenario | Input / Action Performed | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC14 | Export expenses to CSV | Click the Export CSV button. | CSV file should download successfully. | CSV file downloaded successfully. | PASS |
| TC15 | Export filtered expenses | Apply search or category filters and export CSV. | Only filtered expenses should be included in the CSV file. | Filtered expenses were exported correctly. | PASS |
| TC16 | Sort expenses by amount (Low to High) | Select Amount: Low to High. | Expenses should appear in ascending amount order. | Expenses were sorted correctly. | PASS |
| TC17 | Sort expenses by amount (High to Low) | Select Amount: High to Low. | Expenses should appear in descending amount order. | Verify during final testing. | PENDING |
| TC18 | Enable Dark Mode | Select Dark Mode from the sidebar. | Dashboard should switch to dark theme. | Dark theme displayed correctly. | PASS |
| TC19 | Add Expense in Dark Mode | Open the Add Expense page while Dark Mode is enabled. | Add Expense form should display in dark theme. | Dark theme displayed correctly. | PASS |
| TC20 | Edit Expense in Dark Mode | Open the Edit Expense page while Dark Mode is enabled. | Edit Expense form should display in dark theme. | Dark theme displayed correctly. | PASS |
| TC21 | Theme persistence | Refresh the application while Dark Mode is enabled. | Previously selected theme should remain active. | Verify during final testing. | PENDING |
| TC22 | Switch to Light Mode | Disable Dark Mode using the sidebar toggle. | Application pages should return to light theme. | Verify during final testing. | PENDING |

## 4. Testing Summary

**Core Functionality:**
- Total test cases: 13
- Passed: 13
- Failed: 0

**Optional Enhancements:**
- Total test cases: 9
- Passed: 5
- Pending verification: 4
- Failed: 0

## 5. Conclusion

The Personal Expense Tracker application has been manually tested for its core functionality, input validation, expense management, search and filtering, monthly budget calculations, and responsive layout.

Additional testing was performed for CSV export, expense sorting, and Dark Mode across the Dashboard, Add Expense, and Edit Expense pages.

The remaining pending scenarios will be verified during final testing.