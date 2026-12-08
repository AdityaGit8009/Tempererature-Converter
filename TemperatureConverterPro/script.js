document.addEventListener('DOMContentLoaded', function () {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const kelvinInput = document.getElementById('kelvin');

    function setResult(input, value) {
        input.value = Number.isFinite(value) ? String(Number(value.toFixed(2))) : '';
    }

    celsiusInput.addEventListener('input', function () {
        const celsius = celsiusInput.valueAsNumber;
        setResult(fahrenheitInput, celsius * 9 / 5 + 32);
        setResult(kelvinInput, celsius + 273.15);
    });

    fahrenheitInput.addEventListener('input', function () {
        const celsius = (fahrenheitInput.valueAsNumber - 32) * 5 / 9;
        setResult(celsiusInput, celsius);
        setResult(kelvinInput, celsius + 273.15);
    });

    kelvinInput.addEventListener('input', function () {
        const celsius = kelvinInput.valueAsNumber - 273.15;
        setResult(celsiusInput, celsius);
        setResult(fahrenheitInput, celsius * 9 / 5 + 32);
    });
});
