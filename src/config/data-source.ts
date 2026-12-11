
import "reflect-metadata";

import { DataSource } from "typeorm";
import { env } from "./env";

import { Ciudad } from "../entities/Ciudad";
import { TipoProducto } from "../entities/TipoProducto";
import { Producto } from "../entities/Producto";
import { Cliente } from "../entities/Cliente";
import { ClienteProducto } from "../entities/ClienteProducto";

export const AppDataSource = new DataSource({
    // Motor de base de datos PostgreSQL
    type: "postgres",

    // Cadena de conexión de Supabase
    url: env.DATABASE_URL,

    // Esquema donde están las tablas migradas
    schema: "public",

    // Ubicación de las entidades TypeORM
    entities: [
        Ciudad,
        TipoProducto,
        Producto,
        Cliente,
        ClienteProducto
    ],

    // Protección de la estructura existente
    synchronize: false,
    migrationsRun: false,
    dropSchema: false,

    // Registro de errores y advertencias
    logging: env.NODE_ENV === "development"
        ? ["error", "warn"]
        : ["error"],

    // Configuración de conexión SSL
    ssl: {
        rejectUnauthorized: false
    },

    // Configuración del pool de conexiones
    extra: {
        max: 5,
        min: 0,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 15000
    },

    // Identificación de la aplicación
    applicationName: "JordiPortfolioProductAnalyzer"
});
