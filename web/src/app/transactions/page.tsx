'use client';

import { useState, useEffect } from 'react';
import { fetchService } from '@/lib/api';
import { Receipt, Home, Plus, Search, Eye, Edit2, Hash, ArrowRightLeft } from 'lucide-react';
import Link from 'next/link';

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadTransactions = async () => {
        try {
            setLoading(true);
            const res = await fetchService('TRANSACTIONS', '/transactions');
            setTransactions(Array.isArray(res) ? res : []);
        } catch (error) {
            console.error("Falha ao carregar transações", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadTransactions(); }, []);

    const formatCurrency = (value: string | number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value));

    const calculateTotal = (items: any[]) => items?.reduce((acc, item) => acc + (item.price_at_sale * item.quantity), 0) || 0;

    const getStatusStyle = (status: string) => {
        const styles: Record<string, string> = {
            'PENDING': 'bg-amber-50 text-amber-700 border-amber-200',
            'CONFIRMED': 'bg-blue-50 text-blue-700 border-blue-200',
            'COMPLETED': 'bg-green-50 text-green-700 border-green-200',
            'CANCELED': 'bg-red-50 text-red-700 border-red-200',
        };
        return styles[status] || 'bg-gray-50 text-gray-600 border-gray-200';
    };

    const translateStatus = (status: string) => {
        const translations: Record<string, string> = {
            'PENDING': 'Pendente', 'CONFIRMED': 'Confirmado', 'COMPLETED': 'Concluído', 'CANCELED': 'Cancelado'
        };
        return translations[status] || status;
    };

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 md:p-6">
            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-400 hover:text-fuchsia-600 hover:border-fuchsia-200 transition-all">
                            <Home size={18} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                                <ArrowRightLeft size={22} className="text-fuchsia-500" /> Fluxo de Transações
                            </h1>
                            <p className="text-xs text-gray-500 font-medium mt-0.5">Acompanhe pedidos, saídas de estoque e status operacional.</p>
                        </div>
                    </div>

                    <Link href="/transactions/new" className="inline-flex items-center gap-1.5 px-4 py-2 bg-fuchsia-600 text-white text-sm font-bold rounded-lg hover:bg-fuchsia-700 shadow-md shadow-fuchsia-200 transition-all">
                        <Plus size={16} /> Nova Transação
                    </Link>
                </div>

                <div className="bg-white shadow-lg shadow-gray-100/50 rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="p-3 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
                        <Search size={16} className="text-gray-400 ml-2" />
                        <input type="text" placeholder="Buscar por ID do Pedido ou Cliente..." className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400" disabled />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white border-b border-gray-100">
                            <tr>
                                <th className="p-4 font-bold text-gray-700 text-xs uppercase tracking-wider">Cliente / ID Pedido</th>
                                <th className="p-4 font-bold text-gray-700 text-xs uppercase tracking-wider">Valor Total</th>
                                <th className="p-4 font-bold text-gray-700 text-xs uppercase tracking-wider text-center">Status</th>
                                <th className="p-4 font-bold text-gray-700 text-xs uppercase tracking-wider">Data</th>
                                <th className="p-4 font-bold text-gray-700 text-xs uppercase tracking-wider text-right">Ações</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr><td colSpan={5} className="p-8 text-center text-sm text-gray-400">Carregando histórico de operações...</td></tr>
                            ) : transactions.length === 0 ? (
                                <tr><td colSpan={5} className="p-8 text-center text-sm text-gray-400">Nenhuma transação registrada.</td></tr>
                            ) : transactions.map((tx: any) => (
                                <tr key={tx.id} className="hover:bg-fuchsia-50/20 transition-colors group">

                                    <td className="p-4">
                                        <p className="text-gray-900 text-sm font-bold flex items-center gap-1.5">
                                            <Receipt size={14} className="text-gray-400" /> {tx.clientName}
                                        </p>
                                        <p className="text-gray-400 text-[11px] font-mono mt-0.5 flex items-center gap-1">
                                            <Hash size={10}/> {tx.id}
                                        </p>
                                    </td>

                                    <td className="p-4">
                                        <p className="text-sm text-gray-800 font-black">{formatCurrency(calculateTotal(tx.items))}</p>
                                        <p className="text-[10px] text-gray-500 font-medium">{tx.items?.length || 0} iten(s)</p>
                                    </td>

                                    <td className="p-4 text-center">
                                            <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded border shadow-sm ${getStatusStyle(tx.status)}`}>
                                                {translateStatus(tx.status)}
                                            </span>
                                    </td>

                                    <td className="p-4">
                                        <p className="text-xs text-gray-600 font-bold">{new Date(tx.created_at).toLocaleDateString('pt-BR')}</p>
                                        <p className="text-[10px] text-gray-400">{new Date(tx.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                                    </td>

                                    <td className="p-4 flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity mt-1">
                                        <Link href={`/transactions/${tx.id}`} className="p-1.5 text-gray-400 hover:text-fuchsia-600 hover:bg-fuchsia-50 rounded" title="Ver Detalhes">
                                            <Eye size={16} />
                                        </Link>

                                        {/* Regra explícita: Esconde se for COMPLETED ou CANCELED */}
                                        {tx.status !== 'COMPLETED' && tx.status !== 'CANCELED' && tx.status !== 'PENDING' && (
                                            <Link href={`/transactions/${tx.id}/edit`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded" title="Alterar Status">
                                                <Edit2 size={16} />
                                            </Link>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-3 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider ml-2">
                            Total de Operações: {transactions.length}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}