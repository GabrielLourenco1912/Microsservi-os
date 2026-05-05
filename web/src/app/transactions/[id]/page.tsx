'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { ArrowLeft, Receipt, Calendar, Users, Edit2, Package, Hash } from 'lucide-react';
import Link from 'next/link';

export default function ShowTransactionPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [tx, setTx] = useState<any>(null);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const loadTx = async () => {
            try {
                const res = await fetchService('TRANSACTIONS', `/transactions/${resolvedParams.id}`);
                setTx(res);
            } catch (error) { setTx(null); } finally { setFetching(false); }
        };
        loadTx();
    }, [resolvedParams.id]);

    const formatCurrency = (value: string | number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value));

    const getStatusStyle = (status: string) => {
        const styles: Record<string, string> = {
            'PENDING': 'bg-amber-100 text-amber-800 border-amber-200',
            'CONFIRMED': 'bg-blue-100 text-blue-800 border-blue-200',
            'COMPLETED': 'bg-green-100 text-green-800 border-green-200',
            'CANCELED': 'bg-red-100 text-red-800 border-red-200',
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-fuchsia-600">Buscando...</div>;
    if (!tx) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Transação não encontrada.</div>;

    const totalValue = tx.items?.reduce((acc: number, item: any) => acc + (item.price_at_sale * item.quantity), 0);

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">

                <div className="flex items-center justify-between mb-3">
                    <Link href="/transactions" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-fuchsia-600 text-sm font-medium transition-colors">
                        <ArrowLeft size={16} /> Voltar
                    </Link>
                    {tx.status !== 'COMPLETED' && (
                        <Link href={`/transactions/${tx.id}/edit`} className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-lg hover:text-blue-600 hover:border-blue-200 shadow-sm">
                            <Edit2 size={14} /> Atualizar Status
                        </Link>
                    )}
                </div>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {/* Header Horizontal Compacto */}
                    <div className="px-6 py-6 border-b border-fuchsia-100 bg-gradient-to-r from-fuchsia-500 to-purple-600 flex flex-col md:flex-row md:items-center justify-between gap-5">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-inner shrink-0 ring-2 ring-white/30">
                                <Receipt size={28} strokeWidth={1.5} />
                            </div>
                            <div className="text-white">
                                <h1 className="text-xl font-extrabold flex items-center gap-2">
                                    Pedido <span className={`text-[10px] px-2 py-0.5 rounded border font-black uppercase tracking-widest ${getStatusStyle(tx.status)}`}>{tx.status}</span>
                                </h1>
                                <p className="text-fuchsia-100 text-xs font-mono mt-1 flex items-center gap-1"><Hash size={12}/> {tx.id}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-fuchsia-200 uppercase font-bold tracking-widest mb-0.5">Valor Total</p>
                            <p className="text-2xl text-white font-black">{formatCurrency(totalValue || 0)}</p>
                        </div>
                    </div>

                    <div className="p-5">
                        {/* Metadados */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-fuchsia-500 shrink-0"><Users size={18}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Cliente</p>
                                    <p className="text-sm text-gray-900 font-bold">{tx.clientName}</p>
                                    <p className="text-[10px] text-gray-400 font-mono">ID: {tx.clientId}</p>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Calendar size={18}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Data da Operação</p>
                                    <p className="text-sm text-gray-900 font-bold">{new Date(tx.created_at).toLocaleString('pt-BR')}</p>
                                    <p className="text-[10px] text-gray-400 font-mono">Atualizado: {new Date(tx.updated_at).toLocaleString('pt-BR')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Tabela de Itens */}
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 flex items-center gap-2 mb-3"><Package size={16} className="text-fuchsia-500"/> Itens Incluídos ({tx.items?.length})</h3>
                            <div className="border border-gray-100 rounded-xl overflow-hidden">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-100 text-[10px] uppercase text-gray-500 font-bold tracking-wider">
                                    <tr>
                                        <th className="p-3">Produto</th>
                                        <th className="p-3 text-center">Qtd</th>
                                        <th className="p-3 text-right">Preço Un.</th>
                                        <th className="p-3 text-right">Subtotal</th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                    {tx.items?.map((item: any, idx: number) => (
                                        <tr key={idx} className="bg-white hover:bg-gray-50/50">
                                            <td className="p-3">
                                                <p className="font-bold text-gray-800">{item.productName}</p>
                                                <p className="font-mono text-[10px] text-gray-400">{item.productSku}</p>
                                            </td>
                                            <td className="p-3 text-center font-bold text-gray-600">{item.quantity}x</td>
                                            <td className="p-3 text-right text-gray-600">{formatCurrency(item.price_at_sale)}</td>
                                            <td className="p-3 text-right font-bold text-fuchsia-600">{formatCurrency(item.price_at_sale * item.quantity)}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}