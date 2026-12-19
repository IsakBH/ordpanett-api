import document_router from "./routers/document_router.js";
import authentication_router from "./routers/authentication_router.js";
import user_router from "./routers/user_router.js";
import "dotenv/config.js";
import express from "express";

const app = express();
const port = process.env.API_SERVER_PORT; // .env

app.use(express.json()); // for parsing application/json

// de forskjellige routerene fra ./routers
app.use(document_router); // ./routers/document_router.js
app.use(authentication_router); // ./routers/authentication_router.js
app.use(user_router); // ./routers/user_router.js

app.listen(port, () => {
    console.log(`OPN API er tilgjengelig på http://localhost:${port} \n`);
});

app.get("/", (req, res) => {
    res.statusCode = 404;
    res.sendStatus(404)
})

// en liten helsesjekk. klienter kan pinge denne, og hvis den får 'ok' tilbake, vet den at tjeneren er tilgjengelig og klar for å svare på requests
app.get("/health", (req, res) => {
    res.send("ok");
});
