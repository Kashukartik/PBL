create table PassengerTable (
    PassengerId INT PRIMARY KEY,
    FirstName VARCHAR2(50) NOT NULL,
    LastName VARCHAR2(50) NOT NULL,
    Age INT check (Age >=0),
    Gender CHAR(1) check(Gender IN ('M','F','O')),
    TicketNumber VARCHAR(20) UNIQUE NOT NULL,
    BoardingDate DATE NOT NULL 
)

create table TrainTable (
    TrainId NUMBER PRIMARY KEY,
    TrainName VARCHAR2(255) NOT NULL,
    StartLocation VARCHAR2(255) NOT NULL,
    EndLocation VARCHAR2(255) NOT NULL,
    status VARCHAR2(10),
    CHECK (status IN ('Active','Inactive'))
)

create table Booking (
    BookingId NUMBER PRIMARY KEY,
    PassengerId NUMBER,
    TrainId NUMBER,
    Price NUMBER(10,2),
    JourneyDate DATE,
    CONSTRAINT FK_Booking_Passenger
        FOREIGN KEY (PassengerId)
        REFERENCES PASSENGERTABLE(PassengerId),
    CONSTRAINT FK_Booking_Train
        FOREIGN KEY (TrainId)
        REFERENCES TRainTABLE(TrainId),
)

create table Booking (
    BookingId NUMBER PRIMARY KEY,
    PassengerId NUMBER,
    TrainId NUMBER,
    Price NUMBER(10,2),
    JourneyDate DATE,
    CONSTRAINT FK_Booking_Passenger
        FOREIGN KEY (PassengerId)
        REFERENCES PASSENGERTABLE(PassengerId),
    CONSTRAINT FK_Booking_Train
        FOREIGN KEY (TrainId)
        REFERENCES TRainTABLE(TrainId)
)

ALTER TABLE passengerTable
ADD seatnumber VARCHAR2(10)

INSERT INTO PassengerTable VALUES (1, 'Rahul', 'Sharma', 28, 'M', 'TCK1001', DATE '2026-01-10')

INSERT INTO PassengerTable VALUES (2, 'Anita', 'Verma', 32, 'F', 'TCK1002', DATE '2026-01-11')

INSERT INTO PassengerTable VALUES (3, 'Aman', 'Singh', 21, 'M', 'TCK1003', DATE '2026-01-12')

INSERT INTO PassengerTable VALUES (5, 'Karan', 'Mehta', 40, 'O', 'TCK1005', DATE '2026-01-14')

INSERT INTO PassengerTable VALUES (4, 'Neha', 'Patel', 26, 'F', 'TCK1004', DATE '2026-01-13')

INSERT INTO TrainTable VALUES (101, 'Rajdhani Express', 'Delhi', 'Mumbai', 'Active')

INSERT INTO TrainTable VALUES (102, 'Shatabdi Express', 'Delhi', 'Chandigarh', 'Active')

INSERT INTO TrainTable VALUES (103, 'Duronto Express', 'Mumbai', 'Kolkata', 'Inactive')

INSERT INTO TrainTable VALUES (104, 'Garib Rath', 'Patna', 'Delhi', 'Active')

INSERT INTO TrainTable VALUES (105, 'Intercity Express', 'Chennai', 'Bangalore', 'Active')

SELECT * From traintable

INSERT INTO Booking VALUES (1002, 2, 102, 1200.50, DATE '2026-02-02')

INSERT INTO Booking VALUES (1001, 1, 101, 2500.00, DATE '2026-02-01')

INSERT INTO Booking VALUES (1003, 3, 104, 1800.75, DATE '2026-02-03')

INSERT INTO Booking VALUES (1004, 4, 101, 2600.00, DATE '2026-02-04')

INSERT INTO Booking VALUES (1005, 5, 105, 900.00, DATE '2026-02-05')

INSERT INTO PassengerTable VALUES (1, 'Rahul', 'Sharma', 28, 'M', 'TCK1001', DATE '2026-01-10','23')

