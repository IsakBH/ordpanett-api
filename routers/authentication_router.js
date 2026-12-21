import express from "express";
import { create_new_user, login } from "../handlers/users.js";

const authentication_router = express.Router();

authentication_router.post("/register", async function (req, res) {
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

authentication_router.post("/login", async function (req, res) {
    console.log("Mottatt request for å logge inn.");
    console.log(req.body);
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

export default authentication_router;
