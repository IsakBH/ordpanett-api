## Ord På Nett API
API backend for Ord På Nett

### Dokumentasjon:
Litt dokumentasjon om hvordan det funker og hvordan den kan brukes.

#### Routes:
* ***/health***
    * Helsesjekk for klientene, slik at de vet om tjeneren er oppe og klar for å ta imot requests.
    * Returnerer: "ok"
* ***/users***
    * En midlertidig route brukt for testing under utvikling for å liste alle brukere fra databasen.
    * Returnerer: JSON med alle rows fra 'users' tabellen i databasen 'ordpanett'.
