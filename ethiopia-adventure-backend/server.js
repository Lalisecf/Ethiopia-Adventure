const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const experiences = [
    { id: 1, title: "Simien Mountains Trek", description: "Hike through Ethiopia's stunning mountains.", price: 120 },
    { id: 2, title: "Blue Nile Falls Adventure", description: "Enjoy the breathtaking waterfalls.", price: 80 },
  ];
  
  app.get("/api/experiences", (req, res) => {
    res.json(experiences);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
