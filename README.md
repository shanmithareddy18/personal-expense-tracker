# Personal Expense Tracker

A full-stack web application that helps users record, manage, and track their daily expenses. It provides a monthly financial overview, category-wise spending analysis, budget tracking, and CSV export functionality through a simple and responsive interface.

## Features

### Expense Management
- Add new expenses with title, amount, category, date, and description.
- View all recorded expenses.
- Edit existing expense details.
- Delete expenses.
- Validate expense inputs, including empty titles and invalid amounts.

### Dashboard
- View total monthly expenses.
- View the number of recorded transactions.
- Analyze category-wise spending.
- Identify the highest-spending category.
- View monthly expense trends and charts.
- Select a month to view its expense summary.

### Monthly Budget Management
- Set a monthly spending budget.
- Track expenses against the selected month's budget.
- View the remaining budget.
- Display a warning when expenses exceed the budget.
- Maintain separate budgets for different months.

### Search, Filters, and Sorting
- Search expenses by title.
- Filter expenses by category.
- Filter expenses by date range.
- Sort expenses by newest first.
- Sort expenses by amount from low to high.
- Sort expenses by amount from high to low.

### Additional Features
- Export expense records to CSV.
- Export filtered expense results.
- Switch between light mode and dark mode.
- Responsive interface for different screen sizes.
- Display an error message when the backend is unavailable.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the interactive user interface |
| Vite | Frontend development server and build tool |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | Creating REST APIs |
| MySQL | Storing expenses and budget information |
| Axios | Communicating with backend APIs |
| Recharts | Displaying charts and spending analysis |
| Lucide React | User interface icons |
| React Router DOM | Frontend page navigation |
| Postman | Testing REST API endpoints |
| Git and GitHub | Version control and source code management |

## Why These Technologies?

- **React.js:** Used to build reusable components and create an interactive user interface.
- **Vite:** Provides a fast development environment and production build process.
- **Django REST Framework:** Used to create APIs that connect the frontend with the backend.
- **MySQL:** Stores expense records and monthly budget information in a structured database.
- **Axios:** Makes HTTP requests between the React frontend and Django backend.
- **Recharts:** Helps visualize monthly expenses and category-wise spending.
- **Postman:** Used to test API operations such as GET, POST, PUT, and DELETE.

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
│   │   ├── components/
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
└── TESTING.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Python
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/shanmithareddy18/personal-expense-tracker.git
cd personal-expense-tracker
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create and activate a Python virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### 3. MySQL Database Setup

Open MySQL and create the database:

```sql
CREATE DATABASE expense_tracker;
```

Create a `.env` file inside the `backend` folder and add your local database configuration:

```env
SECRET_KEY=your-secret-key
DB_NAME=expense_tracker
DB_USER=your-mysql-username
DB_PASSWORD=your-mysql-password
DB_HOST=localhost
DB_PORT=3306
```

Replace the example values with your own local configuration. Generate a secure Django secret key for your environment.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 4. Apply Database Migrations

Run:

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Start the Django Backend

```bash
python manage.py runserver
```

The backend will be available at:

`http://127.0.0.1:8000/`

The application APIs are available under `/api/`.

### 6. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd personal-expense-tracker/frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173/`

**Note:** Keep both the Django backend and React frontend running while using the application.

## API Endpoints

The backend provides the following REST API endpoints:

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses/` | Retrieve all expenses |
| POST | `/api/expenses/` | Add a new expense |
| GET | `/api/expenses/<id>/` | Retrieve a specific expense |
| PUT | `/api/expenses/<id>/` | Update an expense |
| DELETE | `/api/expenses/<id>/` | Delete an expense |

### Monthly Budgets

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/budgets/` | Retrieve monthly budgets |
| POST | `/api/budgets/` | Create a monthly budget |
| PUT | `/api/budgets/<id>/` | Update a monthly budget |
| DELETE | `/api/budgets/<id>/` | Delete a monthly budget |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/?month=YYYY-MM-01` | Retrieve monthly dashboard statistics |

## Screenshots

The following screenshots demonstrate the main features of the application.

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

### 8. Postman API Testing

![Postman API Testing](screenshots/08-postman-api.png)

## Testing

The application was manually tested for the following scenarios:

- Adding, viewing, editing, and deleting expenses.
- Validating empty titles and invalid expense amounts.
- Filtering expenses by category and date range.
- Searching expenses by title.
- Sorting expenses by date and amount.
- Calculating monthly expense totals.
- Displaying category-wise spending information.
- Setting and tracking monthly budgets.
- Displaying budget-exceeded warnings.
- Exporting all expenses and filtered expenses to CSV.
- Switching between light mode and dark mode.
- Checking responsive layouts.
- Handling backend connection failures and recovery.
- Displaying an appropriate empty state when no expenses exist for a month.
- Testing API operations using Postman.

For detailed test cases and results, refer to [TESTING.md](TESTING.md).

## Design Decisions and Assumptions

The application was developed with the following assumptions:

1. The application is designed for individual expense tracking.
2. All expense amounts are recorded in Indian Rupees (₹).
3. Expenses belong to predefined categories: Food, Travel, Shopping, Bills, Entertainment, and Others.
4. Each monthly budget is maintained separately.
5. Expense and budget records are stored in a MySQL database.
6. The current version does not include user registration or authentication.

### Assessment Questions

**1. How should the application handle duplicate expense entries?**

Two expenses with the same amount and description may be genuine separate transactions. Therefore, they should not automatically be treated as duplicates. A future improvement could warn users about similar expenses recorded on the same date and allow them to confirm before saving.

**2. What should happen if a user reduces their monthly budget below the amount already spent?**

The application should recalculate the remaining budget using the updated budget amount and existing expenses. If the total spending exceeds the revised budget, it should display a budget-exceeded warning.

**3. What would you implement with two additional development days?**

I would prioritize user authentication, automated testing, recurring expense support, and downloadable monthly reports.

**4. What was the most challenging part of the development?**

Integrating the React frontend with the Django REST API and ensuring that dashboard totals, category-wise calculations, and budget information were updated correctly after adding, editing, or deleting expenses was one of the main challenges. I addressed this by organizing API communication and testing the API operations using Postman.

**5. How did you ensure the accuracy of expense calculations?**

I used the stored expense records to calculate monthly totals and category-wise spending. I also tested different scenarios, including adding, editing, and deleting expenses, to verify that the dashboard and budget information reflected the updated records.

## Known Limitations

- The current version does not include user authentication or multiple user accounts.
- The application uses predefined expense categories.
- The backend and MySQL database need to be running locally for the application to work.
- Testing has primarily been performed manually; automated unit and integration test coverage can be added in future versions.

## Future Enhancements

- User registration and login.
- Multiple user accounts with individual expense records.
- Recurring expense management.
- Downloadable monthly and yearly financial reports.
- Savings goals and financial insights.
- Automated unit and integration testing.
- Improved data visualization and spending recommendations.


**Project:** Personal Expense Tracker

**Developed using:** React.js, Django REST Framework, and MySQL.