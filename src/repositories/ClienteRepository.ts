
import { DataSource } from "typeorm";

import { Cliente } from "../entities/Cliente.js";
import { BaseRepository } from "./BaseRepository.js";

/**
 * Repository de Cliente.
 *
 * Gestiona las consultas específicas de los clientes,
 * incluyendo sus ciudades, contratos y productos asociados.
 */
export class ClienteRepository extends BaseRepository<Cliente> {

    constructor(dataSource: DataSource) {
        super(dataSource, Cliente);
    }

    /**
     * Obtiene todos los clientes con sus relaciones:
     * Ciudad, Contratos, Producto y TipoProducto.
     */
    async findAllWithRelations(): Promise<Cliente[]> {
        return this.findAll({
            relations: {
                Ciudad: true,
                Contratos: {
                    Producto: {
                        TipoProducto: true,
                    },
                },
            },
            order: {
                IdCliente: "ASC",
            },
        });
    }

    /**
     * Busca un cliente por su identificador,
     * incluyendo todas sus relaciones.
     */
    async findByIdWithRelations(
        idCliente: number,
    ): Promise<Cliente | null> {
        return this.findOne({
            where: {
                IdCliente: idCliente,
            },
            relations: {
                Ciudad: true,
                Contratos: {
                    Producto: {
                        TipoProducto: true,
                    },
                },
            },
        });
    }
}
