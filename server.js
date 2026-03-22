const express = require("express");
const convert = require("xml-js");

const app = express();
app.use(express.json());

// endpoint de ejemplo
app.post("/convert", (req, res) => {
    const { data } = req.body;
    const result = data.toUpperCase();
    res.json({ result });
});

app.post("/convertXMLToJSON", (req, res) => {
    const { data } = req.body;

    try {
        const result = convert.xml2json(data, { compact: true, ignoreAttributes: true });
        res.json({ result });
    } catch (error) {
        res.status(400).json({ error: "Error al convertir XML a JSON" });
    }
});

app.post("/convertJsonToXml", (req, res) => {
    const { data } = req.body;

    try {
        // Si data es string, parseamos a JSON, si no, lo usamos directamente
        const jsondata = typeof data === "string" ? JSON.parse(data) : data;
        const result = convert.json2xml(jsondata, { compact: true, ignoreAttributes: true });
        res.json({ result });
    } catch (error) {
        res.status(400).json({ error: "Error al convertir JSON a XML" });
    }
});

app.use(express.static('public'));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor escoltant al port ${PORT}`);
});