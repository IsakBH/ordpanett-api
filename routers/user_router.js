import express from "express";
import { get_user, get_users } from "../handlers/users.js";

const app = express();
const user_router = express.Router();

user_router.get("/users", async function (req, res) {
    let user_list = await get_users();
    res.json(user_list);
});

user_router.get("/user/:user_id", async function (req, res) {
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

export default user_router;
