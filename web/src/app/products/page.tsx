'use client';

import { useState, useEffect } from 'react';
import { fetchService } from '@/lib/api';
import { Package, ChevronLeft, ChevronRight, Home, Plus, Search, Eye, Edit2, Trash2, Tag } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Paginação Numérica (Rails / Pagy)
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadProducts = async (page: number = 1) => {
        try {
            setLoading(true);
            const res = await fetchService('PRODUCTS', `/products?page=${page}`);

            if (res.success === false) throw new Error(res.message);

            setProducts(res.data || []);
            setCurrentPage(res.meta?.page || 1);
            setTotalPages(res.meta?.last || 1);
        } catch (error) {
            console.error("Falha ao carregar produtos", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteProduct = async (id: string) => {
        if (confirm('Atenção: Remover este item do estoque?')) {
            try {
                await fetchService('PRODUCTS', `/api/products/${id}`, { method: 'DELETE' });
                loadProducts(currentPage);
            } catch (error) {
                alert("Erro ao excluir produto.");
            }
        }
    };

    useEffect(() => { loadProducts(); }, []);

    const formatCurrency = (value: string | number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value));
    };

    return (
        <div className="min-h-screen bg-[#fafafa] p-6 md:p-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2.5 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-400 hover:text-rose-600 hover:border-rose-200 transition-all">
                            <Home size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                                <Package size={28} className="text-rose-500" />
                                Catálogo de Produtos
                            </h1>
                            <p className="text-sm text-gray-500 font-medium mt-1">Gerencie SKUs, preços e quantidades em estoque.</p>
                        </div>
                    </div>

                    <Link href="/products/new" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 text-white font-semibold rounded-xl hover:bg-rose-700 shadow-md shadow-rose-200 transition-all active:scale-95">
                        <Plus size={18} /> Novo Produto
                    </Link>
                </div>

                {/* Tabela de Estoque */}
                <div className="bg-white shadow-lg shadow-gray-100/50 rounded-2xl border border-gray-100 overflow-hidden">

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white border-b border-gray-100">
                            <tr>
                                <th className="p-5 font-bold text-gray-700 text-sm">Produto / SKU</th>
                                <th className="p-5 font-bold text-gray-700 text-sm">Preço Unitário</th>
                                <th className="p-5 font-bold text-gray-700 text-sm text-center">Estoque</th>
                                <th className="p-5 font-bold text-gray-700 text-sm text-right">Ações</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr><td colSpan={4} className="p-12 text-center text-gray-400 font-medium">Sincronizando estoque...</td></tr>
                            ) : products.length === 0 ? (
                                <tr><td colSpan={4} className="p-12 text-center text-gray-400 font-medium">Nenhum produto cadastrado.</td></tr>
                            ) : products.map((product: any) => {
                                const stockStatus = product.quantity < 10 ? 'text-red-600 bg-red-50 border-red-100' : 'text-green-700 bg-green-50 border-green-100';
                                return (
                                    <tr key={product.uuid} className="hover:bg-rose-50/20 transition-colors group">
                                        <td className="p-5">
                                            <p className="text-gray-900 font-bold flex items-center gap-2">
                                                {product.name}
                                            </p>
                                            <p className="text-gray-400 text-xs font-mono mt-1 flex items-center gap-1">
                                                <Tag size={12}/> {product.sku}
                                            </p>
                                        </td>
                                        <td className="p-5 text-gray-800 font-bold">
                                            {formatCurrency(product.price)}
                                        </td>
                                        <td className="p-5 text-center">
                                            <span className={`px-3 py-1 text-xs font-bold rounded-lg border ${stockStatus}`}>
                                                {product.quantity} un
                                            </span>
                                        </td>
                                        <td className="p-5 flex items-center justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                            <Link href={`/products/${product.uuid}`} className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Visualizar">
                                                <Eye size={18} />
                                            </Link>
                                            <Link href={`/products/${product.uuid}/edit`} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                                                <Edit2 size={18} />
                                            </Link>
                                            <button onClick={() => deleteProduct(product.uuid)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Excluir">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                )})}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginação Numérica (Pagy) */}
                    <div className="p-5 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <button
                            disabled={currentPage <= 1 || loading}
                            onClick={() => loadProducts(currentPage - 1)}
                            className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl disabled:opacity-40 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all flex items-center gap-2 shadow-sm"
                        >
                            <ChevronLeft size={18}/> Anterior
                        </button>
                        <span className="text-sm font-semibold text-gray-500">
                            Página <span className="text-rose-600 font-black">{currentPage}</span> de {totalPages}
                        </span>
                        <button
                            disabled={currentPage >= totalPages || loading}
                            onClick={() => loadProducts(currentPage + 1)}
                            className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl disabled:opacity-40 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all flex items-center gap-2 shadow-sm"
                        >
                            Próxima <ChevronRight size={18}/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}