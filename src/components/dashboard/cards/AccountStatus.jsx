export default function AccountStatus() {
  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">Estado de Cuenta</h3>

      <div className="mt-3 rounded-md bg-slate-50 p-3">
        <p className="text-[12px] text-slate-600">Saldo Pendiente</p>
        <div className="text-[32px] leading-7 font-extrabold text-[#0E3B2E] mt-1">
          S/ 150.00
        </div>
        <p className="mt-2 text-[12px] text-slate-600">
          Vencimiento: <span className="text-slate-700">30 de Septiembre</span>
        </p>
      </div>

      <button className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0E3B2E] px-4 py-2 text-sm font-semibold text-white hover:bg-green-800">
        <span className="text-[14px]">💳</span> Pagar ahora
      </button>
    </div>
  );
}
