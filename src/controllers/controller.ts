import type { Request, Response } from 'express';

import prisma from '../database/prisma';
import generatorShortCode from '../helpers/generatorShortCode';

class Controller {
    static async get_pegarEredirecionar(req: Request, res: Response) {
        const { code } = req.params;
        const link = await prisma.link.findUnique({
            where: {
                shortCode: String(code)
            }
        });

        if(!link) return res.status(404).json({ error: 'Link não encontrado' });

        await prisma.link.update({
            where: {
                shortCode: String(code)
            },
            data: {
                clicks: { increment: 1 }
            }
        });

        return res.redirect(301, link.originalUrl);
    }

    static async get_pegarTodosShortCodes(req:Request, res: Response) {
        try {
            const links = await prisma.link.findMany();
            return res.status(200).json(links);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Erro interno do servidor' });
        }
    }

    static async post_criarShortCode(req: Request, res: Response) {
        let tentativas = 0;
        const { originalUrl } = req.body;
        
        if(!originalUrl) {
            return res.status(400).json({ error: 'Cadê a URL?' });
        }
        while (tentativas < 5) {
            try {

                const shortCode = generatorShortCode();

                const result = await prisma.link.create({
                    data: {
                        originalUrl,
                        shortCode: String(shortCode)
                    }          
                });

                if(result) return res.status(201).json({ shortCode: result.shortCode });

            } catch (error: any) {
                if (error.code === 'P2002') {
                    // Código de erro P2002 indica violação de chave única, ou seja, shortCode já existe
                    tentativas++;
                    console.warn(`ShortCode gerado já existe. Tentativa ${tentativas} de 5. Gerando um novo shortCode...`);
                    continue;
                } else {
                    console.error(error.message);
                    return res.status(500).json({ error: 'Erro interno do servidor' });
                }
            }
        }
        return res.status(500).json({ error: 'Não foi possível gerar um shortCode único após várias tentativas' });
    }
}

export default Controller;