// 1. Convert Celsius to Fahrenheit
function celsiusToFahrenheit(tempCelsius) {
  return (tempCelsius * 9) / 5 + 32;
}

// 2. Convert Celsius to Kelvin
function celsiusToKelvin(tempCelsius) {
  return tempCelsius + 273.15;
}

// 3. Print the weather report
function printWeatherReport(cityName, tempCelsius) {
  let tempFahrenheit = celsiusToFahrenheit(tempCelsius);
  let tempKelvin = celsiusToKelvin(tempCelsius);

  console.log("Weather Report for " + cityName);
  console.log("Temperature: " + tempCelsius + "°C");
  console.log("Temperature: " + tempFahrenheit + "°F");
  console.log("Temperature: " + tempKelvin + "K");

  if (tempCelsius < 0) {
    console.log("Status: Freezing");
  } else if (tempCelsius < 10) {
    console.log("Status: Cold");
  } else if (tempCelsius < 20) {
    console.log("Status: Mild");
  } else if (tempCelsius < 30) {
    console.log("Status: Warm");
  } else {
    console.log("Status: Hot");
  }

  console.log("---");
}

// 4. Calculate wind chill
function calculateWindChill(windSpeed, cityName, tempCelsius) {
  let windChill =
    13.12 +
    0.6215 * tempCelsius -
    11.37 * Math.pow(windSpeed, 0.16) +
    0.3965 * tempCelsius * Math.pow(windSpeed, 0.16);

  console.log("Wind chill in " + cityName + ": " + windChill.toFixed(2) + "°C");
}

// 5. Call the functions
printWeatherReport("Amsterdam", 22);
printWeatherReport("Berlin", 15);
printWeatherReport("Copenhagen", -5);
printWeatherReport("Sana'a", 20);
printWeatherReport("Riyad", 30);

calculateWindChill(15, "Amsterdam", 22);
calculateWindChill(20, "Berlin", 15);
calculateWindChill(25, "Copenhagen", -5);
calculateWindChill(22, "Sana'a", 20);
calculateWindChill(25, "Riyad", 30);
