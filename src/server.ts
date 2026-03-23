import e from "express";
import prisma from "./database/prisma";
import { randomBytes } from "node:crypto";


const app = e();

app.use(e.json());

app.post('/shorten', async (req, res) => {
    const { originalUrl } = req.body;

    if(!originalUrl) {
        return res.status(400).json({ error: 'Cadê a URL?' });
    }

    const shortCode = randomBytes(3).toString('hex');

    const link = await prisma.link.create({
        data: {
            originalUrl,
            shortCode
        }
    });
    
    return res.status(201).json(link);    
});

app.get('/:code', async (req, res) => {
    const { code } = req.params;
    const link = await prisma.link.findFirst({
        where: {
            shortCode: code
        }
    });

    if(!link) return res.status(404).send('Link não encontrado');

    return res.redirect(link.originalUrl);
});


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});