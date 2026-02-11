import { CONFIG, fetchWeather, fetchAircraft, getRunways } from "./airports.js";

async function init() {
    for (const airport of CONFIG.airports) {
        await displayWeather(airport);
        displayRunways(airport);
        await displayAircraft(airport);
        displayNoiseMonitors(airport);
    }
}

async function displayWeather(airport) {
    const container = document.getElementById(`weather-${airport.code}`);
    container.innerHTML = `<h3>${airport.name}</h3><p>Chargement météo…</p>`;

    try {
        const data = await fetchWeather(airport);
        container.innerHTML = `
            <h3>${airport.name}</h3>
            <p><strong>${data.weather.description}</strong></p>
            <p>Temp: ${data.weather.temp}°C</p>
            <p>Vent: ${data.weather.wind_speed} km/h</p>
        `;
    } catch (err) {
        container.innerHTML += `<p>Erreur météo</p>`;
    }
}

function displayRunways(airport) {
    const container = document.getElementById(`runways-${airport.code}`);
    const runways = getRunways(airport);
    container.innerHTML = `<h3>${airport.name}</h3><ul>${runways.map(r => `<li>${r}</li>`).join("")}</ul>`;
}

async function displayAircraft(airport) {
    const container = document.getElementById(`aircrafts-${airport.code}`);
    container.innerHTML = `<h3>${airport.name}</h3><p>Chargement avions…</p>`;

    try {
        const flights = await fetchAircraft(airport);
        if (!flights?.length) {
            container.innerHTML += `<p>Aucun avion confirmé.</p>`;
            return;
        }
        container.innerHTML = `
            <h3>${airport.name}</h3>
            <ul>${flights.map(f => `<li>${f.callsign} – ${f.origin}</li>`).join("")}</ul>
        `;
    } catch {
        container.innerHTML += `<p>Erreur récupération avions</p>`;
    }
}

function displayNoiseMonitors(airport) {
    const container = document.getElementById(`noise-${airport.code}`);
    const monitors = CONFIG.noiseMonitors[airport.code] || [];
    container.innerHTML = `
        <h3>${airport.name}</h3>
        <ul>${monitors.map(m => `<li>${m.name} (${m.lat}, ${m.lon})</li>`).join("")}</ul>
    `;
}

window.addEventListener("DOMContentLoaded", init);
