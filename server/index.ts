import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// endpoint to post contact message
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;
    try {
        const record = await prisma.contactMessage.create({
            data: { name, email, message }
        });
        res.status(201).json(record);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to save message' });
    }
});

// optionally list messages (for admin)
app.get('/api/contact', async (req, res) => {
    const messages = await prisma.contactMessage.findMany({
        orderBy: { createdAt: 'desc' }
    });
    res.json(messages);
});

// endpoint to serve CV URL
app.get('/api/cv', async (req, res) => {
    const entry = await prisma.cvUpload.findFirst({ orderBy: { uploadedAt: 'desc' } });
    if (entry) {
        res.json(entry);
    } else {
        res.status(404).json({ error: 'No CV found' });
    }
});

// upload CV (just store URL/file path)
app.post('/api/cv', async (req, res) => {
    const { fileUrl } = req.body;
    try {
        const entry = await prisma.cvUpload.create({ data: { fileUrl } });
        res.status(201).json(entry);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to save CV' });
    }
});

app.listen(PORT, () => {
    console.log(`Portfolio backend listening on ${PORT}`);
});
