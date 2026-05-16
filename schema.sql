CREATE DATABASE crime_db;
USE crime_db;

CREATE TABLE Case_Details (
    case_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    description TEXT,
    status VARCHAR(50)
);

CREATE TABLE FIR (
    fir_id INT AUTO_INCREMENT PRIMARY KEY,
    case_id INT,
    description TEXT,
    FOREIGN KEY (case_id) REFERENCES Case_Details(case_id)
);

CREATE TABLE Officer (
    officer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    officer_rank VARCHAR(50),
    station_id INT
);

CREATE TABLE Case_Assignment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    case_id INT,
    officer_id INT
);

CREATE TABLE Criminal (
    criminal_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    address VARCHAR(200),
    crime_history TEXT
);