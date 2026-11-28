## Screenshot

![MMM-LocalTemperature Screenshot](docs/images/screenshot.png)

# MMM-LocalTemperature

A MagicMirror² module that displays the current outdoor temperature using data from OpenWeatherMap.

Designed for maximum readability at a distance, the module features a large digital-clock style temperature display using the **DSEG7 Classic** font, paired with **Montserrat Light** for secondary information.

## Features

- Current temperature display in Celsius
- Automatic city name lookup from coordinates
- Optional "Feels Like" temperature
- Large digital-clock style temperature display
- Custom HEX color customization
- Configurable font sizes
- Configurable update interval
- Clean minimalist design optimized for MagicMirror²

---

## Example Display

```text
       BASEL

        12°

   FEELS LIKE 10°
```

---

## Installation

Navigate to your MagicMirror modules directory:

```bash
cd ~/MagicMirror/modules
```

Clone or copy the module into the modules directory:

```bash
git clone https://github.com/Durahl/MMM-LocalTemperature MMM-LocalTemperature
```

Install dependencies:

```bash
cd MMM-LocalTemperature
npm install
```

---

## Font Installation

### DSEG7 Classic

Download the DSEG font package:

https://github.com/keshikan/DSEG

Copy the following file:

```text
DSEG7Classic-Regular.woff2
```

into:

```text
MMM-LocalTemperature/fonts/
```

---

### Montserrat Light

Download Montserrat from Google Fonts:

https://fonts.google.com/specimen/Montserrat

Copy the following file:

```text
Montserrat-Light.woff2
```

into:

```text
MMM-LocalTemperature/fonts/
```

---

## Directory Structure

```text
MMM-LocalTemperature/
├── MMM-LocalTemperature.js
├── node_helper.js
├── MMM-LocalTemperature.css
├── package.json
└── fonts/
    ├── DSEG7Classic-Regular.woff2
    └── Montserrat-Light.woff2
```

---

## OpenWeatherMap API Key

Create a free OpenWeatherMap account:

https://openweathermap.org/

Generate an API key and add it to the module configuration.

---

## Configuration

Add the following configuration to your `config.js`:

```javascript
{
    module: "MMM-LocalTemperature",
    position: "top_left",

    config: {

        apiKey: "YOUR_OPENWEATHER_API_KEY",

        lat: 47.5596,
        lon: 7.5886,

        updateInterval: 600000,

        showFeelsLike: true,

        cityFontSize: "28px",
        tempFontSize: "140px",
        feelsLikeFontSize: "24px",

        textColor: "#A0A0A0",
        temperatureColor: "#FFB000"
    }
}
```

---

## Configuration Options

| Option | Description | Default |
|----------|-------------|----------|
| `apiKey` | OpenWeatherMap API Key | `""` |
| `lat` | Latitude coordinate | `0` |
| `lon` | Longitude coordinate | `0` |
| `updateInterval` | Refresh interval in milliseconds | `600000` |
| `showFeelsLike` | Show the feels-like temperature | `true` |
| `cityFontSize` | Font size for city name | `"28px"` |
| `tempFontSize` | Font size for temperature | `"140px"` |
| `feelsLikeFontSize` | Font size for feels-like text | `"24px"` |
| `textColor` | Color used for city and feels-like text | `"#A0A0A0"` |
| `temperatureColor` | Color used for temperature display | `"#FFB000"` |

---

## Color Customization

The module supports independent color configuration using standard HEX values.

### Default Amber Theme

```javascript
textColor: "#A0A0A0",
temperatureColor: "#FFB000"
```

### Ice Blue Theme

```javascript
textColor: "#A0A0A0",
temperatureColor: "#40CFFF"
```

### Matrix Green Theme

```javascript
textColor: "#808080",
temperatureColor: "#00FF66"
```

### Pure White Theme

```javascript
textColor: "#999999",
temperatureColor: "#FFFFFF"
```

### Retro Red Theme

```javascript
textColor: "#808080",
temperatureColor: "#FF4040"
```

---

## Fonts Used

### DSEG7 Classic

Used for the main temperature display.

Provides the seven-segment digital clock appearance seen in classic LED clocks and displays.

### Montserrat Light

Used for:

- City name
- Feels Like information

Chosen for its excellent readability and clean modern appearance.

---

## Styling

The temperature display includes a configurable glow effect based on the selected temperature color.

Example:

```css
text-shadow:
    0 0 10px currentColor,
    0 0 20px currentColor,
    0 0 30px currentColor;
```

The glow automatically follows the configured `temperatureColor`.

---

## Notes

- Temperatures are displayed in Celsius.
- Temperature values are rounded to the nearest whole degree.
- City names are automatically resolved from the supplied coordinates.
- Uses the OpenWeatherMap Current Weather API endpoint.
- Designed for readability on wall-mounted MagicMirror installations.

---

## License

MIT License
