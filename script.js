function convertTemp() {
  const inputTemp = parseFloat(document.getElementById("inputTemp").value);
  const fromUnit = document.getElementById("fromUnit").value;
  const toUnit = document.getElementById("toUnit").value;
  const resultBox = document.getElementById("result");

  if (isNaN(inputTemp)) {
    const errorMsg = "Please enter a valid number.";
    resultBox.textContent = errorMsg;
    speak(errorMsg);
    return;
  }

  let result;

  if (fromUnit === toUnit) {
    result = inputTemp;
  } else {
    // Convert from input to Celsius
    let tempInCelsius;
    if (fromUnit === "C") tempInCelsius = inputTemp;
    else if (fromUnit === "F") tempInCelsius = (inputTemp - 32) * (5 / 9);
    else if (fromUnit === "K") tempInCelsius = inputTemp - 273.15;

    // Convert from Celsius to target unit
    if (toUnit === "C") result = tempInCelsius;
    else if (toUnit === "F") result = (tempInCelsius * 9 / 5) + 32;
    else if (toUnit === "K") result = tempInCelsius + 273.15;
  }

  const resultText = `${inputTemp}°${fromUnit} = ${result.toFixed(2)}°${toUnit}`;
  resultBox.textContent = resultText;

  // 🗣️ Speak the result
  speak(`Result: ${result.toFixed(2)} degrees ${getUnitName(toUnit)}`);
}

function getUnitName(unit) {
  if (unit === "C") return "Celsius";
  if (unit === "F") return "Fahrenheit";
  if (unit === "K") return "Kelvin";
}

// 🔊 Text-to-speech function
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";

  // Wait for voices to be loaded
  const voices = speechSynthesis.getVoices();

  // Try to select a female voice
  const femaleVoice = voices.find(voice =>
    voice.name.toLowerCase().includes("female") ||
    voice.name.toLowerCase().includes("woman") ||
    voice.name.toLowerCase().includes("samantha") || // Popular female voice on macOS
    voice.name.toLowerCase().includes("zira")        // Female voice on Windows
  );

  if (femaleVoice) {
    utterance.voice = femaleVoice;
  }

  window.speechSynthesis.speak(utterance);
}

