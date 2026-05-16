USE crime_db;

-- 1. Create PoliceStation table
CREATE TABLE IF NOT EXISTS PoliceStation (
    station_id INT AUTO_INCREMENT PRIMARY KEY,
    station_name VARCHAR(100),
    username VARCHAR(50) UNIQUE,
    password VARCHAR(255)
);

-- Insert dummy stations
INSERT IGNORE INTO PoliceStation (station_name, username, password) VALUES 
('Central Station', 'central01', 'pass123'),
('Northside Precinct', 'north02', 'pass123'),
('Downtown PD', 'downtown03', 'pass123');

-- 2. Alter Criminal table
ALTER TABLE Criminal ADD COLUMN time_spent_in_jail VARCHAR(100) DEFAULT '0 days';

-- 3. Alter Case_Details table
ALTER TABLE Case_Details ADD COLUMN criminal_id INT NULL;
ALTER TABLE Case_Details ADD FOREIGN KEY (criminal_id) REFERENCES Criminal(criminal_id) ON DELETE SET NULL;
