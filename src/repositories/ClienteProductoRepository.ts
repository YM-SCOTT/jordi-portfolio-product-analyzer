
import { DataSource } from "typeorm";

import { ClienteProducto } from "../entities/ClienteProducto.js";
import { BaseRepository } from "./BaseRepository.js";

/**
 * Repository de ClienteProducto.
 *
 * Gestiona las consultas relacionadas con los contratos
 * entre clientes y productos.
 */
export class ClienteProductoRepository
    extends BaseRepository<ClienteProducto> {

    constructor(dataSource: DataSource) {
        super(dataSource, ClienteProducto);
    }

    /**
     * Obtiene todos los contratos con sus relaciones:
     * Cliente, Ciudad, Producto y TipoProducto.
     */
    async findAllWithDetails(): Promise<ClienteProducto[]> {
        return this.findAll({
            relations: {
                Cliente: {
                    Ciudad: true,
                },
                Producto: {
                    TipoProducto: true,
                },
            },
            order: {
                IdContrato: "ASC",
            },
        });
    }

    /**
     * Obtiene los contratos de un cliente específico,
     * incluyendo los datos del producto y su tipo.
     */
    async findByClienteId(
        idCliente: number,
    ): Promise<ClienteProducto[]> {
        return this.findAll({
            where: {
                IdCliente: idCliente,
            },
            relations: {
                Producto: {
                    TipoProducto: true,
                },
            },
            order: {
                FechaApertura: "DESC",
            },
        });
    }
}
