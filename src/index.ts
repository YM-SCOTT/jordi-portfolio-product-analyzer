
import "reflect-metadata";

import { AppDataSource } from "./config/data-source";

async function bootstrap(): Promise<void> {
    try {
        console.log("Initializing backend...");

        // Inicializar conexión con Supabase PostgreSQL
        await AppDataSource.initialize();

        console.log("PostgreSQL connection established successfully.");

        // Consultar información del servidor PostgreSQL
        const result = await AppDataSource.query(`
            SELECT
                current_database() AS database_name,
                current_schema() AS schema_name,
                CURRENT_TIMESTAMP AS server_date,
                version() AS database_version;
        `);

        console.table(result);

    } catch (error) {
        console.error("Backend initialization failed:", error);
        process.exitCode = 1;

    } finally {
        // Cerrar la conexión después de realizar la prueba
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
            console.log("Database connection closed.");
        }
    }
}

// Iniciar backend
bootstrap();
