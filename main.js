import { get_user, get_users, create_new_user } from "./handlers/user.js";
import express from "express";
import bcrypt from "bcrypt";

const app = express();
const port = 3000;

app.use(express.json()); // for parsing application/json

app.listen(port, () => {
    console.log(`Ord På Nett API listening on http://localhost:${port}`);
});

app.get("/", (req, res) => {
    res.statusCode = 404;
    res.sendStatus(404)
})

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
app.post("/create_user", async function (req, res) {
    console.log("Mottatt request for å opprette ny bruker.");

    let username = req.body.username;
    let password = req.body.password;
    let encryption_salt_rounds = 12;

    bcrypt.hash(password, encryption_salt_rounds).then(async function (hashed_password) {
        console.log(hashed_password);
        let new_user = await create_new_user(username, hashed_password);
        if (!new_user.errno) {
            res.send(`Bruker \'${username}\' er opprettet i databasen.`)
        } else {
            res.statusCode = 500;
            res.send("Oisann! Noe gikk galt under oppretting av bruker. :(");
        }
    })
})
