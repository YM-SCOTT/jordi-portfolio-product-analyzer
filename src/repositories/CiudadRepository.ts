
import { DataSource } from "typeorm";

import { Ciudad } from "../entities/Ciudad.js";
import { BaseRepository } from "./BaseRepository.js";

/**
 * Repository de Ciudad.
 *
 * Contiene las consultas específicas de la entidad Ciudad.
 */
export class CiudadRepository extends BaseRepository<Ciudad> {
    constructor(dataSource: DataSource) {
        super(dataSource, Ciudad);
    }

    /**
     * Obtiene todas las ciudades ordenadas por departamento
     * y posteriormente por nombre.
     */
    async findAllOrdered(): Promise<Ciudad[]> {
        return this.findAll({
            order: {
                Departamento: "ASC",
                Nombre: "ASC",
            },
        });
    }

    /**
     * Obtiene las ciudades pertenecientes a un departamento.
     */
    async findByDepartamento(
        departamento: string,
    ): Promise<Ciudad[]> {
        return this.findAll({
            where: {
                Departamento: departamento,
            },
            order: {
                Nombre: "ASC",
            },
        });
    }
}
