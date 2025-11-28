const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  client.subscribe("sensors/people");
  console.log("Subscribed to people counter");
});

client.on("message", (topic, message) => {
  console.log("People:", message.toString());
});
