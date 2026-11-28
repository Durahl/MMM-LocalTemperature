Module.register("MMM-LocalTemperature", {

    defaults: {
        apiKey: "",

        lat: 0,
        lon: 0,

        updateInterval: 10 * 60 * 1000,

        showFeelsLike: true,

        cityFontSize: "28px",
        tempFontSize: "140px",
        feelsLikeFontSize: "24px",

        textColor: "#A0A0A0",
        temperatureColor: "#FFB000"
    },

    start() {

        this.city = "--";
        this.temperature = "--";
        this.feelsLike = "--";

        this.fetchWeather();

        setInterval(() => {
            this.fetchWeather();
        }, this.config.updateInterval);
    },

    fetchWeather() {

        this.sendSocketNotification("GET_TEMPERATURE", {
            apiKey: this.config.apiKey,
            lat: this.config.lat,
            lon: this.config.lon
        });
    },

    socketNotificationReceived(notification, payload) {

        if (notification === "TEMPERATURE_RESULT") {

            this.city = payload.city;
            this.temperature = payload.temperature;
            this.feelsLike = payload.feelsLike;

            this.updateDom(500);
        }
    },

    getStyles() {
        return ["MMM-LocalTemperature.css"];
    },

    getDom() {

        const wrapper = document.createElement("div");
        wrapper.className = "lt-wrapper";

        const city = document.createElement("div");
        city.className = "lt-city";
        city.innerHTML = this.city;

        city.style.color = this.config.textColor;
        city.style.fontSize = this.config.cityFontSize;

        wrapper.appendChild(city);

        const temp = document.createElement("div");
        temp.className = "lt-temp";
        temp.innerHTML = `${this.temperature}°`;

        temp.style.color = this.config.temperatureColor;
        temp.style.fontSize = this.config.tempFontSize;

        wrapper.appendChild(temp);

        if (this.config.showFeelsLike) {

            const feels = document.createElement("div");

            feels.className = "lt-feels";
            feels.innerHTML = `FEELS LIKE ${this.feelsLike}°`;

            feels.style.color = this.config.textColor;
            feels.style.fontSize = this.config.feelsLikeFontSize;

            wrapper.appendChild(feels);
        }

        return wrapper;
    }
});