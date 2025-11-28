const mqtt = require("mqtt");
const client = mqtt.connect("mqtt://localhost:1883");

const TOPIC = "sensors/people";
const ID = "12113117";

client.on("connect", () => {
  console.log("People counter publisher connected");

  setInterval(() => {
    const data = {
      id: ID,
      sensor: "people_counter",
      value: Math.floor(Math.random()*10),
      time: new Date().toISOString()
    };

    client.publish(TOPIC, JSON.stringify(data));
    console.log("Published:", data);
  }, 4000);
});
