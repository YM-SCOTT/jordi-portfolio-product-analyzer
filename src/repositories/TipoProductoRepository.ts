
import { DataSource } from "typeorm";

import { TipoProducto } from "../entities/TipoProducto.js";
import { BaseRepository } from "./BaseRepository.js";

/**
 * Repository de TipoProducto.
 *
 * Gestiona las consultas relacionadas con las
 * categorías o clasificaciones de productos.
 */
export class TipoProductoRepository
    extends BaseRepository<TipoProducto> {

    constructor(dataSource: DataSource) {
        super(dataSource, TipoProducto);
    }

    /**
     * Obtiene todos los tipos de producto,
     * ordenados alfabéticamente por nombre.
     */
    async findAllOrdered(): Promise<TipoProducto[]> {
        return this.findAll({
            order: {
                Nombre: "ASC",
            },
        });
    }
}
