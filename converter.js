const { XMLParser, XMLBuilder, XMLValidator } = require("fast-xml-parser");
const { validate } = require("xerces-wasm");

const options = {
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    textNodeName: "#text",
    parseTagValue: false,
    parseAttributeValue: false,
    format: true
};

const parser = new XMLParser(options);
const builder = new XMLBuilder(options);

async function validateXML(xml, xsd) {
    const syntax = XMLValidator.validate(xml);

    if (syntax !== true) {
        throw new Error("Invalid XML: " + syntax.err.msg);
    }

    const result = await validate(xml, xsd);

    if (!result.valid) {
        const errors = [...result.parseErrors, ...result.schemaErrors];
        throw new Error(errors.map(e => e.message).join("\n"));
    }

    return true;
}

async function xmlToJson(xml, xsd) {
    await validateXML(xml, xsd);
    return parser.parse(xml);
}

async function jsonToXml(json, xsd) {
    const data = typeof json === "string" ? JSON.parse(json) : json;

    const xml = builder.build(data);

    await validateXML(xml, xsd);

    return xml;
}

module.exports = {
    xmlToJson,
    jsonToXml,
    validateXML
};
