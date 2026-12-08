import { conn } from "./database.js";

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

export async function create_new_user(username) {
    const sql_statement = "INSERT INTO users (username) VALUES (?);"

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [username], function (error, result) {
            if (error) return reject(error);
            console.log(`Opprettet ny bruker med bruker ID ${result.insertId}, og brukernavn ${username}.`);
            resolve(result);
        })
    })
}
