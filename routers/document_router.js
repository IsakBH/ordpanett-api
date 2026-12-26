import express from "express";
import { authentication_check } from "../middleware/authentication.js";
import { create_new_document, delete_document, get_document, get_documents, rename_document } from "../handlers/documents.js";

const document_router = express.Router();

document_router.post("/new_document", authentication_check, async function (req, res) {
    const new_document = await create_new_document(req.body.document);
    console.log(new_document);
    if (!new_document.error_message) {
        res.send(`Dokument ${req.body.document.id} er opprettet i databasen.`);
    } else {
        res.statusCode = 500;
        res.send("Oisann! Noe gikk galt under oppretting av dokument i databasen. Feilmelding: " + new_document.error_message);
    }
})

document_router.post("/get_documents", authentication_check, async function (req, res) {
    const document_list = await get_documents(req.user);
    res.send(document_list);
})

document_router.post("/delete_document", authentication_check, async function (req, res) {
    const document_to_be_deleted = req.body.document_id;
    const user_id = req.user.id;
    const deleted_document = await delete_document(document_to_be_deleted, user_id);
    if (deleted_document) {
        res.send(deleted_document);
    } else { // hvis affected_rows av query er 0, se documents.js
        res.send("Enten har du ikke tilgang til dokumentet, eller så finnes det ikke i databasen.");
    }
})

document_router.post("/get_document", authentication_check, async function (req, res) {
    const document_id = req.body.document_id;
    const user_id = req.user.id;
    const database_document = await get_document(document_id, user_id);
    console.log(database_document);
    if (database_document.length > 0) {
        res.send(database_document);
    } else { // hvis affected_rows av query er 0, se documents.js
        console.log("Bruker fella har ikke tilgang lol");
        res.send("Enten har du ikke tilgang til dokumentet, eller så finnes det ikke i databasen.");
    }
})

document_router.post("/rename_document", authentication_check, async function (req, res) {
    const new_document_name = req.body.document.new_document_name;
    const new_version_hash = req.body.document.new_version_hash;
    const new_date_last_synced = req.body.document.new_date_last_synced;
    const new_date_last_modified = req.body.document.new_date_last_modified;
    const document_id = req.body.document.id;
    const user_id = req.user.id;

    const renamed_document = await rename_document(new_document_name, new_version_hash, new_date_last_synced, new_date_last_modified, document_id, user_id);
    if (renamed_document) {
        res.status(200).json({ message: "Endring av dokumentnavn var vellykket." });
    } else {
        res.status(401).json({ message: "Enten finnes ikke det oppgitte dokumentet, eller så har ikke utførende bruker tilgang."});
    }
})

export default document_router;
