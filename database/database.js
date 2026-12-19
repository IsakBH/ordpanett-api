import mysql from 'mysql';
import "dotenv/config.js"; // rar måte å importe den på :thinking: - https://stackoverflow.com/questions/64620877/cant-use-dotenv-with-es6-modules

// koble til databasen
export let conn = mysql.createConnection({
    host: "localhost",
    user: process.env.DATABASE_CONNECTION_USER,
    password: process.env.DATABASE_CONNECTION_PASSWORD,
    database: process.env.DATABASE_CONNECTION_DATABASE,
});
