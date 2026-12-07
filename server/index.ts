import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const app = express();
let prisma: any;
try {
    prisma = new PrismaClient();
} catch {
    console.warn('[AI Studio] Database not connected — using mock');
    const noOp = {
        findMany: async () => [],
        findFirst: async () => null,
        findUnique: async () => null,
        create: async (d: any) => d?.data ?? {},
        update: async (d: any) => d?.data ?? {},
        delete: async () => ({}),
    };
    prisma = new Proxy({}, { get: () => noOp });
}
const PORT = Number(process.env.PORT) || 4000;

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
    try {
        const messages = await prisma.contactMessage.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(messages);
    } catch (err) {
        console.error(err);
        res.json([]);
    }
});

// endpoint to serve CV URL
app.get('/api/cv', async (req, res) => {
    try {
        const entry = await prisma.cvUpload.findFirst({ orderBy: { uploadedAt: 'desc' } });
        if (entry) {
            res.json(entry);
        } else {
            res.status(404).json({ error: 'No CV found' });
        }
    } catch (err) {
        console.error(err);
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

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio backend listening on ${PORT}`);
});
