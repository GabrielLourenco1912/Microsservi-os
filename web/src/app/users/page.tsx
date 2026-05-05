'use client';

import { useState, useEffect } from 'react';
import { fetchService } from '@/lib/api';
import { Users, ChevronLeft, ChevronRight, Home, Plus, Search, Eye, Edit2, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function UsersPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [prevCursor, setPrevCursor] = useState<string | null>(null);

    const loadUsers = async (cursor: string | null = null) => {
        try {
            setLoading(true);
            const endpoint = cursor ? `/users?cursor=${cursor}` : '/users';
            const res = await fetchService('USERS', endpoint);
            setUsers(res.dataSchema || res.data || []);
            setNextCursor(res.meta?.next_cursor || null);
            setPrevCursor(res.meta?.prev_cursor || null);
        } catch (error) {
            console.error("Falha ao carregar usuários", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: string) => {
        if (confirm('Tem certeza que deseja remover este usuário? Esta ação não pode ser desfeita.')) {
            try {
                await fetchService('USERS', `/users/${id}`, { method: 'DELETE' });
                loadUsers(); // Recarrega a lista após deletar
            } catch (error) {
                alert("Erro ao excluir usuário.");
            }
        }
    };

    useEffect(() => { loadUsers(); }, []);

    return (
        <div className="min-h-screen bg-[#fafafa] p-6 md:p-8">
            <div className="max-w-6xl mx-auto">

                {/* Header da Página */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2.5 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-400 hover:text-pink-600 hover:border-pink-200 transition-all">
                            <Home size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                                <Users size={28} className="text-pink-500" />
                                Clientes / Usuários
                            </h1>
                            <p className="text-sm text-gray-500 font-medium mt-1">Gerencie os acessos e cadastros do sistema.</p>
                        </div>
                    </div>

                    <Link href="/users/new" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-pink-600 text-white font-semibold rounded-xl hover:bg-pink-700 shadow-md shadow-pink-200 transition-all active:scale-95">
                        <Plus size={18} /> Novo Usuário
                    </Link>
                </div>

                {/* Tabela */}
                <div className="bg-white shadow-lg shadow-gray-100/50 rounded-2xl border border-gray-100 overflow-hidden">

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white border-b border-gray-100">
                            <tr>
                                <th className="p-5 font-bold text-gray-700 text-sm">Nome / Contato</th>
                                <th className="p-5 font-bold text-gray-700 text-sm">Data de Criação</th>
                                <th className="p-5 font-bold text-gray-700 text-sm text-right">Ações</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr><td colSpan={3} className="p-12 text-center text-gray-400 font-medium">Carregando dados do banco...</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan={3} className="p-12 text-center text-gray-400 font-medium">Nenhum usuário encontrado.</td></tr>
                            ) : users.map((user: any) => {
                                const userId = user.uuid || user.id;
                                return (
                                    <tr key={userId} className="hover:bg-pink-50/20 transition-colors group">
                                        <td className="p-5">
                                            <p className="text-gray-900 font-bold">{user.name}</p>
                                            <p className="text-gray-500 text-sm">{user.email}</p>
                                        </td>
                                        <td className="p-5 text-gray-500 text-sm font-medium">
                                            {user.create_at || user.created_at || 'N/A'}
                                        </td>
                                        <td className="p-5 flex items-center justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                            {/* Botão SHOW */}
                                            <Link href={`/users/${userId}`} className="p-2 text-gray-400 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors" title="Visualizar">
                                                <Eye size={18} />
                                            </Link>
                                            {/* Botão EDIT */}
                                            <Link href={`/users/${userId}/edit`} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                                                <Edit2 size={18} />
                                            </Link>
                                            {/* Botão DELETE */}
                                            <button onClick={() => deleteUser(userId)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Excluir">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                )})}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginação Cursor */}
                    <div className="p-5 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <button
                            disabled={!prevCursor || loading}
                            onClick={() => loadUsers(prevCursor)}
                            className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl disabled:opacity-40 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 transition-all flex items-center gap-2 shadow-sm"
                        >
                            <ChevronLeft size={18}/> Anterior
                        </button>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Paginação</span>
                        <button
                            disabled={!nextCursor || loading}
                            onClick={() => loadUsers(nextCursor)}
                            className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-xl disabled:opacity-40 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200 transition-all flex items-center gap-2 shadow-sm"
                        >
                            Próxima <ChevronRight size={18}/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}