CREATE TABLE ElectricCarData (
  id INT AUTO_INCREMENT PRIMARY KEY,
  Brand VARCHAR(100),
  Model VARCHAR(255),
  AccelSec FLOAT,
  TopSpeed_KmH INT,
  Range_Km INT,
  Efficiency_WhKm INT,
  FastCharge_KmH VARCHAR(50),
  RapidCharge VARCHAR(10),
  PowerTrain VARCHAR(50),
  PlugType VARCHAR(50),
  BodyStyle VARCHAR(50),
  Segment VARCHAR(10),
  Seats INT,
  PriceEuro INT,
  Date VARCHAR(20)
);