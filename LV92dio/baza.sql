CREATE DATABASE IF NOT EXISTS wt9;
USE wt9;

DROP TABLE IF EXISTS artikli;
CREATE TABLE artikli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT NOT NULL CHECK (kolicina >= 0)
);
INSERT INTO artikli (naziv, kolicina) VALUES
('Olovka', 50),
('Sveska', 20),
('Gumica', 10),
('Lenjir', 0);

DROP TABLE IF EXISTS prijave;
CREATE TABLE prijave (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(100) NOT NULL,
    internaNapomena VARCHAR(255)
);
INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
('Radionica programiranja', 'amar@mail.com', 'Kasni sa uplatom'),
('Kurs fotografije', 'lejla@mail.com', 'Trazi popust'),
('Sahovski turnir', 'haris@mail.com', 'Provjeriti clanarinu');

DROP TABLE IF EXISTS stavka;
CREATE TABLE stavka (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kategorija VARCHAR(50) NOT NULL,
    kolicina INT NOT NULL
);
INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
('Laptop', 'Elektronika', 5),
('Monitor', 'Elektronika', 8),
('Mis', 'Elektronika', 15),
('Stolica', 'Namjestaj', 12),
('Sto', 'Namjestaj', 6),
('Ormar', 'Namjestaj', 2);
