import { useState, FormEvent } from 'react';

interface DeliveryFormProps {
  formStatus: 'idle' | 'submitting' | 'success' | 'error';
  setFormStatus: (status: 'idle' | 'submitting' | 'success' | 'error') => void;
}

export default function DeliveryForm({ formStatus, setFormStatus }: DeliveryFormProps) {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    endereco: '',
    cep: '',
    numero: '',
    rua: '',
    pontoReferencia: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const formDataToSend = new URLSearchParams();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (value) {
          formDataToSend.append(key, value);
        }
      });

      const response = await fetch('https://readdy.ai/api/form/d692p3lbd17lru29l3g0', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataToSend.toString()
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          endereco: '',
          cep: '',
          numero: '',
          rua: '',
          pontoReferencia: ''
        });
        
        // Redirecionar imediatamente para o checkout
        window.location.href = 'https://invictuspaycheckout.com.br/c/novo-checkout-copia-LNE8mr';
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="w-full">
      <form 
        onSubmit={handleSubmit}
        className="space-y-5"
        data-readdy-form
        id="delivery-form"
      >
        <div className="space-y-2">
          <label htmlFor="nome" className="block text-left text-sm font-medium text-gray-300">
            Nome Completo
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            placeholder="Seu nome completo"
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-left text-sm font-medium text-gray-300">
            E-mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="seu@email.com"
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="telefone" className="block text-left text-sm font-medium text-gray-300">
            Telefone
          </label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            required
            placeholder="(00) 00000-0000"
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <div className="border-t border-gray-700 my-6 pt-6">
          <p className="text-gray-300 text-base mb-5 text-left font-medium">Endereço de Entrega</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="endereco" className="block text-left text-sm font-medium text-gray-300">
            Endereço
          </label>
          <input
            type="text"
            id="endereco"
            name="endereco"
            value={formData.endereco}
            onChange={handleChange}
            required
            placeholder="Seu endereço completo"
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="cep" className="block text-left text-sm font-medium text-gray-300">
              CEP
            </label>
            <input
              type="text"
              id="cep"
              name="cep"
              value={formData.cep}
              onChange={handleChange}
              required
              placeholder="00000-000"
              className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
            />
            <a 
              href="https://buscacepinter.correios.com.br/app/endereco/index.php" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#d4af37] text-xs hover:underline cursor-pointer inline-flex items-center gap-1"
            >
              <i className="ri-search-line w-3 h-3 flex items-center justify-center"></i>
              Não sei meu CEP
            </a>
          </div>

          <div className="space-y-2">
            <label htmlFor="numero" className="block text-left text-sm font-medium text-gray-300">
              Número
            </label>
            <input
              type="text"
              id="numero"
              name="numero"
              value={formData.numero}
              onChange={handleChange}
              required
              placeholder="Nº"
              className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="rua" className="block text-left text-sm font-medium text-gray-300">
            Rua
          </label>
          <input
            type="text"
            id="rua"
            name="rua"
            value={formData.rua}
            onChange={handleChange}
            required
            placeholder="Nome da rua"
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="pontoReferencia" className="block text-left text-sm font-medium text-gray-300">
            Ponto de Referência
          </label>
          <input
            type="text"
            id="pontoReferencia"
            name="pontoReferencia"
            value={formData.pontoReferencia}
            onChange={handleChange}
            placeholder="Próximo a..."
            className="w-full h-11 px-4 py-2 bg-[#2a2a2a] border border-gray-700 rounded-md text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] focus:outline-none transition-all text-base"
          />
        </div>

        <button
          type="submit"
          disabled={formStatus === 'submitting'}
          className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-semibold text-base md:text-lg py-3 md:py-4 px-6 rounded-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
        >
          {formStatus === 'submitting' ? 'Processando...' : 'Pagar Frete'}
        </button>
      </form>

      {formStatus === 'success' && (
        <div className="mt-6 p-4 bg-[#10b981]/20 border border-[#10b981] rounded-lg">
          <p className="text-[#10b981] text-center font-medium">
            ✓ Dados enviados com sucesso! Em breve você receberá as instruções de pagamento.
          </p>
        </div>
      )}

      {formStatus === 'error' && (
        <div className="mt-6 p-4 bg-red-500/20 border border-red-500 rounded-lg">
          <p className="text-red-400 text-center font-medium">
            ✗ Erro ao enviar os dados. Por favor, tente novamente.
          </p>
        </div>
      )}

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-xs md:text-sm flex items-center justify-center gap-2">
          <i className="ri-lock-line w-4 h-4 flex items-center justify-center"></i>
          <span>Seus dados estão protegidos e seguros.</span>
        </p>
      </div>
    </div>
  );
}
