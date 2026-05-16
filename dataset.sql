USE crime_db;

-- Clear existing data for a fresh start (optional, helps avoid duplicates if run multiple times)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE FIR;
TRUNCATE TABLE Case_Assignment;
TRUNCATE TABLE Case_Details;
TRUNCATE TABLE Officer;
TRUNCATE TABLE Criminal;
SET FOREIGN_KEY_CHECKS = 1;

-- Insert sample Officers
INSERT INTO Officer (name, officer_rank, station_id) VALUES
('John Doe', 'Inspector', 101),
('Jane Smith', 'Sub-Inspector', 101),
('Alan Turing', 'Chief', 102),
('Grace Hopper', 'Detective', 102),
('Ada Lovelace', 'Inspector', 103);

-- Insert sample Cases
INSERT INTO Case_Details (title, description, status) VALUES
('Grand Theft Auto', 'Stolen red sports car from downtown parking lot', 'Open'),
('Burglary at 5th Ave', 'Electronics and jewelry stolen from a residence', 'Investigating'),
('Cyber Fraud', 'Phishing attack on a local bank compromising 50 accounts', 'Closed'),
('Assault in Central Park', 'Physical altercation between two individuals at night', 'Open'),
('Vandalism of Public Property', 'Graffiti on the city hall walls', 'Resolved');

-- Insert sample FIRs (linking to case_id 1 to 5)
INSERT INTO FIR (case_id, description) VALUES
(1, 'Owner reported the car missing at 8:00 AM on Monday.'),
(2, 'Neighbors heard glass breaking at 2:00 AM. Suspect fled the scene.'),
(3, 'Bank IT department flagged suspicious overseas transactions.'),
(4, 'Victim called 911 after being attacked near the south entrance.'),
(5, 'City workers found the graffiti during morning patrol.');

-- Insert Case Assignments (linking cases to officers)
INSERT INTO Case_Assignment (case_id, officer_id) VALUES
(1, 1), -- John Doe assigned to Grand Theft Auto
(2, 4), -- Grace Hopper assigned to Burglary
(3, 3), -- Alan Turing assigned to Cyber Fraud
(4, 2), -- Jane Smith assigned to Assault
(5, 5); -- Ada Lovelace assigned to Vandalism

-- Insert sample Criminals
INSERT INTO Criminal (name, age, address, crime_history) VALUES
('Max "The Shadow" Black', 34, '123 Dark Alley, Gotham', 'Multiple counts of grand theft auto and evasion.'),
('Nina "Slick" Gomez', 28, '456 Hidden Road, Metropolis', 'Wanted for cyber fraud and identity theft.'),
('Boris "Heavy" Ivanov', 45, '789 Industrial Park, Star City', 'Assault and battery, armed robbery.'),
('Sammy "Tag" Davis', 19, '101 Street Corner, Central City', 'Repeated vandalism and public disturbance.');
