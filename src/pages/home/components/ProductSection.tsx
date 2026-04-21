
export default function ProductSection() {
  return (
    <section className="text-center mb-8 md:mb-12">
      <div className="mb-6 md:mb-8">
        <img 
          src="https://edddd.lovable.app/assets/produto-eretovan-9ActlCC8.png"
          alt="Eretovan - Produto 100% Natural"
          className="mx-auto max-w-[280px] md:max-w-[400px] w-full h-auto rounded-lg"
        />
      </div>

      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4af37] mb-6 md:mb-8 tracking-wide leading-tight">
        INFORME SEUS DADOS PARA ENTREGA
      </h1>

      <div className="bg-[#1a1a1a] border border-[#d4af37]/30 rounded-lg p-5 md:p-6 mb-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <i className="ri-truck-line text-[#d4af37] text-2xl w-6 h-6 flex items-center justify-center"></i>
          <span className="text-white font-bold text-xl md:text-2xl">Frete: R$ 37,00</span>
        </div>
        <p className="text-gray-400 text-sm md:text-base">
          📦 Entrega em até <strong className="text-white">15 dias úteis</strong> após confirmação do pagamento
        </p>
      </div>

      <div className="bg-[#1a1a1a] border border-[#10b981]/40 rounded-lg p-4 md:p-5 mb-8">
        <p className="text-[#10b981] font-semibold text-lg md:text-xl flex items-center justify-center gap-2">
          <span>🎁</span>
          <span>PRODUTO GRÁTIS - PAGUE SOMENTE O FRETE</span>
        </p>
      </div>
    </section>
  );
}
