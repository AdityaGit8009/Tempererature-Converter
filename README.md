# Temperature Converter

Enter a temperature in Celsius, Fahrenheit, or Kelvin to update the other two fields as you type. For example, entering `0` in Celsius shows `32` in Fahrenheit and `273.15` in Kelvin. Clearing any field clears all three.

[Open the live converter](https://adityagit8009.github.io/Tempererature-Converter/)

[Open the live demo on Vercel](https://adityagit-temperature-converter.vercel.app)

## Run locally

Download or clone the repository and open [index.html](index.html) in a browser. All three application files are local, so the converter also works offline.

To serve it over HTTP with Python 3, run this command from the repository root and visit `http://localhost:8000/`.

```sh
python -m http.server 8000
```

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Opens the converter from the repository root. |
| [TemperatureConverterPro/index.html](TemperatureConverterPro/index.html) | Defines the three labeled temperature fields. |
| [TemperatureConverterPro/script.js](TemperatureConverterPro/script.js) | Handles input and converts between the three scales in vanilla JavaScript. |
| [TemperatureConverterPro/style.css](TemperatureConverterPro/style.css) | Styles the form and its layout. |
