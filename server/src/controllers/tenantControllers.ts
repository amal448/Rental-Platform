import { Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient();

export const getTenant = async (req: Request, res: Response): Promise<void> => {
    console.log("hfhfhfhfhf");
    
    try {
        const { cognitoId } = req.params;
        console.log("cognitoId",cognitoId);
        
        const tenant = await prisma.tenant.findUnique({
            where: { cognitoId },
            include: {
                favorites: true
            }
        })

        if (tenant) {
            res.json(tenant)
        }
        else {
            res.status(404).json({ message: "Tenant not found" })
        }
    }
    catch (error: any) {
        res.status(500).json({ message: `Error retreving tenant:${error.message}` })
    }
}
export const createTenant = async (req: Request, res: Response): Promise<void> => {

    try {
        const { cognitoId, name, email, phoneNumber } = req.body;
        const tenant = await prisma.tenant.create({
            data: {
                cognitoId, name, email, phoneNumber
            }
        })

        res.status(201).json(tenant)
    }
    catch (error: any) {
        res.status(500).json({ message: `Error retreving tenant:${error.message}` })
    }
}
export const updateTenant = async (req: Request, res: Response): Promise<void> => {

    try {
        const { cognitoId } = req.params
        const { name, email, phoneNumber } = req.body;
        const updateTenant = await prisma.tenant.update({
            where: { cognitoId },
            data: {
                name, email, phoneNumber
            }
        })

        res.status(201).json(updateTenant)
    }
    catch (error: any) {
        res.status(500).json({ message: `Error updateTenant :${error.message}` })
    }
}
