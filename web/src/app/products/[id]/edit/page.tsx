'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Edit3, Save, Lock, Info, Package } from 'lucide-react';
import Link from 'next/link';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState({ name: '', sku: '', price: '', quantity: '' });
    const [systemData, setSystemData] = useState({ uuid: '', created_at: '' });

    useEffect(() => {
        const loadProduct = async () => {
            try {
                const res = await fetchService('PRODUCTS', `/products/${resolvedParams.id}`);
                if (res.success === false) throw new Error();
                setFormData({ name: res.data.name, sku: res.data.sku, price: res.data.price, quantity: res.data.quantity });
                setSystemData({ uuid: res.data.uuid, created_at: res.data.created_at });
            } catch (error) { alert('Erro ao buscar dados.'); router.push('/products'); } finally { setFetching(false); }
        };
        loadProduct();
    }, [resolvedParams.id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await fetchService('PRODUCTS', `/api/products/${resolvedParams.id}`, {
                method: 'PUT', body: JSON.stringify({ name: formData.name, sku: formData.sku, price: parseFloat(formData.price), quantity: parseInt(formData.quantity) })
            });
            router.push('/products');
        } catch (error) { alert('Erro ao atualizar produto.'); } finally { setLoading(false); }
    };

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-rose-600">Carregando...</div>;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                <Link href="/products" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-rose-600 text-sm font-medium mb-3 transition-colors">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-rose-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-white border border-rose-100 text-rose-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <Edit3 size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Editar Produto</h1>
                            <p className="text-gray-500 text-sm">Atualize as informações de estoque e preço.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Nome do Produto</label>
                                <input required type="text" value={formData.name} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Código SKU</label>
                                <input required type="text" value={formData.sku} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium uppercase text-gray-800" onChange={e => setFormData({...formData, sku: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Preço (R$)</label>
                                <input required type="number" step="0.01" min="0" value={formData.price} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, price: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Quantidade</label>
                                <input required type="number" min="0" value={formData.quantity} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, quantity: e.target.value})} />
                            </div>
                        </div>

                        {/* Seção Leitura Sistema (Compacta) */}
                        <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-200 flex flex-col md:flex-row justify-between gap-4">
                            <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-2">
                                    <Package size={16} className="text-gray-400" />
                                    <h3 className="text-xs font-bold text-gray-700 uppercase">Dados do Sistema</h3>
                                    <span className="px-2 py-0.5 bg-gray-200 text-gray-500 rounded text-[10px] font-bold flex items-center gap-1"><Lock size={10} /> Imutável</span>
                                </div>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">UUID do Produto</p>
                                        <p className="font-mono text-xs text-gray-600 bg-white border border-gray-200 px-2 py-1 rounded shadow-sm truncate">{systemData.uuid || '...'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Cadastro</p>
                                        <p className="text-xs text-gray-600 bg-white border border-gray-200 px-2 py-1 rounded shadow-sm whitespace-nowrap">{systemData.created_at ? new Date(systemData.created_at).toLocaleDateString('pt-BR') : '...'}</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-[11px] leading-tight text-gray-400 max-w-[200px] bg-white/50 p-2 rounded-lg border border-gray-100 flex items-start gap-1">
                                <Info size={12} className="shrink-0 mt-0.5 text-blue-400" /> WMS gera UUIDs únicos por rastreabilidade.
                            </p>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                            <Link href="/products" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Cancelar</Link>
                            <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 shadow-md shadow-rose-200 flex items-center gap-1.5 disabled:opacity-50">
                                <Save size={16} /> {loading ? 'Salvando...' : 'Salvar Alterações'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}