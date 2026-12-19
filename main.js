import { get_user, get_users, create_new_user, login } from "./handlers/user.js";
import express from "express";

const app = express();
const port = 3000;

app.use(express.json()); // for parsing application/json

app.listen(port, () => {
    console.log(`OPN API er tilgjengelig på http://localhost:${port} \n`);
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
    console.log("Mottatt request for å hente info om en spesifikk bruker.");
    let user_id = req.params.user_id;
    if (Number(user_id)) { // validerer om user input er en string eller ikke. returnerer en verdi hvis det er et tall, og NaN hvis det ikke er et tall.
        let user_data = await get_user(user_id)
        if (user_data.length) {
            res.json(user_data);
        } else {
            console.log(`Fant ingen data om bruker ${user_id} i databasen. Kan den oppgitte bruker ID-en være feil?`);
            res.send(`Fant ingen data om bruker ${user_id} i databasen. Kan den oppgitte bruker ID-en være feil?`);
        }
    } else {
        console.log("Dårlig request. req.params.users_id er ikke et tall.");
        res.statusCode = 400;
        res.send(`Den oppgitte bruker ID-en er ikke et tall. ID må være en integer (f.eks 67, 69, 420, osv.)`);
    }
});

app.post("/create_new_user", async function (req, res) {
    console.log("Mottatt request for å opprette ny bruker.");

    let username = req.body.username.toString().trim().replace(/[^a-zA-Z0-9]/g, '');
    let password = req.body.password.toString().trim().replace(/[^a-zA-Z0-9]/g, '');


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
    let request_username = req.body.username.toString().trim().replace(/[^a-zA-Z0-9]/g, '');
    let request_password = req.body.password.toString().trim().replace(/[^a-zA-Z0-9]/g, '');

    let jsonwebtoken_signin_token = await login(request_username, request_password);

    if (jsonwebtoken_signin_token.token) {
        res.status(200).json({ message: "Innlogging vellykket :)", jwt_token: jsonwebtoken_signin_token.token });
    } else if (jsonwebtoken_signin_token.error_message) { // feil brukernavn eller passord
        res.status(400).json({ message: jsonwebtoken_signin_token.error_message })
    } else { // hvis try-catchen i login funksjonen catcher noe
        res.status(500).json({ message: "Det oppstod en feil under innlogging.", error: jsonwebtoken_signin_token.error })
    }
})
