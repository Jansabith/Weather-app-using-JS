// async function getWeather() {
//   const city = document.getElementById("city").value;
//   const apiKey = "cbecda043b2b4e469f095855260704";

//   // convert user input safely (handles caps/small)
//   const formattedCity = city.trim();

//   const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${formattedCity}&aqi=no`;

//   try {
//     // wait for API response
//     const response = await fetch(url);

//     // convert to JSON
//     const data = await response.json();

//     // display result
//     document.getElementById("result").innerHTML = `
//       <h2>${data.location.name}, ${data.location.country}</h2>
//       <p>🌡️ Temp: ${data.current.temp_c} °C</p>
//       <p>🌥️ Condition: ${data.current.condition.text}</p>
//       <img src="${data.current.condition.icon}" />
//     `;

//   } catch (error) {
//     document.getElementById("result").innerHTML = "❌ Error fetching data";
//     console.log(error);
//   }
// }



async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const resultDiv = document.getElementById("result");

  const apiKey = "cbecda043b2b4e469f095855260704";

  if (!city) {
    resultDiv.innerHTML = "⚠️ Please enter a city name";
    return;
  }

  

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      resultDiv.innerHTML = "❌ City not found";
      return;
    }

    resultDiv.innerHTML = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <p>🌡️ ${data.current.temp_c} °C</p>
      <p>🌥️ ${data.current.condition.text}</p>
      <img src="${data.current.condition.icon}" />
    `;

  } catch (error) {
    resultDiv.innerHTML = "❌ Error fetching data";
    console.log(error);
  }
}