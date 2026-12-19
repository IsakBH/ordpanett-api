import express from "express";

const app = express();
const document_router = express.Router();

document_router.get("/new_document", async function (req, res, next) {
    res.send("Fella prøver å lage nytt dokument lol");
})

export default document_router;
