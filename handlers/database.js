import mysql from 'mysql';

// koble til databasen
export let conn = mysql.createConnection({
    host: "localhost",
    user: "ordpanettapi",
    password: "Passord01",
    database: "ordpanett",
});
