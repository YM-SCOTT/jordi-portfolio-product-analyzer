
import { DataSource } from "typeorm";

import { Producto } from "../entities/Producto.js";
import { BaseRepository } from "./BaseRepository.js";

/**
 * Repository de Producto.
 *
 * Gestiona las consultas del catálogo de productos,
 * incluyendo su clasificación por tipo.
 */
export class ProductoRepository extends BaseRepository<Producto> {

    constructor(dataSource: DataSource) {
        super(dataSource, Producto);
    }

    /**
     * Obtiene todos los productos con su tipo correspondiente,
     * ordenados por código.
     */
    async findAllWithTipo(): Promise<Producto[]> {
        return this.findAll({
            relations: {
                TipoProducto: true,
            },
            order: {
                Codigo: "ASC",
            },
        });
    }

    /**
     * Obtiene únicamente los productos activos,
     * incluyendo su tipo de producto.
     */
    async findActiveCatalog(): Promise<Producto[]> {
        return this.findAll({
            where: {
                Estado: "ACTIVO",
            },
            relations: {
                TipoProducto: true,
            },
            order: {
                IdTipoProducto: "ASC",
                Nombre: "ASC",
            },
        });
    }

    /**
     * Busca un producto mediante su código único,
     * incluyendo su tipo de producto.
     */
    async findByCodigo(
        codigo: string,
    ): Promise<Producto | null> {
        return this.findOne({
            where: {
                Codigo: codigo,
            },
            relations: {
                TipoProducto: true,
            },
        });
    }
}
