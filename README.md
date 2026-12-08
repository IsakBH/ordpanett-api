## Ord På Nett API
API backend for Ord På Nett

### Dokumentasjon:
Litt dokumentasjon om hvordan det funker og hvordan den kan brukes.

#### Routes:
Parametere blir understreket.
* ***/health***
    * Helsesjekk for klientene, slik at de vet om tjeneren er oppe og klar for å ta imot requests.
    * Returnerer: "ok"
* ***/users***
    * En midlertidig route brukt for testing under utvikling for å liste alle brukere fra databasen.
    * Returnerer: JSON med alle rows fra 'users' tabellen.
* ***/user/<ins>user_id</ins>***
    * Henter all informasjon om 1 bruker via bruker ID, som blir oppgitt i requesten
    * Parametere: user_id
    * Returnerer: JSON med all data om oppgitt bruker fra 'users' tabellen.
