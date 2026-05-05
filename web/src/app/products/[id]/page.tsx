'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { ArrowLeft, Package, DollarSign, Layers, Tag, Edit2, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ShowProductPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [product, setProduct] = useState<any>(null);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const loadProduct = async () => {
            try {
                const res = await fetchService('PRODUCTS', `/products/${resolvedParams.id}`);
                if (res.success === false) throw new Error();
                setProduct(res.data);
            } catch (error) { setProduct(null); } finally { setFetching(false); }
        };
        loadProduct();
    }, [resolvedParams.id]);

    const formatCurrency = (value: string | number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value));

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-rose-600">Buscando item...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Não encontrado.</div>;

    const isLowStock = product.quantity < 10;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">

                <div className="flex items-center justify-between mb-3">
                    <Link href="/products" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-rose-600 text-sm font-medium transition-colors">
                        <ArrowLeft size={16} /> Voltar
                    </Link>
                    <Link href={`/products/${product.uuid}/edit`} className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-lg hover:text-blue-600 hover:border-blue-200 shadow-sm">
                        <Edit2 size={14} /> Editar
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {/* Header Horizontal Compacto */}
                    <div className="px-6 py-6 border-b border-rose-100 bg-gradient-to-r from-rose-500 to-red-500 flex items-center gap-5">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-inner shrink-0 ring-2 ring-white/30">
                            <Package size={36} strokeWidth={1.5} />
                        </div>
                        <div className="text-white flex-1">
                            <h1 className="text-2xl font-extrabold">{product.name}</h1>
                            <p className="text-rose-100 text-sm font-mono mt-0.5 flex items-center gap-1"><Tag size={12}/> {product.sku}</p>
                        </div>
                        <div className="hidden md:block bg-black/10 px-8 py-2 rounded-lg border border-white/20 text-center">
                            <p className="text-[10px] text-white/70 uppercase font-bold tracking-widest mb-0.5">UUID Ref</p>
                            <p className="font-mono text-xs text-white max-w-[2100px] truncate" title={product.uuid}>{product.uuid}</p>
                        </div>
                    </div>

                    <div className="p-5">
                        {/* Grid 4 Colunas para visualização horizontal */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-green-600 shrink-0"><DollarSign size={18}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Preço Un.</p>
                                    <p className="text-sm text-gray-900 font-black">{formatCurrency(product.price)}</p>
                                </div>
                            </div>

                            <div className={`p-3 rounded-xl border flex items-center gap-3 ${isLowStock ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'}`}>
                                <div className={`p-2 bg-white rounded-lg shadow-sm shrink-0 ${isLowStock ? 'text-red-500' : 'text-blue-500'}`}><Layers size={18}/></div>
                                <div>
                                    <p className={`text-[10px] font-bold uppercase ${isLowStock ? 'text-red-500' : 'text-gray-500'}`}>Estoque</p>
                                    <p className="text-sm text-gray-900 font-black flex items-center gap-1">
                                        {product.quantity} un
                                        {isLowStock && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse ml-1" title="Estoque Crítico"></span>}
                                    </p>
                                </div>
                            </div>

                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Calendar size={18}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Cadastro</p>
                                    <p className="text-xs text-gray-800 font-bold">{new Date(product.created_at).toLocaleDateString('pt-BR')}</p>
                                </div>
                            </div>

                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Clock size={18}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Atualizado</p>
                                    <p className="text-xs text-gray-800 font-bold">{new Date(product.updated_at).toLocaleDateString('pt-BR')}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}