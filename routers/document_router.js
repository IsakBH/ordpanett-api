import express from "express";
import { authentication_check } from "../middleware/authentication.js";

const app = express();
const document_router = express.Router();

document_router.post("/new_document", authentication_check, async function (req, res, next) {
    res.send("Fella prøver å lage nytt dokument lol");
})

export default document_router;
