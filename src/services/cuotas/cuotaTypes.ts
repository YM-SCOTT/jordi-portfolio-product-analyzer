
import { Cliente } from "../../entities/Cliente.js";
import { Producto } from "../../entities/Producto.js";

/**
 * Resultado de la evaluación preliminar
 * de capacidad de pago.
 */
export type EstadoCapacidadPago =
    | "NO_EVALUADO"
    | "SALUDABLE"
    | "AJUSTADO"
    | "EXCEDIDO";

/**
 * Parámetros para calcular una cuota.
 */
export interface CalcularCuotaParams {
    monto: number;
    tasaInteresAnualPct: number;
    plazoMeses: number;

    producto?: Pick<
        Producto,
        | "Nombre"
        | "Moneda"
        | "MontoMinimo"
        | "PlazoMaxMeses"
        | "CuotaManejo"
        | "Estado"
    >;

    cliente?: Pick<
        Cliente,
        | "Nombres"
        | "Apellidos"
        | "IngresoMensual"
    >;
}

/**
 * Resultado de la simulación financiera.
 */
export interface ResultadoCuota {
    monto: number;

    tasaInteresAnualPct: number;
    tasaMensual: number;

    plazoMeses: number;

    cuotaMensual: number;
    cuotaManejoMensual: number;
    cuotaTotalMensual: number;

    totalAPagar: number;
    totalIntereses: number;
    totalCuotasManejo: number;

    moneda?: string;
    nombreProducto?: string;
    nombreCliente?: string;

    elegible: boolean;
    advertencias: string[];

    porcentajeIngresoMensual: number | null;
    estadoCapacidadPago: EstadoCapacidadPago;
}
