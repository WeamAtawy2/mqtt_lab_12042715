const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

const TOPIC = "sensors/humidity";
const ID = "12113117";

client.on("connect", () => {
  console.log("Humidity publisher connected");

  setInterval(() => {
    const data = {
      id: ID,
      sensor: "humidity",
      value: (30 + Math.random()*20).toFixed(1),
      time: new Date().toISOString()
    };

    client.publish(TOPIC, JSON.stringify(data));
    console.log("Published:", data);
  }, 5000);
});
