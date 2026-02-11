export const CONFIG = {
    weatherApiKey: "ersegQzkf2Dfal-o26B4b5uzMrXBeHK2jOpOaY7nffc",
    aviationApiKey: "f906d7a42011f1752112a2e10a1d827e",

    airports: [
        { code: "EBLG", name: "Liège Airport", lat: 50.637, lon: 5.443 },
        { code: "EBCI", name: "Charleroi Airport", lat: 50.459, lon: 4.453 }
    ],

    // Exemple de sonomètres autour d’EBLG / EBCI
    noiseMonitors: {
        EBLG: [
            { id: "LM1", name: "Sonomètre Liège Nord", lat: 50.65, lon: 5.45 },
            { id: "LM2", name: "Sonomètre Liège Sud", lat: 50.62, lon: 5.43 }
        ],
        EBCI: [
            { id: "CM1", name: "Sonomètre Charleroi Ouest", lat: 50.46, lon: 4.44 },
            { id: "CM2", name: "Sonomètre Charleroi Est", lat: 50.46, lon: 4.47 }
        ]
    }
};
