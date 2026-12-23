import express from "express";
import { authentication_check } from "../middleware/authentication.js";
import { create_new_document, get_documents } from "../handlers/documents.js";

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
    res.send(document_to_be_deleted);
})

export default document_router;
