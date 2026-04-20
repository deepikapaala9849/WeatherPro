const express = require("express");
const axios = require("axios");
const cors = require("cors");
const mongoose = require("mongoose");
const Weather = require("./WeatherModel");

const app = express();
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/weatherDB");

app.get("/weather", async (req, res) => {
  const city = req.query.city;

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8ee3b0313c39d1db2e296eca65764166&units=metric`
    );

    const data = response.data;

    // Save to DB
    await Weather.create({
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].main
    });

    res.json(data);
  } catch {
    res.json({ error: "City not found" });
  }
});

// Get history
app.get("/history", async (req, res) => {
  const history = await Weather.find().sort({ date: -1 }).limit(5);
  res.json(history);
});

app.listen(5000, () => console.log("Server running"));