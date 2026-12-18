# Ord På Nett API
API backend for Ord På Nett

## Innhold
* [Dokumentasjon](#dokumentasjon)
    - [Routes](#routes)
        - [System](#system)
        - [Brukere](#brukere)
        - [Autentisering](#autentisering)
        - [Dokumenter](#dokumenter)

# Dokumentasjon:
Hvordan den funker og hvordan den kan brukes.

## Routes
Parametere blir <ins>understreket</ins>

### System
* **GET** ***/health***
    * Helsesjekk for klientene, slik at de vet om tjeneren er oppe og klar for å ta imot requests.
    * Returnerer: "ok"

### Brukere
* **GET** ***/users***
    * En midlertidig route brukt for testing under utvikling for å liste alle brukere fra databasen.
    * Returnerer:
        * Ved suksess:
            * HTTP: 200
            * Data: JSON med alle rows fra 'users' tabellen.

* **GET** ***/user/<ins>user_id</ins>***
    * Henter all informasjon om 1 bruker via bruker ID, som blir oppgitt i requesten
    * Parametere: `user_id`
    * Returnerer:
        * Ved suksess:
            * HTTP: 200
            * Data: JSON med all data om oppgitt bruker fra 'users' tabellen.
        * Ved feil:
            * HTTP: 404
            * Data: Fant ingen data om bruker ${user_id} i databasen. Kan den oppgitte bruker ID-en være feil?

### Autentisering
* **POST** ***/create_new_user***
    * Oppretter ny bruker i databasen med informasjon fra JSON i request body
    * JSON Request parametere: `username`, `password`
    * Request headers: "Content-Type: application/json"
    * Returnerer:
        * Ved suksess:
            * HTTP: 200
            * Data: 'Bruker '(brukernavn)' er opprettet i databasen.'
        * Ved feil:
            * HTTP: 500
            * 'Oisann! Noe gikk galt under oppretting av bruker. :('

* **POST** ***/login***
    * Håndterer innlogging. Tar inn brukernavn og passord fra HTTP request, sjekker brk.navn opp mot databasen og sammenligner passord med bcrypt.
    * JSON Request parametere: `username`, `password`
    * Request headers: "Content-Type: application/json"
    * Returnerer:
        * Ved suksess:
            * HTTP: 200
            * Data: 'Innlogging vellykket :)" og en JSON Web Token.
        * Ved dårlige credentials:
            * HTTP: 400
            * Data: 'Feil brukernavn eller passord'
        * Ved feil:
            * HTTP: 500
            * Data: 'Det oppstod en feil under pålogging' og feilmelding.

### Dokumenter
* Ingenting her enda, men det kommer 😎
