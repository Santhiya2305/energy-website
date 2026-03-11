// create map

var map = L.map('map').setView([20, 0], 2);

// add map layer

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:18
}).addTo(map);


// marker arrays

var renewableMarkers = [];
var nonrenewableMarkers = [];


// -------- RENEWABLE PLANTS --------

renewableMarkers.push(
L.marker([9.3567,78.3642]).bindPopup("Kamuthi Solar Power Plant - India")
);

renewableMarkers.push(
L.marker([8.2550,77.5580]).bindPopup("Muppandal Wind Farm - India")
);

renewableMarkers.push(
L.marker([30.3780,78.4800]).bindPopup("Tehri Hydropower Plant - India")
);

renewableMarkers.push(
L.marker([38.7749,-122.7590]).bindPopup("Geysers Geothermal Plant - USA")
);

renewableMarkers.push(
L.marker([63.0881,21.6158]).bindPopup("Alholmens Biomass Plant - Finland")
);

renewableMarkers.push(
L.marker([37.3122,126.6090]).bindPopup("Sihwa Lake Tidal Power - South Korea")
);

renewableMarkers.push(
L.marker([41.3500,-8.7500]).bindPopup("Aguçadoura Wave Farm - Portugal")
);

renewableMarkers.push(
L.marker([37.4210,140.9900]).bindPopup("Fukushima Hydrogen Energy Plant - Japan")
);

renewableMarkers.push(
L.marker([26.2124,127.6809]).bindPopup("Kumejima Ocean Thermal Plant - Japan")
);

renewableMarkers.push(
L.marker([18.5204,73.8567]).bindPopup("Pune Biogas Plant - India")
);


// -------- NON RENEWABLE PLANTS --------

nonrenewableMarkers.push(
L.marker([11.6110,79.4760]).bindPopup("Neyveli Thermal Power Station - India")
);

nonrenewableMarkers.push(
L.marker([26.6050,50.1650]).bindPopup("Ras Tanura Oil Refinery - Saudi Arabia")
);

nonrenewableMarkers.push(
L.marker([17.5750,73.1800]).bindPopup("Dabhol Gas Power Plant - India")
);

nonrenewableMarkers.push(
L.marker([8.1660,77.7120]).bindPopup("Kudankulam Nuclear Power Plant - India")
);

nonrenewableMarkers.push(
L.marker([11.6234,92.7265]).bindPopup("Port Blair Diesel Power Plant")
);

nonrenewableMarkers.push(
L.marker([22.4707,70.0577]).bindPopup("Jamnagar Oil Refinery - India")
);

nonrenewableMarkers.push(
L.marker([29.8680,-94.9200]).bindPopup("Mont Belvieu Gas Processing Plant - USA")
);

nonrenewableMarkers.push(
L.marker([12.9141,74.8560]).bindPopup("Mangalore Refinery - India")
);

nonrenewableMarkers.push(
L.marker([39.3200,-108.2500]).bindPopup("Green River Oil Shale Project - USA")
);

nonrenewableMarkers.push(
L.marker([53.2370,-7.7120]).bindPopup("West Offaly Peat Power Plant - Ireland")
);


// show all markers

function showAll(){

renewableMarkers.forEach(function(marker){
marker.addTo(map);
});

nonrenewableMarkers.forEach(function(marker){
marker.addTo(map);
});

}


// show renewable only

function showRenewable(){

nonrenewableMarkers.forEach(function(marker){
map.removeLayer(marker);
});

renewableMarkers.forEach(function(marker){
marker.addTo(map);
});

}


// show nonrenewable only

function showNonRenewable(){

renewableMarkers.forEach(function(marker){
map.removeLayer(marker);
});

nonrenewableMarkers.forEach(function(marker){
marker.addTo(map);
});

}


// load all markers initially

window.onload = showAll;