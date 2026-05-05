'use client';

import { useState } from 'react';
import { fetchService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { ArrowLeft, UserPlus, Save, Shield, Activity } from 'lucide-react';
import Link from 'next/link';

export default function NewUserPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [formData, setFormData] = useState({
        name: '', email: '', password: '', password_confirmation: '', role: '', is_active: true
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg('');
        if (formData.password.length < 8) return setErrorMsg('A senha deve ter no mínimo 8 caracteres.');
        if (formData.password !== formData.password_confirmation) return setErrorMsg('A confirmação da senha não confere.');
        if (!formData.role) return setErrorMsg('Selecione um cargo para o usuário.');

        try {
            setLoading(true);
            await fetchService('USERS', '/users', { method: 'POST', body: JSON.stringify(formData) });
            router.push('/users');
        } catch (error: any) {
            setErrorMsg(error.message || 'Erro ao criar usuário.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] p-4 flex items-center justify-center">
            <div className="max-w-4xl w-full">
                <Link href="/users" className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium mb-3 transition-colors text-sm">
                    <ArrowLeft size={16} /> Voltar
                </Link>

                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
                    {/* Header Horizontal Compacto */}
                    <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-pink-50 to-white flex items-center gap-4">
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
                            <UserPlus size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Novo Cliente</h1>
                            <p className="text-gray-500 text-sm">Preencha os dados e configure os acessos.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 space-y-5">
                        {errorMsg && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm font-bold animate-pulse">{errorMsg}</div>}

                        {/* Grid 2 Colunas para otimizar espaço */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Nome Completo</label>
                                <input required type="text" maxLength={255} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" placeholder="Ex: Gabriel Lourenço" onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">E-mail de Acesso</label>
                                <input required type="email" maxLength={255} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" placeholder="Ex: gabriel@empresa.com" onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Senha (Min: 8)</label>
                                <input required type="password" minLength={8} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" placeholder="••••••••" onChange={e => setFormData({...formData, password: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700">Confirmar Senha</label>
                                <input required type="password" minLength={8} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800" placeholder="••••••••" onChange={e => setFormData({...formData, password_confirmation: e.target.value})} />
                            </div>
                        </div>

                        {/* Configurações em linha */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5"><Shield size={14} className="text-pink-500"/> Cargo no Sistema</label>
                                <select required className="w-full p-2.5 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 text-sm font-medium text-gray-800 cursor-pointer" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                                    <option value="" disabled>Selecione um cargo...</option>
                                    <option value="admin">Administrador (admin)</option>
                                    <option value="user">Usuário Padrão (user)</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5"><Activity size={14} className={formData.is_active ? 'text-green-500' : 'text-gray-400'}/> Status da Conta</label>
                                <div className="flex items-center gap-3 p-2.5 bg-white border border-gray-200 rounded-lg cursor-pointer select-none" onClick={() => setFormData({...formData, is_active: !formData.is_active})}>
                                    <div className={`w-10 h-5 rounded-full transition-colors relative ${formData.is_active ? 'bg-green-500' : 'bg-gray-300'}`}>
                                        <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-[3px] transition-transform ${formData.is_active ? 'translate-x-[22px]' : 'translate-x-1'}`}></div>
                                    </div>
                                    <span className={`font-bold text-sm ${formData.is_active ? 'text-green-600' : 'text-gray-500'}`}>{formData.is_active ? 'Conta Ativa' : 'Conta Inativa'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-3 border-t border-gray-100 flex justify-end gap-3">
                            <Link href="/users" className="px-5 py-2 text-sm text-gray-600 font-bold bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Cancelar</Link>
                            <button disabled={loading} type="submit" className="px-5 py-2 text-sm bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 shadow-md shadow-pink-200 flex items-center gap-2 disabled:opacity-50">
                                <Save size={16} /> {loading ? 'Salvando...' : 'Salvar Usuário'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}