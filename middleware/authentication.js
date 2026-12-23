import jsonwebtoken from "jsonwebtoken";
import "dotenv/config.js"; // rar måte å importe den på :thinking: - https://stackoverflow.com/questions/64620877/cant-use-dotenv-with-es6-modules

export function authentication_check(req, res, next) {
    console.log("Sjekker om bruker er autentisert.");
    const authentication_header = req.body?.authentication // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining

    // sjekk hvis authentication tokenen ikke ble oppgitt
    if (!authentication_header || !authentication_header.startsWith('Bearer ')) {
        console.log("Request authentication header ble ikke oppgitt, eller starter ikke med 'Bearer'");
        return res.status(401).json({
            message: "Authentication token kreves. Token er enten ikke oppgitt, eller formatert feil."
        });
    }
    const token = authentication_header.split(' ')[1]; // splitter authentication header ved mellomrom, og selecter kun tokenen (som er [1], da [0] blir 'Bearer' teksten);

    try {
        const decoded_token = jsonwebtoken.decode(token, process.env.JSONWEBTOKEN_PRIVATE_KEY); // hvis den er successful returnerer den et objekt med dataen fra tokenen, og hvis den feilet så returnerer den null

        // sjekker hvis decode av token var vellykket
        if (decoded_token) {
            req.user = decoded_token;
            next();
        } else {
            console.log("Autentiseringstoken er ugyldig!");
            return res.status(401).json({
                message: "Autentiseringstoken er ugyldig. Kommer den fra OPN?"
            });
        }
    } catch {
        console.log("Oppgitt token er ugyldig eller utgått.");
        res.status(401).json({
            message: "Oppgitt token er ugyldig eller utgått."
        });
    }
}
