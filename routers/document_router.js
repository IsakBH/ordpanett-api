import express from "express";
import { authentication_check } from "../middleware/authentication.js";
import { create_new_document } from "../handlers/documents.js";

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

export default document_router;
