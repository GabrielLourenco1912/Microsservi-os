'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Edit3, Save, Shield, Lock, Info } from 'lucide-react';
import Link from 'next/link';

export default function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [userRoles, setUserRoles] = useState<string[]>([]);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const res = await fetchService('USERS', `/users/${resolvedParams.id}`);
                const userData = res.dataSchema?.user;
                if (userData) {
                    setFormData({ name: userData.name, email: userData.email });
                    setUserRoles(userData.roles || []);
                }
            } catch (error) {
                alert('Erro ao buscar dados.');
                router.push('/users');
            } finally { setFetching(false); }
        };
        loadUser();
    }, [resolvedParams.id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            await fetchService('USERS', `/users/${resolvedParams.id}`, { method: 'PUT', body: JSON.stringify(formData) });
            router.push('/users');
        } catch (error) { alert('Erro ao atualizar usuário.'); } finally { setLoading(false); }
    };

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-pink-600">Carregando...</div>;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">
                <Link href="/users" className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium mb-3 text-sm">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {/* Header Horizontal Compacto */}
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-pink-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-white border border-pink-100 text-pink-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <Edit3 size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Editar Cliente</h1>
                            <p className="text-gray-500 text-sm">Atualize os dados básicos de contato.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-5">

                        {/* Grid Nome/Email na mesma linha */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Nome Completo</label>
                                <input required type="text" value={formData.name} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">E-mail de Acesso</label>
                                <input required type="email" value={formData.email} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                        </div>

                        {/* Seção Leitura Roles (Super Compacta) */}
                        <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <Shield size={16} className="text-gray-400" />
                                    <h3 className="text-xs font-bold text-gray-700 uppercase">Cargos Atribuídos</h3>
                                    <span className="px-2 py-0.5 bg-gray-200 text-gray-500 rounded text-[10px] font-bold flex items-center gap-1"><Lock size={10} /> Read-Only</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {userRoles.length > 0 ? userRoles.map((role, i) => (
                                        <span key={i} className="px-2 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-bold rounded shadow-sm uppercase">{role}</span>
                                    )) : <span className="text-xs text-gray-400">Sem cargos</span>}
                                </div>
                            </div>
                            <p className="text-[11px] leading-tight text-gray-400 max-w-xs bg-white/50 p-2 rounded-lg border border-gray-100 flex items-start gap-1">
                                <Info size={12} className="shrink-0 mt-0.5 text-blue-400" /> Gestão de acessos feita em módulo de segurança.
                            </p>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-3">
                            <Link href="/users" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Cancelar</Link>
                            <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 shadow-md shadow-pink-200 flex items-center gap-2 disabled:opacity-50">
                                <Save size={16} /> {loading ? 'Salvando...' : 'Salvar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}