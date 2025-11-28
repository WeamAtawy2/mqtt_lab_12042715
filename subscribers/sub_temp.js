const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  client.subscribe("sensors/temperature");
  console.log("Subscribed to temperature");
});

client.on("message", (topic, message) => {
  console.log("Temp:", message.toString());
});
