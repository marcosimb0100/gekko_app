export type Receipt = { id: string; empresa: string; acreedor: string; recibido_por?: string | null; fecha: string; concepto: string; caja: string; importe_centavos: number; estado: string };

export type Stroke = [number, number][];
