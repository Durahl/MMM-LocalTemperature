const NodeHelper = require("node_helper");
const axios = require("axios");

module.exports = NodeHelper.create({

    socketNotificationReceived(notification, payload) {

        if (notification !== "GET_TEMPERATURE") {
            return;
        }

        const url =
            `https://api.openweathermap.org/data/2.5/weather` +
            `?lat=${payload.lat}` +
            `&lon=${payload.lon}` +
            `&units=metric` +
            `&appid=${payload.apiKey}`;

        axios.get(url)

            .then(response => {

                this.sendSocketNotification(
                    "TEMPERATURE_RESULT",
                    {
                        city: response.data.name,
                        temperature: Math.round(response.data.main.temp),
                        feelsLike: Math.round(response.data.main.feels_like)
                    }
                );
            })

            .catch(error => {

                console.error(
                    "[MMM-LocalTemperature]",
                    error.message
                );
            });
    }
});