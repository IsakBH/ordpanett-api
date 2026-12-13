import { conn } from "./database.js";
import bcrypt from "bcrypt";

// henter en liste over alle brukere i databasen
// metode: GET
// route: /users
export async function get_users() {
    const sql_statement = "SELECT * FROM users;";

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, function (error, result) {
            if (error) return reject(error);
            console.log("I got a result! Here it is: ", result);
            resolve(result);
        });
    });
};

// henter en spesifikk bruker fra databasen
// metode: GET
// route: /user/:id
export async function get_user(user_id) {
    const sql_statement = "SELECT * FROM users WHERE id = ?";

     return new Promise((resolve, reject) => {
        conn.query(sql_statement, [user_id], function (error, result) {
            if (error) return reject(error);
            console.log(`Informasjon om bruker ID ${user_id}: `, result);
            resolve(result);
        });
    });
}

// oppretter ny bruker i databasen.
// metode: POST
// route: /create_new_user
export async function create_new_user(username, password) {
    const sql_statement = "INSERT INTO users (username, password) VALUES (?, ?);"

    // hashing av passord
    let encryption_salt_rounds = 12;
    let hashed_password = bcrypt.hashSync(password, encryption_salt_rounds);
    console.log(hashed_password);

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [username, hashed_password], function (error, result) {
            if (error) return reject(error);
            console.log(`Opprettet ny bruker med bruker ID ${result.insertId}, og brukernavn ${username}.`);
            resolve(result);
        })
    })
}

export async function login(username, password) {

}

export async function find_user(username) {
    const sql_statement = "SELECT id, username, password FROM users WHERE username = ?";
    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [username], function (error, result, fields) {
            if (error) return reject(error);
            if (result.length > 0) {
                resolve(result[0]);
            } else { // reject hvis bruker ikke finnes
                resolve(false);
            }
        })
    })
}
