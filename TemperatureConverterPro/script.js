document.addEventListener('DOMContentLoaded', function () {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const kelvinInput = document.getElementById('kelvin');

    celsiusInput.addEventListener('input', function () {
        const celsiusValue = parseFloat(celsiusInput.value);
        if (!isNaN(celsiusValue)) {
            fahrenheitInput.value = (celsiusValue * 9 / 5) + 32;
            kelvinInput.value = celsiusValue + 273.15;
        } else {
            fahrenheitInput.value = '';
            kelvinInput.value = '';
        }
    });

    fahrenheitInput.addEventListener('input', function () {
        const fahrenheitValue = parseFloat(fahrenheitInput.value);
        if (!isNaN(fahrenheitValue)) {
            celsiusInput.value = (fahrenheitValue - 32) * 5 / 9;
            kelvinInput.value = (fahrenheitValue - 32) * 5 / 9 + 273.15;
        } else {
            celsiusInput.value = '';
            kelvinInput.value = '';
        }
    });

    kelvinInput.addEventListener('input', function () {
        const kelvinValue = parseFloat(kelvinInput.value);
        if (!isNaN(kelvinValue)) {
            celsiusInput.value = kelvinValue - 273.15;
            fahrenheitInput.value = (kelvinValue - 273.15) * 9 / 5 + 32;
        } else {
            celsiusInput.value = '';
            fahrenheitInput.value = '';
        }
    });
});