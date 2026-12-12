
import Decimal from "decimal.js";

import { Cliente } from "../../entities/Cliente.js";
import { Producto } from "../../entities/Producto.js";

import {
    CalcularCuotaParams,
    EstadoCapacidadPago,
    ResultadoCuota,
} from "./cuotaTypes.js";

export class CuotaService {
    private readonly umbralSaludablePct: Decimal;
    private readonly umbralAjustadoPct: Decimal;

    constructor(
        umbralSaludablePct = 30,
        umbralAjustadoPct = 45
    ) {
        if (
            !Number.isFinite(umbralSaludablePct) ||
            !Number.isFinite(umbralAjustadoPct) ||
            umbralSaludablePct <= 0 ||
            umbralAjustadoPct <= umbralSaludablePct
        ) {
            throw new Error(
                "Los umbrales de capacidad de pago deben ser positivos y cumplir umbralAjustadoPct > umbralSaludablePct."
            );
        }

        this.umbralSaludablePct = new Decimal(umbralSaludablePct);
        this.umbralAjustadoPct = new Decimal(umbralAjustadoPct);
    }

    calcular(params: CalcularCuotaParams): ResultadoCuota {
        const monto = new Decimal(params.monto);
        const tasaAnualPct = new Decimal(params.tasaInteresAnualPct);
        const plazoDecimal = new Decimal(params.plazoMeses);

        if (!monto.isFinite() || !monto.isPositive()) {
            throw new Error("El monto del préstamo debe ser mayor a 0.");
        }

        if (!tasaAnualPct.isFinite() || tasaAnualPct.isNegative()) {
            throw new Error("La tasa de interés anual debe ser un número válido no negativo.");
        }

        if (
            !plazoDecimal.isFinite() ||
            !plazoDecimal.isInteger() ||
            !plazoDecimal.isPositive() ||
            !Number.isSafeInteger(plazoDecimal.toNumber())
        ) {
            throw new Error(
                "El plazo debe ser un número entero positivo y seguro."
            );
        }

        const plazoMeses = plazoDecimal.toNumber();
        const advertencias: string[] = [];

        let elegible = true;

        let cuotaManejo = new Decimal(0);

        if (params.producto) {
            const producto = params.producto;

            const montoMinimo = new Decimal(producto.MontoMinimo ?? 0);
            cuotaManejo = new Decimal(producto.CuotaManejo ?? 0);

            if (!montoMinimo.isFinite() || montoMinimo.isNegative()) {
                throw new Error("El monto mínimo del producto no es válido.");
            }

            if (!cuotaManejo.isFinite() || cuotaManejo.isNegative()) {
                throw new Error("La cuota de manejo del producto no es válida.");
            }

            if (monto.lt(montoMinimo)) {
                elegible = false;
                advertencias.push(
                    `El monto solicitado es inferior al mínimo permitido de ${montoMinimo.toString()}.`
                );
            }

            const plazoMaximo = producto.PlazoMaxMeses;

            if (
                plazoMaximo !== null &&
                plazoMaximo !== undefined &&
                plazoMeses > plazoMaximo
            ) {
                elegible = false;
                advertencias.push(
                    `El plazo solicitado excede el máximo permitido de ${plazoMaximo} meses.`
                );
            }

            if (producto.Estado !== "ACTIVO") {
                elegible = false;
                advertencias.push(
                    "El producto no se encuentra activo."
                );
            }
        }

        // Conversión de tasa anual porcentual a tasa mensual decimal.
        const tasaMensual = tasaAnualPct.div(100).div(12);

        // Cálculo de la cuota mediante amortización francesa.
        let cuotaPrestamo: Decimal;

        if (tasaMensual.isZero()) {
            cuotaPrestamo = monto.div(plazoMeses);
        } else {
            const factor = new Decimal(1)
                .plus(tasaMensual)
                .pow(-plazoMeses);

            cuotaPrestamo = monto
                .mul(tasaMensual)
                .div(new Decimal(1).minus(factor));
        }

        // Cargo mensual y pago total.
        const cuotaTotalMensual = cuotaPrestamo.plus(cuotaManejo);

        const totalPrestamo = cuotaPrestamo.mul(plazoMeses);
        const totalIntereses = totalPrestamo.minus(monto);
        const totalCuotasManejo = cuotaManejo.mul(plazoMeses);
        const totalAPagar = totalPrestamo.plus(totalCuotasManejo);

        // Evaluación preliminar de capacidad de pago.
        let porcentajeIngresoMensual: number | null = null;

        let estadoCapacidadPago: EstadoCapacidadPago = "NO_EVALUADO";

        if (params.cliente) {
            const ingresoMensual = new Decimal(
                params.cliente.IngresoMensual ?? 0
            );

            if (!ingresoMensual.isFinite() || !ingresoMensual.isPositive()) {
                advertencias.push(
                    "El cliente no tiene un ingreso mensual válido mayor a 0 para evaluar su capacidad de pago."
                );
            } else {
                const ratioPct = cuotaTotalMensual
                    .div(ingresoMensual)
                    .mul(100);

                porcentajeIngresoMensual = ratioPct.toDecimalPlaces(
                    2,
                    Decimal.ROUND_HALF_UP
                ).toNumber();

                if (ratioPct.lte(this.umbralSaludablePct)) {
                    estadoCapacidadPago = "SALUDABLE";
                } else if (ratioPct.lte(this.umbralAjustadoPct)) {
                    estadoCapacidadPago = "AJUSTADO";
                } else {
                    estadoCapacidadPago = "EXCEDIDO";
                }
            }
        }

        const redondear = (valor: Decimal): number =>
            valor.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toNumber();

        const nombreCliente = params.cliente
            ? `${params.cliente.Nombres} ${params.cliente.Apellidos}`.trim()
            : undefined;

        return {
            monto: redondear(monto),
            tasaInteresAnualPct: tasaAnualPct.toDecimalPlaces(
                4,
                Decimal.ROUND_HALF_UP
            ).toNumber(),
            tasaMensual: tasaMensual.toDecimalPlaces(
                8,
                Decimal.ROUND_HALF_UP
            ).toNumber(),

            plazoMeses,

            cuotaMensual: redondear(cuotaPrestamo),
            cuotaManejoMensual: redondear(cuotaManejo),
            cuotaTotalMensual: redondear(cuotaTotalMensual),

            totalAPagar: redondear(totalAPagar),
            totalIntereses: redondear(totalIntereses),
            totalCuotasManejo: redondear(totalCuotasManejo),

            moneda: params.producto?.Moneda,
            nombreProducto: params.producto?.Nombre,
            nombreCliente,

            elegible,
            advertencias,
            porcentajeIngresoMensual,
            estadoCapacidadPago,
        };
    }

    calcularDesdeEntidades(
        producto: Producto,
        monto: number,
        plazoMeses: number,
        cliente?: Cliente
    ): ResultadoCuota {
        return this.calcular({
            monto,
            tasaInteresAnualPct: Number(producto.TasaInteresAnual),
            plazoMeses,
            producto,
            cliente,
        });
    }
}
