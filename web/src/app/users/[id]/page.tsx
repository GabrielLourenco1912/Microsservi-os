'use client';

import { useState, useEffect, use } from 'react';
import { fetchService } from '@/lib/api';
import { ArrowLeft, UserCircle, Mail, Calendar, Key, Edit2, Shield, Lock } from 'lucide-react';
import Link from 'next/link';

export default function ShowUserPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [user, setUser] = useState<any>(null);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const res = await fetchService('USERS', `/users/${resolvedParams.id}`);
                setUser(res.dataSchema?.user);
            } catch (error) { setUser(null); } finally { setFetching(false); }
        };
        loadUser();
    }, [resolvedParams.id]);

    if (fetching) return <div className="min-h-screen flex items-center justify-center font-bold text-pink-600">Buscando perfil...</div>;
    if (!user) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Não encontrado.</div>;

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">

                <div className="flex items-center justify-between mb-3">
                    <Link href="/users" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-pink-600 text-sm font-medium transition-colors">
                        <ArrowLeft size={16} /> Voltar
                    </Link>
                    <Link href={`/users/${user.id}/edit`} className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-lg hover:text-blue-600 hover:border-blue-200 shadow-sm">
                        <Edit2 size={14} /> Editar
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {/* Header: Layout Horizontal em vez de centralizado gigante */}
                    <div className="px-6 py-6 border-b border-pink-100 bg-gradient-to-r from-pink-500 to-rose-500 flex items-center gap-5">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-inner shrink-0 ring-2 ring-white/30">
                            <UserCircle size={36} strokeWidth={1.5} />
                        </div>
                        <div className="text-white flex-1">
                            <h1 className="text-2xl font-extrabold">{user.name}</h1>
                            <p className="text-pink-100 text-sm opacity-90">{user.email}</p>
                        </div>
                        {user.roles && user.roles.length > 0 && (
                            <span className="hidden md:block px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-black uppercase tracking-widest rounded shadow-md">
                                {user.roles[0]}
                            </span>
                        )}
                    </div>

                    <div className="p-5">
                        {/* Grid de Informações Básicas com 3 colunas para otimizar horizontal */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 overflow-hidden">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Key size={16}/></div>
                                <div className="truncate">
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Identificador</p>
                                    <p className="font-mono text-[9px] text-xs text-gray-900 font-bold truncate" title={user.id}>{user.id}</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Mail size={16}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">E-mail</p>
                                    <p className="text-xs text-gray-900 font-bold truncate">{user.email}</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-gray-400 shrink-0"><Calendar size={16}/></div>
                                <div>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Criado em</p>
                                    <p className="text-xs text-gray-900 font-bold">{user.create_at}</p>
                                </div>
                            </div>
                        </div>

                        {/* Segurança e Acessos também lado a lado em telas médias */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-white border border-pink-100 shadow-sm flex items-start gap-3">
                                <div className="p-2 bg-pink-50 rounded-lg text-pink-600 shrink-0"><Shield size={16}/></div>
                                <div className="w-full">
                                    <p className="text-xs text-gray-500 font-bold uppercase mb-2">Cargos (Roles)</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {user.roles?.length ? user.roles.map((r:string, i:number) => (
                                            <span key={i} className="px-2 py-1 bg-pink-100 text-pink-700 text-[10px] font-bold uppercase rounded border border-pink-200">{r}</span>
                                        )) : <span className="text-xs text-gray-400">Nenhum</span>}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 rounded-xl bg-white border border-fuchsia-100 shadow-sm flex items-start gap-3">
                                <div className="p-2 bg-fuchsia-50 rounded-lg text-fuchsia-600 shrink-0"><Lock size={16}/></div>
                                <div className="w-full">
                                    <p className="text-xs text-gray-500 font-bold uppercase mb-2">Permissões Diretas</p>
                                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                                        {user.permissions?.length ? user.permissions.map((p:string, i:number) => (
                                            <span key={i} className="px-2 py-0.5 bg-gray-50 text-gray-600 text-[10px] font-mono rounded border border-gray-200">{p}</span>
                                        )) : <span className="text-xs text-gray-400">Nenhuma</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}