import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// ────────────────────────────────────────────────────────────────────────────────
// Utils
const DEFAULT_DATA = [
  { mes: "Abr", nota: 15 },
  { mes: "May", nota: 16 },
  { mes: "Jun", nota: 14 },
  { mes: "Jul", nota: 18 },
  { mes: "Ago", nota: 17 },
  { mes: "Sep", nota: 19 },
];

const GREEN = "#0E3B2E";
const AMBER = "#E3A21A";

// Tooltip custom
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const punto = payload[0]?.payload;
  return (
    <div
      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] shadow-[0_2px_10px_rgba(16,24,40,.06)]"
      role="status"
      aria-live="polite"
    >
      <div className="font-semibold text-slate-800">{label}</div>
      <div className="mt-0.5 text-slate-700">
        Nota: <span className="font-semibold">{punto?.nota}</span>
      </div>
    </div>
  );
}

// Skeleton cuando loading
function ChartSkeleton() {
  return (
    <div className="h-64 animate-pulse rounded-md bg-slate-100" />
  );
}

// Estado vacío
function EmptyState() {
  return (
    <div className="grid h-64 place-items-center text-slate-400">
      <div className="text-center">
        <div className="text-sm">Sin datos para mostrar</div>
        <div className="text-xs">Aún no hay rendimiento registrado</div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Componente
/**
 * @param {{ data?: Array<{mes:string, nota:number}>, passingScore?: number, loading?: boolean, error?: string }}
 */
export default function PerformanceChart({
  data = DEFAULT_DATA,
  passingScore = 14,
  loading = false,
  error = "",
}) {
  const safeData = Array.isArray(data) ? data : [];

  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">
        Rendimiento Académico General
      </h3>

      {/* Contenido */}
      <div className="mt-2 h-72">
        {loading ? (
          <ChartSkeleton />
        ) : error ? (
          <div className="grid h-full place-items-center text-red-500 text-sm">
            {error}
          </div>
        ) : safeData.length === 0 ? (
          <EmptyState />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={safeData}
              margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
            >
              {/* Degradados */}
              <defs>
                <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GREEN} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={GREEN} stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
              <XAxis
                dataKey="mes"
                tick={{ fontSize: 12, fill: "#475569" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 20]}
                tick={{ fontSize: 12, fill: "#475569" }}
                axisLine={false}
                tickLine={false}
              />

              {/* Línea de aprobación */}
              <ReferenceLine
                y={passingScore}
                stroke={AMBER}
                strokeDasharray="4 4"
                strokeWidth={2}
                ifOverflow="extendDomain"
                label={{
                  value: `Aprobación (${passingScore})`,
                  position: "right",
                  fill: "#64748B",
                  fontSize: 11,
                }}
              />

              <Tooltip
                cursor={{ stroke: "#CBD5E1" }}
                content={<ChartTooltip />}
              />

              {/* Área de relleno + línea principal */}
              <Area
                type="monotone"
                dataKey="nota"
                stroke="none"
                fill="url(#areaGreen)"
                isAnimationActive={true}
              />
              <Line
                type="monotone"
                dataKey="nota"
                stroke={GREEN}
                strokeWidth={2.5}
                dot={{ r: 3, stroke: GREEN, fill: AMBER }}
                activeDot={{ r: 5 }}
                isAnimationActive={true}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
