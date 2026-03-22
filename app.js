const btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
    const text = document.getElementById("input").value;
    const res = await fetch("/convert", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("output").value = json.result;
});

const btnXMLtoJson = document.getElementById("btnXMLtoJson");
btnXMLtoJson.addEventListener("click", async () => {
    const text = document.getElementById("input").value;
    const res = await fetch("/convertXMLToJSON", {  // Corregido: mayúsculas consistentes
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("output").value = json.result;
});

const btnJsonToXML = document.getElementById("btnJsonToXML");
btnJsonToXML.addEventListener("click", async () => {
    const text = document.getElementById("input").value;
    const res = await fetch("/convertJsonToXml", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("output").value = json.result;
});