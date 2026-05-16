# 🚔 Crime Case Management System

A comprehensive web-based application designed to digitally manage and track crime cases, FIRs (First Information Reports), and assigned police officers. This system streamlines the administrative workflow of a police station, making it easier to log crimes, assign investigating officers, and monitor case statuses.

---

## 📑 Table of Contents
1. [System Workflow](#-system-workflow)
2. [Features](#-features)
3. [Technologies Used](#-technologies-used)
4. [Project Structure](#-project-structure)
5. [Setup & Installation](#-setup--installation)
6. [API Endpoints](#-api-endpoints)

---

## 🔄 System Workflow

Here is the step-by-step workflow of how a user interacts with the Crime Case Management System:

### 1. Authentication Phase
* **Registration**: A new user (Police Admin/Officer) creates an account via `register.html`.
* **Login**: The user logs in securely via `login.html` to access the system's internal features.

### 2. The Dashboard (`dashboard.html`)
Once logged in, the user is greeted by the central Dashboard. This provides a high-level statistical overview of the station's current operations:
* **Total Active Cases**
* **Total Registered FIRs**
* **Available Officers**

From the dashboard, the user can navigate to any of the core management modules.

### 3. FIR Management (`add_fir.html`)
When a crime is reported, the first step is filing an FIR.
* The user navigates to the "Add FIR" section.
* They input the complainant's details, the date/time of the incident, and a detailed description of the crime.
* Once submitted, the system generates a unique FIR ID and securely stores the report in the database.

### 4. Case Management (`view_cases.html`)
Once an FIR is registered, it can be formally converted into an active case.
* **View Cases**: Users can see a list of all ongoing and closed cases.
* **Update Status**: As the investigation progresses, authorized personnel can update the case status (e.g., *Open*, *Under Investigation*, *Closed*).
* **Link FIRs**: FIRs can be linked to specific cases to keep all evidence and reports centralized.

### 5. Officer Assignment (`assign_case.html`)
To ensure accountability, every case requires a lead investigating officer.
* The admin selects a pending case.
* They view a list of available officers (fetched from the `Officer` database table).
* The admin assigns the case to a specific officer, linking the `officer_id` to the `case_id` via the `Case_Assignment` table.

---

## 🌟 Features
- **Intuitive Dashboard**: Quick overview of critical metrics.
- **CRUD Operations**: Complete Create, Read, Update, and Delete capabilities for Cases and FIRs.
- **Relational Data**: Seamlessly links Officers to Cases, and FIRs to Cases.
- **Secure Access**: Protected routes and user authentication to prevent unauthorized access to sensitive police data.

---

## 💻 Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla DOM manipulation and Fetch API)
- **Backend**: Node.js, Express.js
- **Database**: MySQL (Relational Database Management)

---

## 📂 Project Structure
```text
crime_case_management/
│
├── frontend/             # User Interface (HTML/CSS/JS)
│   ├── css/              # Stylesheets
│   ├── js/               # Frontend logic (API calls, DOM updates)
│   ├── index.html        # Landing Page
│   ├── login.html        # Authentication
│   └── dashboard.html    # Main Application Hub
│
├── backend/              # Node.js Server & APIs
│   ├── controllers/      # Business logic (Auth, Cases, FIRs)
│   ├── routes/           # Express API endpoints
│   ├── models/           # Database query wrappers
│   ├── db.js             # MySQL Connection Configuration
│   └── server.js         # Express App Entry Point
│
├── database/             # Database Setup
│   ├── schema.sql        # Table definitions
│   └── dataset.sql       # Sample testing data
│
└── run_project.bat       # Windows batch script to launch the app
```

---

## 🚀 Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MySQL Server](https://dev.mysql.com/downloads/) installed and running

### 1. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench).
2. Execute the queries inside `database/schema.sql` to create the `crime_db` database.
3. (Optional) Run `database/dataset.sql` to insert sample officers and cases.

### 2. Backend Setup
1. Navigate to the `backend` folder in your terminal.
2. Run `npm install` to install Express, MySQL2, and other dependencies.
3. Open `backend/db.js` and ensure your database credentials (user: `root`, password: `root`) match your local MySQL setup.

### 3. Running the Application
If you are on Windows, simply double-click the **`run_project.bat`** file. 
- It will automatically start the Node.js backend.
- It will automatically open your web browser to the application (`http://localhost:3000`).

*(Alternatively, run `node server.js` inside the `backend` folder and manually open the `frontend` HTML files).*

---

## 🔌 API Endpoints

The backend provides several RESTful API endpoints for the frontend to consume:

* **Authentication**
  * `POST /auth/register` - Register a new user
  * `POST /auth/login` - Authenticate user
* **Cases**
  * `GET /cases` - Fetch all cases
  * `POST /cases` - Create a new case
  * `PUT /cases/:id` - Update case status
* **FIRs**
  * `GET /fir` - Fetch all FIRs
  * `POST /fir` - Register a new FIR
* **Officers**
  * `GET /officers` - Fetch all available officers
  * `POST /officers/assign` - Assign an officer to a specific case

---
*Developed for efficient and modern police administration.*

