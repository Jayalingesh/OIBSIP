function convertTemperature(){
    let temp = document.getElementById("temperature").value;
    let unit = document.getElementById("inputUnit").value;

    let error = document.getElementById("error");

    let celsius = document.getElementById("celsius");
    let fahrenheit = document.getElementById("fahrenheit");
    let kelvin = document.getElementById("kelvin");

    error.innerHTML = "";
    celsius.innerHTML = "";
    fahrenheit.innerHTML = "";
    kelvin.innerHTML = "";

    if(temp==""){
        error.innerHTML="Please enter a temperature.";
        return;
    }

    if(isNaN(temp)){
        error.innerHTML = "Please enter numbers only.";
        return;
    }

    temp = Number(temp);

    let C, F, K;

    if(unit=="C"){
        if(temp< -273.15){
            error.innerHTML = "Temperature cannot be below absolute zero (-273.15°C).";
            return;
        }

        C = temp;
        F = (C * 9/5) + 32;
        K = C + 273.15;
    }

    else if(unit=="F"){
        if(temp < -459.67){
            error.innerHTML="Temperature cannot be below absolute zero (-459.67°F).";
            return;
        }

        F = temp;
        C = (F - 32) * 5/9;
        K = C + 273.15;
    }

    else{
        if(temp < 0){
            error.innerHTML="Temperature cannot be below absolute zero (0 K).";
            return;
        }

        K = temp;
        C = k - 273.15;
        F = (C * 9/5) + 32;
    }

    celsius.innerHTML = "Celsius: " + C.toFixed(2) + " °C";
    fahrenheit.innerHTML = "Fahrenheit: " + F.toFixed(2) + " °F";
    kelvin.innerHTML = "Kelvin: " + K.toFixed(2) + " K";
}