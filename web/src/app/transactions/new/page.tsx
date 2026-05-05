'use client';

import { useState, useEffect } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Save, Trash2, Receipt, Users, Package } from 'lucide-react';
import Link from 'next/link';

export default function NewTransactionPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetchingDeps, setFetchingDeps] = useState(true);

    // Listas para os Dropdowns
    const [clients, setClients] = useState<any[]>([]);
    const [products, setProducts] = useState<any[]>([]);

    // Estado do Formulário
    const [clientId, setClientId] = useState('');
    const [items, setItems] = useState([{ productId: '', quantity: 1 }]);

    useEffect(() => {
        const loadDependencies = async () => {
            try {
                // Busca Clientes e Produtos simultaneamente
                const [usersRes, productsRes] = await Promise.all([
                    fetchService('USERS', '/users'),
                    fetchService('PRODUCTS', '/products')
                ]);

                // Extrai os dados baseando-se nos payloads que você enviou antes
                setClients(usersRes.dataSchema || usersRes.data || []);
                setProducts(productsRes.data || []);
            } catch (error) {
                alert("Erro ao carregar lista de clientes ou produtos.");
            } finally {
                setFetchingDeps(false);
            }
        };
        loadDependencies();
    }, []);

    const handleAddItem = () => setItems([...items, { productId: '', quantity: 1 }]);

    const handleRemoveItem = (index: number) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const handleItemChange = (index: number, field: string, value: any) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!clientId) return alert("Selecione um cliente.");
        if (items.some(item => !item.productId || item.quantity < 1)) return alert("Preencha todos os produtos e quantidades corretamente.");

        const selectedClient = clients.find(c => (c.id || c.uuid) === clientId);

        const formattedItems = items.map(item => {
            const productData = products.find(p => p.uuid === item.productId);
            return {
                productId: item.productId,
                quantity: item.quantity,
                productName: productData?.name || 'Desconhecido',
                productSku: productData?.sku || 'N/A',
                price_at_sale: parseFloat(productData?.price || 0)
            };
        });

        const payload = {
            clientId: clientId,
            clientName: selectedClient?.name || 'Cliente Desconhecido',
            items: formattedItems
        };

        try {
            setLoading(true);
            await fetchService('TRANSACTIONS', '/transactions', {
                method: 'POST',
                body: JSON.stringify(payload)
            });
            router.push('/transactions');
        } catch (error) {
            alert('Erro ao criar transação. Verifique o console para mais detalhes.');
        } finally {
            setLoading(false);
        }
    };

    if (fetchingDeps) return <div className="min-h-screen flex items-center justify-center font-bold text-fuchsia-600">Sincronizando APIs...</div>;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">
                <Link href="/transactions" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-fuchsia-600 text-sm font-medium mb-3 transition-colors">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-fuchsia-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-fuchsia-100 text-fuchsia-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <Receipt size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Nova Transação</h1>
                            <p className="text-gray-500 text-sm">Registre uma nova saída ou pedido no sistema.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-5">

                        {/* Seleção de Cliente */}
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 mb-2"><Users size={14} className="text-fuchsia-500"/> Cliente (Comprador)</label>
                            <select
                                required value={clientId} onChange={e => setClientId(e.target.value)}
                                className="w-full p-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 text-sm font-medium text-gray-800 cursor-pointer"
                            >
                                <option value="" disabled>Selecione o cliente cadastrado...</option>
                                {clients.map(client => (
                                    <option key={client.id || client.uuid} value={client.id || client.uuid}>{client.name} ({client.email})</option>
                                ))}
                            </select>
                        </div>

                        {/* Lista Dinâmica de Itens */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5"><Package size={14} className="text-fuchsia-500"/> Itens do Pedido</label>
                                <button type="button" onClick={handleAddItem} className="text-xs font-bold text-fuchsia-600 bg-fuchsia-50 hover:bg-fuchsia-100 px-3 py-1 rounded-lg flex items-center gap-1 transition-colors">
                                    <Plus size={14}/> Adicionar Produto
                                </button>
                            </div>

                            <div className="space-y-3">
                                {items.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl shadow-sm">
                                        <div className="flex-1">
                                            <select
                                                required value={item.productId} onChange={e => handleItemChange(index, 'productId', e.target.value)}
                                                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none text-sm font-medium text-gray-800 cursor-pointer"
                                            >
                                                <option value="" disabled>Escolha o produto...</option>
                                                {products.map(prod => (
                                                    <option key={prod.uuid} value={prod.uuid}>{prod.name} - R$ {prod.price}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-24">
                                            <input
                                                type="number" min="1" required value={item.quantity} onChange={e => handleItemChange(index, 'quantity', parseInt(e.target.value))}
                                                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none text-sm font-medium text-center text-gray-800"
                                            />
                                        </div>
                                        <button type="button" onClick={() => handleRemoveItem(index)} disabled={items.length === 1} className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-30 transition-colors">
                                            <Trash2 size={16}/>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-2">
                            <Link href="/transactions" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Cancelar</Link>
                            <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-fuchsia-600 text-white font-bold rounded-lg hover:bg-fuchsia-700 shadow-md shadow-fuchsia-200 flex items-center gap-1.5 disabled:opacity-50">
                                <Save size={16} /> {loading ? 'Gerando...' : 'Gerar Pedido'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}