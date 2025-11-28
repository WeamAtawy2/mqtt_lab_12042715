const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  client.subscribe("sensors/humidity");
  console.log("Subscribed to humidity");
});

client.on("message", (topic, message) => {
  console.log("Humidity:", message.toString());
});
