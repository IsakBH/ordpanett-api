import { get_user, get_users } from "./handlers/user.js";

import express from "express";
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

// en liten helsesjekk. klient kan pinge denne, og hvis den får 'ok' tilbake, vet den at tjeneren er tilgjengelig og klar for å svare på requests
app.get("/health", (req, res) => {
    res.send("ok");
});

app.get("/users", async function (req, res) {
    let user_list = await get_users();
    res.json(user_list);
});
app.get("/user/:user_id", async function (req, res) {
    let user_id = req.params.user_id;
    console.log("Mottatt request med bruker id parameter: " + user_id);
    let user_data = await get_user(user_id)
    if (user_data.length) {
        console.log(user_data);
        res.json(user_data);
    } else {
        console.log(`Fant ingen data om bruker ${user_id} i databasen. Kan den oppgitte bruker ID-en være feil?`);
        res.send(`Fant ingen data om bruker ${user_id} i databasen. Kan den oppgitte bruker ID-en være feil?`);
    }
});
