import { neon, NeonQueryFunction } from "@neondatabase/serverless";

// `neon()` valida el connection string de forma síncrona, así que no lo
// llamamos a nivel de módulo (rompería `next build`, que importa las rutas
// sin tener las variables de entorno reales disponibles). En su lugar lo
// creamos perezosamente la primera vez que alguien ejecuta una query.
let client: NeonQueryFunction<false, false> | null = null;

function getClient(): NeonQueryFunction<false, false> {
  if (!client) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL no está definida");
    }
    client = neon(process.env.DATABASE_URL);
  }
  return client;
}

// Proxy que se comporta como el cliente `sql` de neon (tagged template),
// pero que solo se inicializa cuando realmente se usa.
export const sql: NeonQueryFunction<false, false> = ((...args: Parameters<NeonQueryFunction<false, false>>) =>
  getClient()(...args)) as NeonQueryFunction<false, false>;

let schemaReady: Promise<void> | null = null;

/**
 * Crea la tabla de suscriptores si no existe. Es seguro llamarla en cada
 * request — es una operación barata (CREATE TABLE IF NOT EXISTS) y se cachea
 * en memoria durante la vida de la función serverless.
 */
export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = sql`
      CREATE TABLE IF NOT EXISTS subscribers (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        phone TEXT,
        ccss_payment_day INTEGER,
        payment_method TEXT NOT NULL DEFAULT 'sinpe',
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        activated_at TIMESTAMPTZ,
        last_reminder_sent_at TIMESTAMPTZ
      )
    `.then(() => undefined);
  }
  return schemaReady;
}

export type Subscriber = {
  id: number;
  email: string;
  phone: string | null;
  ccss_payment_day: number | null;
  payment_method: string;
  status: "pending" | "active" | "cancelled";
  created_at: string;
  activated_at: string | null;
  last_reminder_sent_at: string | null;
};
