import { useState, FormEvent } from 'react';

const serviceOptions = [
  'Corte Tradicional — R$ 30,00',
  'Degradê / Fade — R$ 35,00',
  'Barba — R$ 20,00',
  'Corte + Barba — R$ 50,00',
  'Sobrancelha — R$ 10,00',
  'Pigmentação — R$ 25,00',
  'Platinado / Design Especial — A consultar',
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

const BookingSection = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [obs, setObs] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (obs.length > 500) return;
    setStatus('loading');

    const form = e.currentTarget;
    const data = new URLSearchParams();
    const formData = new FormData(form);
    formData.forEach((value, key) => {
      data.append(key, value as string);
    });

    try {
      const res = await fetch('https://readdy.ai/api/form/d7je4sujnsvo8vo25p50', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setObs('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="agendamento" className="bg-[#111111] py-20 md:py-28 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=dark%20barbershop%20texture%20background%20subtle%20pattern%20black%20leather%20grain%20premium%20masculine%20minimal%20abstract%20dark%20moody&width=1920&height=1080&seq=bg001&orientation=landscape')] bg-cover bg-center opacity-5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C1121F]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#C1121F]" />
              <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                Agendamento
              </span>
            </div>
            <h2
              className="text-white text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
            >
              Reserve seu<br />
              <span className="text-[#C1121F]">horário agora</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
              Agende em segundos e garanta seu atendimento com os melhores barbeiros da região. Sem fila, sem espera.
            </p>

            {/* Info cards */}
            <div className="flex flex-col gap-4">
              {[
                { icon: 'ri-time-line', title: 'Horário de Funcionamento', desc: 'Seg–Sáb: 09h às 19h | Dom: 09h às 14h' },
                { icon: 'ri-map-pin-line', title: 'Localização', desc: 'Rua das Américas, 123 — Centro' },
                { icon: 'ri-phone-line', title: 'WhatsApp', desc: '(11) 99999-9999' },
              ].map((info) => (
                <div key={info.title} className="flex items-start gap-4 bg-[#1A1A1A] rounded-lg px-5 py-4">
                  <div className="w-9 h-9 flex items-center justify-center bg-[#C1121F]/15 rounded-lg flex-shrink-0 mt-0.5">
                    <i className={`${info.icon} text-[#C1121F] text-lg`} />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>{info.title}</div>
                    <div className="text-white/50 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{info.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#1A1A1A] rounded-xl p-7 md:p-9">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-5">
                <div className="w-16 h-16 flex items-center justify-center bg-[#C1121F]/15 rounded-full">
                  <i className="ri-check-line text-[#C1121F] text-3xl" />
                </div>
                <h3 className="text-white text-2xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
                  Agendamento Confirmado!
                </h3>
                <p className="text-white/60 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Recebemos sua solicitação. Entraremos em contato para confirmar seu horário.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="whitespace-nowrap bg-[#C1121F] hover:bg-[#a00e18] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors duration-200 cursor-pointer mt-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Fazer Novo Agendamento
                </button>
              </div>
            ) : (
              <form
                data-readdy-form
                id="booking-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <h3 className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
                  Preencha seus dados
                </h3>

                {/* Nome */}
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    name="nome"
                    required
                    placeholder="Seu nome"
                    className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200 placeholder:text-white/30"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  />
                </div>

                {/* Telefone */}
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="telefone"
                    required
                    placeholder="(11) 99999-9999"
                    className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200 placeholder:text-white/30"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  />
                </div>

                {/* Serviço */}
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Serviço *
                  </label>
                  <select
                    name="servico"
                    required
                    className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200 cursor-pointer"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  >
                    <option value="">Selecione um serviço</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Data e Horário */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Data *
                    </label>
                    <input
                      type="date"
                      name="data"
                      required
                      className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', colorScheme: 'dark' }}
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Horário *
                    </label>
                    <select
                      name="horario"
                      required
                      className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200 cursor-pointer"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                    >
                      <option value="">Horário</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Observações */}
                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Observações <span className="normal-case text-white/30">({obs.length}/500)</span>
                  </label>
                  <textarea
                    name="observacoes"
                    value={obs}
                    onChange={(e) => setObs(e.target.value)}
                    maxLength={500}
                    rows={3}
                    placeholder="Alguma preferência ou informação adicional..."
                    className="w-full bg-[#0B0B0B] border border-white/10 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-[#C1121F] transition-colors duration-200 placeholder:text-white/30 resize-none"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  />
                  {obs.length > 500 && (
                    <p className="text-[#C1121F] text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Limite de 500 caracteres atingido.
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="text-[#C1121F] text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.
                  </p>
                )}

                {/* Buttons */}
                <button
                  type="submit"
                  disabled={status === 'loading' || obs.length > 500}
                  className="whitespace-nowrap w-full bg-[#C1121F] hover:bg-[#a00e18] disabled:opacity-60 text-white font-semibold text-base py-4 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {status === 'loading' ? (
                    <>
                      <i className="ri-loader-4-line animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <i className="ri-calendar-check-line" />
                      Confirmar Agendamento
                    </>
                  )}
                </button>

                <a
                  href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário%20na%20Cortes%20Americanos."
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="whitespace-nowrap w-full bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] font-semibold text-base py-4 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <i className="ri-whatsapp-line text-lg" />
                  Agendar pelo WhatsApp
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
