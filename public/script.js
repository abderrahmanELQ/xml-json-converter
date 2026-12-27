
async function convert(endpoint, inputId, outputId, isXml) {
    const input = document.getElementById(inputId).value;
    const xsd = document.getElementById("xsd").value;
    const output = document.getElementById(outputId);

    try {
        const body = isXml
            ? { xml: input, xsd }
            : { json: input, xsd };

        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        output.className = "";
        output.textContent = isXml
            ? JSON.stringify(data.result, null, 4)
            : data.result;

    } catch (error) {
        output.className = "error";
        output.textContent = error.message;
    }
}

document.getElementById("toJson").addEventListener("click", () => {
    convert("/api/xml-to-json", "xml", "jsonResult", true);
});

document.getElementById("toXml").addEventListener("click", () => {
    convert("/api/json-to-xml", "json", "xmlResult", false);
});
