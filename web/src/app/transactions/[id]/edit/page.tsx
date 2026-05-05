'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Lock, Info, Activity } from 'lucide-react';
import Link from 'next/link';

export default function EditTransactionPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [transaction, setTransaction] = useState<any>(null);
    const [status, setStatus] = useState('');

    useEffect(() => {
        const loadTx = async () => {
            try {
                const res = await fetchService('TRANSACTIONS', `/transactions/${resolvedParams.id}`);
                setTransaction(res);
                setStatus(res.status);
            } catch (error) {
                alert('Erro ao buscar transação.');
                router.push('/transactions');
            } finally {
                setFetching(false);
            }
        };
        loadTx();
    }, [resolvedParams.id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await fetchService('TRANSACTIONS', `/transactions/${resolvedParams.id}`, {
                method: 'PUT',
                body: JSON.stringify({ status: status })
            });
            router.push('/transactions');
        } catch (error) {
            alert('Erro ao atualizar status.');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-fuchsia-600">Carregando...</div>;

    // Separamos as variáveis para a UI reagir de forma diferente a cada uma
    const isCompleted = transaction?.status === 'COMPLETED';
    const isCanceled = transaction?.status === 'CANCELED';
    const isPending = transaction?.status === 'PENDING';
    const isTerminalStatus = isCompleted || isCanceled || isPending;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                <Link href="/transactions" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-fuchsia-600 text-sm font-medium mb-3 transition-colors">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-fuchsia-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-white border border-fuchsia-100 text-fuchsia-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <Activity size={24} />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-xl font-extrabold text-gray-900">Atualizar Status</h1>
                            <p className="text-gray-500 text-sm">Transação ID: {transaction?.id}</p>
                        </div>

                        {/* Renderização Dinâmica do Badge */}
                        {isCompleted && (
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold uppercase rounded flex items-center gap-1 shadow-sm">
                                <Lock size={12}/> Finalizada
                            </span>
                        )}
                        {isCanceled && (
                            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold uppercase rounded flex items-center gap-1 shadow-sm">
                                <Lock size={12}/> Cancelada
                            </span>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-5">

                        {/* Bloco de Status Editável (ou bloqueado) */}
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 mb-2">Novo Status do Pedido</label>
                            <select
                                required value={status} onChange={e => setStatus(e.target.value)} disabled={isTerminalStatus}
                                className={`w-full p-2.5 rounded-lg outline-none text-sm font-medium transition-all ${isTerminalStatus ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white border border-gray-200 focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 text-gray-800 cursor-pointer'}`}
                            >
                                <option value="COMPLETED">CONCLUÍDO (COMPLETED)</option>
                                <option value="CANCELED">CANCELADO (CANCELED)</option>
                            </select>

                            {/* Mensagem Dinâmica */}
                            {isTerminalStatus && (
                                <p className={`text-xs mt-2 font-bold flex items-center gap-1 ${isCanceled ? 'text-red-500' : 'text-green-600'}`}>
                                    <Lock size={12}/> Pedidos {isCanceled ? 'cancelados' : 'concluídos'} não podem ser editados ou alterados.
                                </p>
                            )}
                        </div>

                        {/* Dados Imutáveis (Read-Only) */}
                        <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-200 flex flex-col md:flex-row justify-between gap-4">
                            <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xs font-bold text-gray-700 uppercase">Resumo da Operação</h3>
                                    <span className="px-2 py-0.5 bg-gray-200 text-gray-500 rounded text-[10px] font-bold flex items-center gap-1"><Lock size={10} /> Imutável</span>
                                </div>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Cliente</p>
                                        <p className="text-xs text-gray-600 bg-white border border-gray-200 px-2 py-1 rounded shadow-sm">{transaction?.clientName}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Criado Em</p>
                                        <p className="text-xs text-gray-600 bg-white border border-gray-200 px-2 py-1 rounded shadow-sm">
                                            {transaction?.created_at ? new Date(transaction.created_at).toLocaleString('pt-BR') : '...'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-[11px] leading-tight text-gray-400 max-w-[200px] bg-white/50 p-2 rounded-lg border border-gray-100 flex items-start gap-1">
                                <Info size={12} className="shrink-0 mt-0.5 text-blue-400" /> Os itens e o comprador são fixados no momento da criação da transação.
                            </p>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                            <Link href="/transactions" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Voltar</Link>
                            {!isTerminalStatus && (
                                <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-fuchsia-600 text-white font-bold rounded-lg hover:bg-fuchsia-700 shadow-md shadow-fuchsia-200 flex items-center gap-1.5 disabled:opacity-50">
                                    <Save size={16} /> {loading ? 'Salvando...' : 'Salvar Status'}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}