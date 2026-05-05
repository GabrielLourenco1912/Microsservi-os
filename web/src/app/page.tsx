// src/app/page.tsx
import Link from 'next/link';
import {
  Users,
  Package,
  ArrowRightLeft,
  Activity,
  ArrowRight,
  Server,
  Code2
} from 'lucide-react';

export default function Home() {
  const modules = [
    {
      name: 'Gestão de Usuários',
      icon: Users,
      href: '/users',
      desc: 'Controle de acessos, cadastro de clientes e permissões operacionais do armazém.',
      tech: 'Laravel (PHP)',
      color: 'pink',
      bgBase: 'bg-pink-50',
      textMain: 'text-pink-600',
      borderHover: 'hover:border-pink-300',
      shadowHover: 'hover:shadow-pink-100',
      gradient: 'from-pink-500/10 to-transparent'
    },
    {
      name: 'Catálogo de Produtos',
      icon: Package,
      href: '/products',
      desc: 'Gerenciamento de SKUs, controle de quantidades, preços e detalhamento de estoque.',
      tech: 'Rails (Ruby)',
      color: 'rose',
      bgBase: 'bg-rose-50',
      textMain: 'text-rose-600',
      borderHover: 'hover:border-rose-300',
      shadowHover: 'hover:shadow-rose-100',
      gradient: 'from-rose-500/10 to-transparent'
    },
    {
      name: 'Fluxo de Transações',
      icon: ArrowRightLeft,
      href: '/transactions',
      desc: 'Acompanhamento de vendas, histórico de movimentações e status de pedidos (WMS).',
      tech: 'Spring (Java)',
      color: 'fuchsia',
      bgBase: 'bg-fuchsia-50',
      textMain: 'text-fuchsia-600',
      borderHover: 'hover:border-fuchsia-300',
      shadowHover: 'hover:shadow-fuchsia-100',
      gradient: 'from-fuchsia-500/10 to-transparent'
    },
  ];

  return (
      <div className="min-h-screen bg-[#fafafa] relative overflow-hidden flex flex-col items-center justify-center p-6">

        {/* Elementos Decorativos de Fundo (Glow) */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-60 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-fuchsia-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-60 animate-blob animation-delay-4000"></div>

        <div className="max-w-6xl w-full relative z-10">

          {/* Header / Apresentação */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-4">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-semibold tracking-wide text-gray-600 uppercase">Todos os sistemas operacionais</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
              WMS <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-fuchsia-600">SaaS</span> Central
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium">
              Selecione o módulo de microsserviço que deseja acessar para iniciar a gestão do seu centro de distribuição.
            </p>
          </div>

          {/* Grid de Cards dos Módulos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                  <Link key={mod.name} href={mod.href} className="block group outline-none">
                    <div className={`h-full relative bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg rounded-3xl p-8 overflow-hidden transition-all duration-500 transform group-hover:-translate-y-2 group-hover:bg-white group-hover:shadow-2xl ${mod.shadowHover} ${mod.borderHover}`}>

                      {/* Fundo Gradiente Sutil Interno */}
                      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${mod.gradient} rounded-full blur-3xl -z-10 transition-opacity duration-500 opacity-50 group-hover:opacity-100`}></div>

                      {/* Header do Card (Icon + Tech Badge) */}
                      <div className="flex justify-between items-start mb-8">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm ${mod.bgBase} ${mod.textMain} group-hover:scale-110 transition-transform duration-500 ease-out`}>
                          <Icon size={32} strokeWidth={2} />
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full">
                          <Code2 size={14} className="text-gray-400" />
                          <span className="text-xs font-bold text-gray-600">{mod.tech}</span>
                        </div>
                      </div>

                      {/* Conteúdo */}
                      <h2 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                        {mod.name}
                      </h2>
                      <p className="text-gray-500 leading-relaxed mb-8">
                        {mod.desc}
                      </p>

                      {/* Footer do Card / Ação */}
                      <div className={`flex items-center justify-between pt-6 border-t border-gray-100 mt-auto`}>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Server size={16} />
                          <span>Conectado</span>
                        </div>
                        <div className={`flex items-center gap-1 font-semibold ${mod.textMain} opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all`}>
                          Acessar <ArrowRight size={18} />
                        </div>
                      </div>

                    </div>
                  </Link>
              );
            })}
          </div>

          {/* Footer info (Opcional, dá um charme) */}
          <div className="mt-16 text-center text-sm font-medium text-gray-400 flex items-center justify-center gap-2">
            <Activity size={16} /> Arquitetura de Microsserviços
          </div>

        </div>
      </div>
  );
}