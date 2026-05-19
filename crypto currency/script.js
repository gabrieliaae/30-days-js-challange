const API_KEY = "33b51d9dd87248eca04c4c144e525110";

fetch("https://pro-api.coinmarketcap.com", {
    method: "GET",
    headers: {
    "X-CMC_PRO_API_KEY": API_KEY,
    "Accept": "application/json"
}
})
    .then(response => response.json())
    .then(data => {
    console.log(data);
})
    .catch(error => {
    console.error("Error:", error);
    });
    