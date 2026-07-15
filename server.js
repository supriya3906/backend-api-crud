const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect(
"mongodb://24104078_dp_user:Gdzvbkhn6igjznzX@ac-jcxzxtc-shard-00-00.y0qkrfu.mongodb.net:27017,ac-jcxzxtc-shard-00-01.y0qkrfu.mongodb.net:27017,ac-jcxzxtc-shard-00-02.y0qkrfu.mongodb.net:27017/?ssl=true&replicaSet=atlas-o0fmda-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

const itemRoutes = require('./routes/itemRoutes');

app.use('/api/items', itemRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
