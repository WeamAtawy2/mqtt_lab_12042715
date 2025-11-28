const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

const TOPIC = "sensors/temperature";
const ID = "12113117";

client.on("connect", () => {
  console.log("Temperature publisher connected");

  setInterval(() => {
    const data = {
      id: ID,
      sensor: "temperature",
      value: (20 + Math.random()*10).toFixed(1),
      time: new Date().toISOString()
    };

    client.publish(TOPIC, JSON.stringify(data));
    console.log("Published:", data);
  }, 3000);
});
