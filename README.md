# XML ↔ JSON Converter

A lightweight web application built with **Node.js and Express** that converts XML documents into JSON and JSON objects into XML, with **XML Schema Definition (XSD) validation**.

The application provides a simple web interface and a REST API for performing conversions in both directions.

## Features

- **XML to JSON:** Parse XML documents and convert them into JSON objects.
- **JSON to XML:** Generate XML documents from JSON objects.
- **XSD Validation:** Validate XML documents against a provided XSD schema before completing a conversion.
- **Attribute Support:** Preserve XML attributes using the `@_` prefix convention.
- **Repeated Elements:** Handle repeated XML elements as JSON arrays.
- **REST API:** Expose conversion operations through HTTP POST endpoints.
- **Web Interface:** Simple interface for entering documents and viewing conversion results.
- **Error Handling:** Return meaningful errors for invalid XML, JSON, and schema validation failures.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web server and REST API |
| fast-xml-parser | XML parsing and XML generation |
| xerces-wasm | XSD schema validation |
| HTML5 | Web page structure |
| CSS3 | Interface styling |
| JavaScript | Frontend functionality |

## Project Structure

```text
xml_json_converter/
│
├── public/
│   ├── index.html       # Web interface
│   ├── style.css        # Interface styling
│   └── script.js        # Frontend logic
│
├── converter.js         # Conversion and validation logic
├── server.js            # Express server and API routes
│
├── package.json         # Project configuration
├── package-lock.json    # Dependency versions
├── .gitignore           # Git ignored files
└── README.md            # Project documentation
```

## Requirements

- Node.js 18 or later
- npm

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/xml-json-converter.git
```

**2. Navigate to the project directory**

```bash
cd xml-json-converter
```

**3. Install dependencies**

```bash
npm install
```

## Running the Application

Start the Express server:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

Open this address in your browser to access the converter.

## API Documentation

The application provides two REST API endpoints.

### 1. XML to JSON

**Endpoint:**

```http
POST /api/xml-to-json
```

**Request body:**

```json
{
    "xml": "<student id=\"1\"><name>Ali</name><age>22</age></student>",
    "xsd": "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">...</xs:schema>"
}
```

**Successful response:**

```json
{
    "success": true,
    "result": {
        "student": {
            "@_id": "1",
            "name": "Ali",
            "age": "22"
        }
    }
}
```

### 2. JSON to XML

**Endpoint:**

```http
POST /api/json-to-xml
```

**Request body:**

```json
{
    "json": {
        "student": {
            "@_id": "1",
            "name": "Ali",
            "age": "22"
        }
    },
    "xsd": "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">...</xs:schema>"
}
```

**Successful response:**

```json
{
    "success": true,
    "result": "<student id=\"1\">...</student>"
}
```

Both endpoints require the corresponding input document and an XSD schema.

### Error Response

If conversion or validation fails, the API returns an error response:

```json
{
    "success": false,
    "error": "Validation error message"
}
```

## XML and JSON Mapping

The converter uses the following conventions:

| XML | JSON |
|---|---|
| XML element | JSON property |
| XML attribute | Property prefixed with `@_` |
| Repeated XML elements | JSON array |
| XML text content | JSON string or value |

For example, the XML document:

```xml
<student id="1">
    <name>Ali</name>
    <age>22</age>
</student>
```

Is represented as:

```json
{
    "student": {
        "@_id": "1",
        "name": "Ali",
        "age": "22"
    }
}
```

## Validation

XSD validation is performed before returning conversion results.

The validation process checks:

- XML document syntax.
- Element and attribute definitions.
- Required elements and attributes.
- Data types.
- Element ordering.
- Occurrence constraints.

The generated XML is also validated against the supplied XSD schema.

## Future Improvements

Potential enhancements include:

- Support for uploading XML, JSON, and XSD files.
- Downloading converted documents.
- Improved error reporting with line and column information.
- Support for additional XML and JSON mapping options.
- More comprehensive automated tests.

## License

This project is available under the MIT License. Add a `LICENSE` file to the repository if you intend to distribute it under this license.