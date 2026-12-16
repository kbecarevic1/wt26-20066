# LV8 - Zadatak 2

## Primjer 1

![](Screenshot%20From%202026-12-16%2020-13-50.png)

Igra u toku. U Storage > Cookies se vidi samo `connect.sid` (id sesije), broja kojeg pogadjam nema nigdje na klijentu jer se cuva u sesiji na serveru.

![](Screenshot%20From%202026-12-16%2020-15-16.png)

Stanje prije refresha, ostalo 8 pokusaja.

![](Screenshot%20From%202026-12-16%2020-15-24.png)

Nakon refresha i dalje 8 pokusaja, igra se ne resetuje.

![](Screenshot%20From%202026-12-16%2020-12-13.png)

Potroseno svih 10 pokusaja, nudi se nova igra.

## Primjer 2

![](Screenshot%20From%202026-12-16%2020-17-03.png)

Prvi POST pri ucitavanju stranice, server vraca novu igru sa 10 pokusaja.

![](Screenshot%20From%202026-12-16%2020-18-04.png)

Zahtjev za pokusaj.

![](Screenshot%20From%202026-12-16%2020-18-13.png)

Odgovor servera u JSON-u.
