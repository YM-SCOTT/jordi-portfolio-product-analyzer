
import {
    DataSource,
    EntityTarget,
    FindManyOptions,
    FindOneOptions,
    FindOptionsWhere,
    ObjectLiteral,
    Repository,
} from "typeorm";

/**
 * Repository base.
 *
 * Centraliza las operaciones comunes de acceso a datos
 * mediante TypeORM.
 *
 * Los repositories específicos deben extender esta clase.
 */
export abstract class BaseRepository<T extends ObjectLiteral> {
    protected readonly repository: Repository<T>;

    protected constructor(
        dataSource: DataSource,
        entity: EntityTarget<T>,
    ) {
        this.repository = dataSource.getRepository(entity);
    }

    /**
     * Obtiene todos los registros de la entidad.
     */
    async findAll(
        options?: FindManyOptions<T>,
    ): Promise<T[]> {
        return this.repository.find(options);
    }

    /**
     * Busca un registro según sus condiciones.
     */
    async findBy(
        where: FindOptionsWhere<T>,
    ): Promise<T | null> {
        return this.repository.findOne({ where });
    }

    /**
     * Busca un registro utilizando las opciones
     * completas de consulta de TypeORM.
     */
    async findOne(
        options: FindOneOptions<T>,
    ): Promise<T | null> {
        return this.repository.findOne(options);
    }

    /**
     * Cuenta los registros que cumplen una condición.
     */
    async count(
        where?: FindOptionsWhere<T>,
    ): Promise<number> {
        return this.repository.count(
            where ? { where } : undefined,
        );
    }

    /**
     * Comprueba si existe al menos un registro
     * que cumpla una condición.
     */
    async exists(
        where: FindOptionsWhere<T>,
    ): Promise<boolean> {
        return this.repository.existsBy(where);
    }
}
