require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/traffic", async (req, res) => {

  try {

    const API_KEY = process.env.API_KEY;

    const url = `https://511ny.org/api/getevents?key=${API_KEY}&format=json`;

    const response = await fetch(url);

    const data = await response.json();

    res.json(data);

  } catch (error) {

    console.error(error);
    res.status(500).json({ error: "Failed to fetch traffic data" });

  }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Traffic proxy server is running on port ${PORT}`);
});