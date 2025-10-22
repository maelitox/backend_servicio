import type { Request, Response } from "express";
import Servicio from "../models/servicio.js";

export const getServices = async (req: Request, res: Response) => {
    const listServices = await Servicio.findAll();
    res.json(listServices);
}

export const getService = async (req: Request, res: Response) => {
    const { id } = req.params;
    const service = await Servicio.findByPk(id);
    if (service) {
        res.json(service)
    } else {
        res.status(404).json({
            msg: `No existe un servicio con el id: ${id}`
        })
    }
}

export const deleteService = async (req: Request, res: Response) => {
    const { id } = req.params;
    const service = await Servicio.findByPk(id);
    if (service) {
        await service.destroy();
        res.json({
            msg: 'El servicio se eliminó con éxito!'
        })
    } else {
        res.status(404).json({
            msg: `No existe un servicio con el id: ${id}`
        })
    }
}

export const postService = async (req: Request, res: Response) => {
    const { body } = req;
    try {
        await Servicio.create(body);
        res.json({
            msg: 'El servicio se registro con éxito!'
        })
    } catch (error) {
        console.log(error);
        res.json({
            msg: 'Upps! Ocurrio un error, comuniquese con soporte técnico'
        })
    }
}

export const updateService = async (req: Request, res: Response) => {
    const { body } = req;
    const { id } = req.params;
    try {
        const service = await Servicio.findByPk(id);
        if (service) {
            await service.update(body);
            res.json({
                msg: 'El servicio se actualizo con éxito!'
            })
        } else {
            res.status(404).json({
                msg: `No existe un servicio con el id: ${id}`
            })
        }
    } catch (error) {
        console.log(error);
        res.json({
            msg: 'Upps! Ocurrio un error, comuniquese con soporte tecnico'
        })
    }
}