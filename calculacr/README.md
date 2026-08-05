# CalculaCR

Calculadora gratuita de la cuota de la CCSS para trabajadores independientes en Costa Rica (2026),
más contenido sobre qué hacer si estás moroso. Construido como MVP de "Día 1" del plan de
lanzamiento en 7 días.

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estado del proyecto (Día 1)

Hecho:
- Calculadora CCSS-independiente funcional, con las 5 categorías de ingreso y porcentajes
  verificados para 2026 (`lib/ccss-data.ts`).
- Página `/moroso` con la guía de arreglo de pago.
- Formulario de "lista de espera" para el nivel premium (alertas + historial), guardando
  correos en `data/waitlist.json` **solo en local** — esto es un stub temporal, no funciona en
  Vercel (sistema de archivos de solo lectura en producción serverless).
- SEO básico: metadatos, sitemap.xml, robots.txt.

Pendiente antes de lanzar (ver el plan de 7 días):
1. **Confirmar con la CCSS** dos datos marcados como no confirmados en `lib/ccss-data.ts`
   (porcentaje "conjunto" 2026 y tasa de interés moratorio) — no se muestran al usuario hasta
   confirmarlos.
2. **Reemplazar el stub de `data/waitlist.json`** por Supabase antes de desplegar a producción,
   para no perder los correos capturados.
3. **Conectar cobros reales**: crear cuenta en Paddle o Lemon Squeezy (Costa Rica está soportado
   por ambos) e integrar el checkout premium.
4. **Comprar el dominio** y conectarlo en Vercel.
5. Calculadoras complementarias (aguinaldo, finiquito) — Día 3 del plan.

## Despliegue

Este proyecto está listo para desplegarse en [Vercel](https://vercel.com/new) sin configuración
adicional: conecta el repositorio de GitHub y Vercel detecta Next.js automáticamente.
