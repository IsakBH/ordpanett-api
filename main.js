const express = require("express");
const mysql = require("mysql");
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

// koble til databasen
let conn = mysql.createConnection({
    host: "localhost",
    user: "ordpanettapi",
    password: "Passord01",
    database: "ordpanett",
});

// en liten helsesjekk. klient kan pinge denne, og hvis den får 'ok' tilbake, vet den at tjeneren er tilgjengelig og klar for å svare på requests
app.get("/health", (req, res) => {
    res.send("ok");
});

app.get("/users", async function (req, res) {
    let user_list = await get_users();
    console.log("I got a result! Here it is: ", user_list);
    res.json(user_list)
})

async function get_users() {
    const sql_statement = "SELECT * FROM users;";

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, function (error, result) {
            if (error) return reject(error);
            resolve(result);
        })
    })
}
