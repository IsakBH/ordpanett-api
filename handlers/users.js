import { conn } from "../database/database.js";
import { get_date_and_time } from "../utilities/dates.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import "dotenv/config.js"; // rar måte å importe den på :thinking: - https://stackoverflow.com/questions/64620877/cant-use-dotenv-with-es6-modules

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
            console.log(`Informasjon om bruker med ID ${user_id}: `, result);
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
    const database_user = await find_user(username);

    try {
        // hvis bruker ikke finnes, returner 400
        if (!database_user) return { error_message: "Feil brukernavn eller passord" };

        // sjekk hvis passord fra request passer med passord fra databasen
        const matching_password = await bcrypt.compare(password, database_user.password);
        if (!matching_password) return { error_message: "Feil brukernavn eller passord" };

        // lag en jwt login token
        const jwt_login_token = jsonwebtoken.sign({
                id: database_user.id,
                username: database_user.username
            }, process.env.JSONWEBTOKEN_PRIVATE_KEY, { expiresIn: '7d' }
        );
        console.log(`Generert jsonwebtoken for bruker ${database_user.username} (ID: ${database_user.id}). Token: ${jwt_login_token}`);

        const sql_statement = "UPDATE users SET last_logon = ? WHERE id = ?"
        const current_date_and_time = get_date_and_time();
        console.log(current_date_and_time)
        conn.query(sql_statement, [current_date_and_time, database_user.id], function (error) {
            if (error) throw error;
            console.log("Oppdatert user kolonne med nåværende tid og dato :D");
        })

        return { token: jwt_login_token };
    } catch (error) {
        return new Error({ error: error });
    }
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
