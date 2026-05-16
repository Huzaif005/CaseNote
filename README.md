# Crime Case Management System

A web-based application designed to efficiently manage and track crime cases, FIRs (First Information Reports), and assigned police officers. 

## Features
- **Dashboard**: Overview of total cases, total FIRs, and active officers.
- **Case Management**: Add, view, update, and close criminal cases.
- **FIR Management**: Register new FIRs and link them to respective cases.
- **Officer Assignment**: Assign specific officers to handle individual cases.
- **Secure Access**: User authentication for police officers and administrators.

## Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MySQL

## Project Structure
- `frontend/` - Contains all HTML, CSS, and JS files for the user interface.
- `backend/` - Contains the Node.js Express server, API routes, and database configuration.
- `database/` - Contains SQL scripts to set up the database schema and sample data.

## Setup & Installation

### Prerequisites
- Node.js installed on your machine
- MySQL Server installed and running

### 1. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench or Command Line).
2. Execute the queries inside `database/schema.sql` to create the `crime_db` database and necessary tables.
3. (Optional) Run `database/dataset.sql` to insert some sample data.

### 2. Backend Setup
1. Navigate to the `backend` folder.
2. Run `npm install` to install dependencies.
3. Ensure your database connection settings are correct in `backend/db.js` (update username/password if necessary).
4. Run the server using `node server.js` or `npm start`.

### 3. Running the Application
If you are on Windows, you can simply run the **`run_project.bat`** file from the root directory to launch the backend and frontend automatically.

Alternatively, you can manually open `frontend/index.html` in any web browser while the backend server is running.
