import { get_user, get_users, create_new_user, find_user } from "./handlers/user.js";
import express from "express";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import "dotenv/config.js"; // rar måte å importe den på :thinking: - https://stackoverflow.com/questions/64620877/cant-use-dotenv-with-es6-modules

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
app.post("/create_new_user", async function (req, res) {
    console.log("Mottatt request for å opprette ny bruker.");

    let username = req.body.username;
    let password = req.body.password;

    let new_user = await create_new_user(username, password);
    console.log(new_user);
    if (!new_user.errno) {
        res.send(`Bruker \'${username}\' er opprettet i databasen.`)
    } else {
        res.statusCode = 500;
        res.send("Oisann! Noe gikk galt under oppretting av bruker. :(");
    }
})
app.post("/login", async function (req, res) {
    console.log("Mottatt request for å logge inn.");
    try {
        let request_username = req.body.username;
        let request_password = req.body.password;
        const database_user = await find_user(request_username);

        // hvis bruker ikke finnes, returner 400
        if (!database_user) return res.status(400).json({ message: "Feil brukernavn eller passord" });

        // sjekk hvis passord fra request passer med passord fra databasen
        const matching_password = await bcrypt.compare(request_password, database_user.password);
        if (!matching_password) return res.status(400).json({ message: "Feil brukernavn eller passord" });

        // lag en jwt login token
        const jwt_login_token = jsonwebtoken.sign({ id: database_user.id, username: database_user.username }, process.env.JSONWEBTOKEN_PRIVATE_KEY);
        res.status(200).json({ jwt_login_token, message: "Innlogging vellykket :)" });
    } catch {
        res.status(500).json({ message: "Det oppstod en feil under innlogging. ", error: err.message });
    }
})
