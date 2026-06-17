export function generateAdvisory({ weather, crop, soil }: any) {
let adv: string[] = [];


// WEATHER-BASED
if (weather?.main?.temp > 35) adv.push("High heat: irrigate early morning.");
if (weather?.rain) adv.push("Rain expected: avoid spraying today.");


// CROP BASED
if (crop === "Wheat") adv.push("Ideal time for light irrigation.");
if (crop === "Rice") adv.push("Maintain 2-3 cm water in field.");


// SOIL BASED
if (soil === "Sandy") adv.push("Increase irrigation frequency due to sandy soil.");
if (soil === "Clay") adv.push("Avoid overwatering in clay soil.");


return adv;
}