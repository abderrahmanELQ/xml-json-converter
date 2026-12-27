
const express = require("express");
const path = require("path");

const { xmlToJson, jsonToXml } = require("./converter");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "2mb" }));

app.use(express.static(path.join(__dirname, "public")));

// XML -> JSON
app.post("/api/xml-to-json", async (req, res) => {
    try {
        const { xml, xsd } = req.body;

        if (!xml || !xsd) {
            return res.status(400).json({
                success: false,
                error: "XML and XSD are required"
            });
        }

        const result = await xmlToJson(xml, xsd);

        res.json({
            success: true,
            result
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// JSON -> XML
app.post("/api/json-to-xml", async (req, res) => {
    try {
        const { json, xsd } = req.body;

        if (!json || !xsd) {
            return res.status(400).json({
                success: false,
                error: "JSON and XSD are required"
            });
        }

        const result = await jsonToXml(json, xsd);

        res.json({
            success: true,
            result
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
