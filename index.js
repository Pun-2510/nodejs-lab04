require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const MONGO_URI = process.env.MONGODB_URI || 'http://localhost:27017';
const client = new MongoClient(MONGO_URI);
const DB_NAME = process.env.DB_NAME || 'db-502094';

async function connectToDatabase() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

connectToDatabase();

const db = client.db(DB_NAME);
const col_agents = db.collection('agents');

let fake_data = [
  {name: 'Sunna', attribute: 'Physical', speciality: 'Support', faction: 'Angels of Delusion'},
  {name: 'Dialyn', attribute: 'Physical', speciality: 'Stun', faction: 'Krampus Compliance Authority'},
  {name: 'Ye Shunguang', attribute: 'Honed Edge', speciality: 'Attack', faction: 'Yunkui Summit'},
];

async function insertFakeData() {
    try {
        if ((await col_agents.countDocuments({})) === 0) {
            console.log('Inserting fake data into "agents" collection...');
            await col_agents.insertMany(fake_data);
        }
    } catch (error) {
        console.error('Error inserting fake data:', error);
    }
}

insertFakeData();

async function fetchAndLogAgents() {
    try {
        const agents = await col_agents.find({}).toArray();
        await console.log('All agents in the collection:', agents);
    } catch (error) {
        console.error('Error fetching agents:', error);
    }
}

fetchAndLogAgents();

app.use(cors());
app.use(express.json());

PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Zenless Zen Zero!</h1>');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})