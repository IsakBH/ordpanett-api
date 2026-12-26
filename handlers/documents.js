import { conn } from "../database/database.js";

// sjekker om oppgitt dokument (dokument uuid) allerede finnes i databasen
export async function find_document(uuid) {
    const sql_statement = "SELECT * FROM documents WHERE id = ?";

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [uuid], function (error, result) {
            if (error) return reject(error);
            if (result.length > 0) {
                resolve(result);
            } else { // reject hvis bruker ikke finnes
                resolve(false);
            }
        })
    })
}

// funksjon for å uploade et nytt dokument til databasen
export async function create_new_document(document) {
    const database_document = await find_document(document.id);

    try {
        // hvis dokument allerede finnes, returner feilmelding
        if (database_document) return { error_message: "Dokument med samme UUID finnes allerede i databasen." };

        const sql_statement = "INSERT INTO documents (id, user_id, name, content, date_last_modified, date_created, version_hash, date_last_synced) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

        return new Promise((resolve, reject) => {
            conn.query(sql_statement, [document.id, document.user_id, document.name, document.content, document.date_last_modified, document.date_created, document.version_hash, document.date_last_synced], function (error, result) {
                if (error) return reject(error);
                return resolve(result);
            })
        })
    } catch (error) {
        return new Error({ error: error });
    }
}

export async function get_documents(request_user_object) {
    const sql_statement = "SELECT * FROM documents WHERE user_id = ?";
    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [request_user_object.id], function (error, result) {
            if (error) return reject(error);
            return resolve(result);
        })
    })
}

export async function delete_document(document_id, user_id) {
    const sql_statement = "DELETE FROM documents WHERE id = ? AND user_id = ?";
    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [document_id, user_id], function (error, result) {
            if (error) return reject(error);
            if (result.affectedRows == 0) {
                console.log(`Oppgitt dokument ID (${document_id}) finnes ikke i databasen, eller så har ikke spørende bruker (${user_id}) tilgang til det`)
                return resolve(0);
            } else {
                return resolve(`Slettet dokument med ID ${document_id} og bruker ID ${user_id}`);
            }
        })
    })
}

export async function get_document(document_id, user_id) {
    const sql_statement = "SELECT id, name, content, date_last_modified, date_created, version_hash, date_last_synced FROM documents WHERE id = ? AND user_id = ?";

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [document_id, user_id], function (error, result) {
            if (error) return reject(error);
            if (!result) {
                console.log(`Oppgitt dokument ID (${document_id}) finnes ikke i databasen, eller så har ikke spørende bruker (${user_id}) tilgang til det`)
                return resolve(0);
            } else {
                return resolve(result);
            }
        })
    })
}

export async function rename_document(new_document_name, new_version_hash, new_date_last_synced, new_date_last_modified, document_id, user_id) {
    const sql_statement = "UPDATE documents SET name = ?, version_hash = ?, date_last_synced = ?, date_last_modified = ? WHERE id = ? AND user_id = ?";

    return new Promise((resolve, reject) => {
        conn.query(sql_statement, [new_document_name, new_version_hash, new_date_last_synced, new_date_last_modified, document_id, user_id], function (error, result) {
            if (error) return reject(error);
            if (result.changedRows == 0) {
                console.log("Ingen rows er endret i databasen. Dokument finnes enten ikke, eller så har ikke bruker tilgang til det.");
                return resolve(0);
            } else {
                console.log(`Dokument (${document_id}) har fått nytt navn (${new_document_name})`)
                console.log(result);
                return resolve("Dokument har fått nytt navn");
            }
        })
    })
}
