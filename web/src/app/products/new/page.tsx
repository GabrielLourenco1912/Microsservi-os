'use client';

import { useState } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, PackagePlus, Save } from 'lucide-react';
import Link from 'next/link';

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', sku: '', price: '', quantity: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await fetchService('PRODUCTS', '/products', {
                method: 'POST',
                body: JSON.stringify({ name: formData.name, sku: formData.sku, price: parseFloat(formData.price), quantity: parseInt(formData.quantity) })
            });
            if (res.success === false) throw new Error(res.message);
            router.push('/products');
        } catch (error) { alert('Erro ao cadastrar produto. Verifique se o SKU já existe.'); } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                <Link href="/products" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-rose-600 text-sm font-medium mb-3 transition-colors">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-rose-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <PackagePlus size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Novo Produto</h1>
                            <p className="text-gray-500 text-sm">Cadastre um novo item no armazém.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1 md:col-span-1">
                                <label className="text-xs font-bold text-gray-700">Nome do Produto</label>
                                <input required type="text" placeholder="Ex: Scanner Zebra" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Código SKU</label>
                                <input required type="text" placeholder="Ex: SCN-ZEB-001" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium uppercase text-gray-800" onChange={e => setFormData({...formData, sku: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Preço Unitário (R$)</label>
                                <input required type="number" step="0.01" min="0" placeholder="0.00" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, price: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Estoque Inicial</label>
                                <input required type="number" min="0" placeholder="0" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, quantity: e.target.value})} />
                            </div>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                            <Link href="/products" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Cancelar</Link>
                            <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 shadow-md shadow-rose-200 flex items-center gap-1.5 disabled:opacity-50">
                                <Save size={16} /> {loading ? 'Salvando...' : 'Salvar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}