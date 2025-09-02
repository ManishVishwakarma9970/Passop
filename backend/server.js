const express = require('express');
const dotenv = require('dotenv');
const { MongoClient, ObjectId } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');

dotenv.config();

// MongoDB Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(cors());

async function main() {
    await client.connect();
    console.log("✅ Connected successfully to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection('documents');

    // ✅ Get all passwords
    app.get('/', async (req, res) => {
        try {
            const findResult = await collection.find({}).toArray();
            res.json(findResult);
        } catch (err) {
            res.status(500).json({ success: false, error: err.message });
        }
    });

    // ✅ Add new password
    app.post('/', async (req, res) => {
        try {
            const result = await collection.insertOne(req.body);
            res.json({ success: true, insertedId: result.insertedId });
        } catch (err) {
            res.status(500).json({ success: false, error: err.message });
        }
    });

    // ✅ Update password (Edit)
    app.put('/:id', async (req, res) => {
        try {
            const { site, username, password } = req.body;
            const result = await collection.updateOne(
                { _id: new ObjectId(req.params.id) },
                { $set: { site, username, password } }
            );

            if (result.matchedCount === 0) {
                return res.status(404).json({ success: false, message: "Password not found" });
            }
            res.json({ success: true, updatedId: req.params.id });
        } catch (err) {
            res.status(500).json({ success: false, error: err.message });
        }
    });

    // ✅ Delete password
    app.delete('/:id', async (req, res) => {
        try {
            const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
            if (result.deletedCount === 0) {
                return res.status(404).json({ success: false, message: "Password not found" });
            }
            res.json({ success: true, deletedId: req.params.id });
        } catch (err) {
            res.status(500).json({ success: false, error: err.message });
        }
    });

    app.listen(port, () => {
        console.log(`🚀 Server running at http://localhost:${port}`);
    });
}

main().catch(console.error);
