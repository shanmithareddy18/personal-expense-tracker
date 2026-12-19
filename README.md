# Personal Expense Tracker

A full-stack web application to manage personal expenses, track monthly budgets, and visualize spending habits through an interactive dashboard.

## Features

### Expense Management
- Add, edit, and delete expenses.
- Organize expenses into categories.
- Validate expense details and amounts.
- View recent transactions.

### Dashboard & Analytics
- Monthly expense summaries.
- Category-wise expense breakdown.
- Interactive charts and visualizations.
- Monthly expense tracking.

### Budget Management
- Set monthly budgets.
- Track budget usage.
- View remaining budget.
- Get warnings when the budget is exceeded.
- Maintain separate budgets for different months.

### Optional Enhancements
- **Dark Mode:** Switch between Light Mode and Dark Mode.
- **Theme Persistence:** Remember the selected theme using localStorage.
- **CSV Export:** Download expense records as CSV files.
- **Advanced Search:** Search expenses by title.
- **Category Filter:** Filter expenses by category.
- **Date Range Filter:** View expenses within a selected date range.
- **Sorting:** Sort expenses by newest, amount low-to-high, and amount high-to-low.
- **Responsive Design:** Supports desktop and mobile screens.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios
- Recharts
- Lucide React
- React Router DOM

### Backend
- Python
- Django
- Django REST Framework

### Database
- MySQL

### Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## Project Structure

```text
personal-expense-tracker/
│
├── backend/
│   ├── config/
│   ├── expenses/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── 01-dashboard.png
│   ├── 02-recent-transactions.png
│   ├── 03-add-expense.png
│   ├── 04-edit-expense.png
│   ├── 05-monthly-budget.png
│   ├── 06-dark-mode.png
│   ├── 07-csv-export.png
│   └── 08-postman-api.png
│
├── README.md
├── TESTING.md
└── .gitignore
```

## Installation and Setup

### Prerequisites
- Python
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd personal-expense-tracker
```

### 2. Backend Setup

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
```

Create a MySQL database named:

```sql
CREATE DATABASE expense_tracker;
```

Create a `.env` file inside the backend folder:

```env
DB_NAME=expense_tracker
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=127.0.0.1
DB_PORT=3306
```

Replace the database password with your own MySQL password.

Run database migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
npm run dev
```

Open the frontend URL displayed in your terminal, usually:

`http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses/` | Retrieve expenses |
| POST | `/api/expenses/` | Add an expense |
| GET | `/api/expenses/<id>/` | Retrieve a specific expense |
| PUT | `/api/expenses/<id>/` | Update an expense |
| DELETE | `/api/expenses/<id>/` | Delete an expense |
| GET | `/api/budgets/` | Retrieve budgets |
| POST | `/api/budgets/` | Create a budget |
| PUT | `/api/budgets/<id>/` | Update a budget |
| DELETE | `/api/budgets/<id>/` | Delete a budget |
| GET | `/api/dashboard/?month=YYYY-MM-01` | Retrieve monthly dashboard data |

## Testing

The application has been tested manually for:

- Adding, editing, and deleting expenses.
- Form validation.
- Monthly budget calculations.
- Budget exceeded warnings.
- Search and filtering.
- Expense sorting.
- CSV export.
- Dark Mode and Light Mode.
- Theme persistence after refreshing.
- Responsive layout.

Refer to [TESTING.md](TESTING.md) for the testing checklist.

## Screenshots

### 1. Dashboard
![Dashboard](screenshots/01-dashboard.png)

### 2. Recent Transactions
![Recent Transactions](screenshots/02-recent-transactions.png)

### 3. Add Expense
![Add Expense](screenshots/03-add-expense.png)

### 4. Edit Expense
![Edit Expense](screenshots/04-edit-expense.png)

### 5. Monthly Budget
![Monthly Budget](screenshots/05-monthly-budget.png)

### 6. Dark Mode
![Dark Mode](screenshots/06-dark-mode.png)

### 7. CSV Export
![CSV Export](screenshots/07-csv-export.png)

### 8. Postman API
![Postman API](screenshots/08-postman-api.png)

## Future Enhancements

- Recurring expense management.
- Automated unit and integration tests.
- Expense reports and downloadable PDF summaries.
- User authentication and personalized accounts.

## Author

Developed as a Personal Expense Tracker full-stack project.