INSERT INTO PassengerTable VALUES (2, 'Anita', 'Verma', 32, 'F', 'TCK1002', DATE '2026-01-11','56')

INSERT INTO PassengerTable VALUES (3, 'Aman', 'Singh', 21, 'M', 'TCK1003', DATE '2026-01-12','12')

INSERT INTO PassengerTable VALUES (4, 'Neha', 'Patel', 26, 'F', 'TCK1004', DATE '2026-01-13','45')

INSERT INTO PassengerTable VALUES (5, 'Karan', 'Mehta', 40, 'O', 'TCK1005', DATE '2026-01-14','20')

SELECT * from PASSENGERTABLE

INSERT INTO Booking VALUES (1002, 2, 102, 1200.50, DATE '2026-02-02')

INSERT INTO Booking VALUES (1001, 1, 101, 2500.00, DATE '2026-02-01')

INSERT INTO Booking VALUES (1003, 3, 104, 1800.75, DATE '2026-02-03')

INSERT INTO Booking VALUES (1004, 4, 101, 2600.00, DATE '2026-02-04')

INSERT INTO Booking VALUES (1005, 5, 105, 900.00, DATE '2026-02-05')

select * from BOOKING

SELECT COUNT(*) AS male_passenger_count
FROM PassengerTable
WHERE Gender = 'M'

SELECT *
FROM PassengerTable
ORDER BY LastName DESC

SELECT 
    p.FirstName,
    p.LastName,
    t.TrainId,
    t.TrainName,
    t.StartLocation,
    b.Price
FROM PassengerTable p
JOIN Booking b
    ON p.PassengerId = b.PassengerId
JOIN TrainTable t
    ON b.TrainId = t.TrainId

SELECT 
    b.BookingId,
    b.TrainId,
    p.SeatNumber,
    p.FirstName,
    p.LastName
FROM Booking b
JOIN PassengerTable p
    ON b.PassengerId = p.PassengerId
WHERE b.BookingId = :booking_id

SELECT 
    t.TrainId,
    t.TrainName,
    t.TotalAvailableSeats,
    NVL(COUNT(b.BookingId), 0) AS BookedSeats,
    ROUND(
        NVL(COUNT(b.BookingId), 0) / t.TotalAvailableSeats * 100, 2
    ) AS OccupancyPercentage
FROM TrainTable t
LEFT JOIN Booking b
    ON t.TrainId = b.TrainId
GROUP BY t.TrainId, t.TrainName, t.TotalAvailableSeats
ORDER BY t.TrainId

ALTER TABLE TrainTable ADD TotalSeats NUMBER

SELECT 
    t.TrainId,
    t.TrainName,
    100 AS TotalAvailableSeats, -- assuming each train has 100 seats
    NVL(COUNT(b.BookingId), 0) AS BookedSeats,
    ROUND(NVL(COUNT(b.BookingId), 0) / 100 * 100, 2) AS OccupancyPercentage
FROM TrainTable t
LEFT JOIN Booking b
    ON t.TrainId = b.TrainId
GROUP BY t.TrainId, t.TrainName
ORDER BY t.TrainId

ALTER TABLE TrainTable
ADD TotalSeats NUMBER

ALTER TABLE TrainTable
ADD Fare NUMBER(10,2)

SELECT 
    t.TrainId,
    t.TrainName,
    t.StartLocation AS OriginStation,
    t.EndLocation AS DestinationStation,
    t.Fare,
    (t.TotalSeats - NVL(COUNT(b.BookingId), 0)) AS AvailableSeats
FROM TrainTable t
LEFT JOIN Booking b
    ON t.TrainId = b.TrainId
WHERE t.StartLocation = :origin
  AND t.EndLocation = :destination
GROUP BY t.TrainId, t.TrainName, t.StartLocation, t.EndLocation, t.TotalSeats, t.Fare
HAVING (t.TotalSeats - NVL(COUNT(b.BookingId), 0)) > 0
ORDER BY t.TrainId