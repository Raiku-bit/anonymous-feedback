"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    BarChart3,
    TrendingUp,
    MessageSquare,
    Filter,
    Smile,
    Meh,
    Frown,
    Calendar,
    Search,
    LogOut
} from 'lucide-react';
import AuthGuard from '@/app/components/AuthGuard';
import { signOut } from '@/app/lib/auth';
import { supabase } from '@/app/lib/supabase';

// Tipo de datos para feedback - preparado para Supabase
type Feedback = {
    id: string;
    rating: 1 | 2 | 3;
    message: string;
    category: string;
    created_at: string;
};

function DashboardContent() {
    const [feedback, setFeedback] = useState<Feedback[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filterCategory, setFilterCategory] = useState<string>('all');
    const [filterRating, setFilterRating] = useState<number | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const router = useRouter();

    // Fetch feedback from Supabase
    useEffect(() => {
        async function fetchFeedback() {
            try {
                setLoading(true);
                setError(null);

                const { data, error: fetchError } = await supabase
                    .from('feedbacks')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (fetchError) {
                    throw fetchError;
                }

                setFeedback(data || []);
            } catch (err: any) {
                console.error('Error fetching feedback:', err);
                setError(err.message || 'Error al cargar los datos');
            } finally {
                setLoading(false);
            }
        }

        fetchFeedback();
    }, []);

    // Calcular estadísticas
    const totalFeedback = feedback.length;
    const avgRating = totalFeedback > 0
        ? (feedback.reduce((acc, f) => acc + f.rating, 0) / totalFeedback).toFixed(1)
        : '0.0';
    const ratingCounts = {
        1: feedback.filter(f => f.rating === 1).length,
        2: feedback.filter(f => f.rating === 2).length,
        3: feedback.filter(f => f.rating === 3).length,
    };

    // Filtrar feedback
    const filteredFeedback = feedback.filter(f => {
        const matchesCategory = filterCategory === 'all' || f.category === filterCategory;
        const matchesRating = filterRating === 'all' || f.rating === filterRating;
        const matchesSearch = f.message.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesRating && matchesSearch;
    });

    const getRatingIcon = (rating: number) => {
        switch (rating) {
            case 1: return <Frown className="w-5 h-5 text-red-500" />;
            case 2: return <Meh className="w-5 h-5 text-yellow-500" />;
            case 3: return <Smile className="w-5 h-5 text-green-500" />;
            default: return null;
        }
    };

    const getRatingLabel = (rating: number) => {
        switch (rating) {
            case 1: return 'Malo';
            case 2: return 'Ok';
            case 3: return 'Top';
            default: return '';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('es', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    };

    const handleLogout = async () => {
        try {
            await signOut();
            router.push('/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-zinc-400">Cargando feedback...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="w-16 h-16 bg-red-500/10 border border-red-500/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h2 className="text-white text-xl font-bold mb-2">Error al cargar datos</h2>
                    <p className="text-zinc-400 mb-6">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors"
                    >
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-zinc-400 selection:bg-blue-500/30 selection:text-blue-200">
            {/* Background effects */}
            <div className="bg-grid-pattern fixed inset-0 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-700/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-blue-400">
                            <BarChart3 className="w-3.5 h-3.5" />
                            Panel de Control
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700 hover:text-white transition-all"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="text-sm font-medium">Cerrar Sesión</span>
                        </button>
                    </div>
                    <h1 className="text-5xl font-bold tracking-tight text-white mb-3">
                        Dashboard de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">Feedback</span>
                    </h1>
                    <p className="text-zinc-500 text-lg">
                        Visualiza y analiza todos los comentarios recibidos de forma anónima
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Feedback */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <MessageSquare className="w-8 h-8 text-blue-500" />
                            <span className="text-2xl">📊</span>
                        </div>
                        <h3 className="text-zinc-400 text-sm font-medium mb-1">Total Reportes</h3>
                        <p className="text-white text-3xl font-bold">{totalFeedback}</p>
                    </div>

                    {/* Average Rating */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <TrendingUp className="w-8 h-8 text-green-500" />
                            <span className="text-2xl">⭐</span>
                        </div>
                        <h3 className="text-zinc-400 text-sm font-medium mb-1">Rating Promedio</h3>
                        <p className="text-white text-3xl font-bold">{avgRating}/3</p>
                    </div>

                    {/* Positive Feedback */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <Smile className="w-8 h-8 text-green-500" />
                            <span className="text-2xl">😊</span>
                        </div>
                        <h3 className="text-zinc-400 text-sm font-medium mb-1">Positivos</h3>
                        <p className="text-white text-3xl font-bold">{ratingCounts[3]}</p>
                    </div>

                    {/* Negative Feedback */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <Frown className="w-8 h-8 text-red-500" />
                            <span className="text-2xl">😞</span>
                        </div>
                        <h3 className="text-zinc-400 text-sm font-medium mb-1">Negativos</h3>
                        <p className="text-white text-3xl font-bold">{ratingCounts[1]}</p>
                    </div>
                </div>

                {/* Rating Distribution */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 mb-8">
                    <h2 className="text-white text-xl font-bold mb-6">Distribución de Ratings</h2>
                    <div className="space-y-4">
                        {[3, 2, 1].map(rating => {
                            const count = ratingCounts[rating as 1 | 2 | 3];
                            const percentage = totalFeedback > 0 ? (count / totalFeedback) * 100 : 0;
                            return (
                                <div key={rating} className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 w-24">
                                        {getRatingIcon(rating)}
                                        <span className="text-zinc-300 text-sm font-medium">{getRatingLabel(rating)}</span>
                                    </div>
                                    <div className="flex-1 bg-zinc-900 rounded-full h-3 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${rating === 3 ? 'bg-green-500' : rating === 2 ? 'bg-yellow-500' : 'bg-red-500'
                                                }`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                    <span className="text-zinc-400 text-sm font-medium w-16 text-right">
                                        {count} ({percentage.toFixed(0)}%)
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Filter className="w-5 h-5 text-blue-400" />
                        <h2 className="text-white text-lg font-bold">Filtros</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Buscar en mensajes..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                            />
                        </div>

                        {/* Category Filter */}
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer"
                        >
                            <option value="all">Todas las categorías</option>
                            <option value="General">General</option>
                            <option value="Error/Bug">Error/Bug</option>
                            <option value="Sugerencia">Sugerencia</option>
                        </select>

                        {/* Rating Filter */}
                        <select
                            value={filterRating}
                            onChange={(e) => setFilterRating(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                            className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer"
                        >
                            <option value="all">Todos los ratings</option>
                            <option value="3">Top (3)</option>
                            <option value="2">Ok (2)</option>
                            <option value="1">Malo (1)</option>
                        </select>
                    </div>
                </div>

                {/* Feedback List */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-white text-xl font-bold">
                            Reportes ({filteredFeedback.length})
                        </h2>
                    </div>

                    {filteredFeedback.length === 0 ? (
                        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-12 text-center">
                            <MessageSquare className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                            <p className="text-zinc-500">No se encontraron reportes con los filtros seleccionados</p>
                        </div>
                    ) : (
                        filteredFeedback.map((feedback) => (
                            <div
                                key={feedback.id}
                                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all group"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        {getRatingIcon(feedback.rating)}
                                        <span className="text-zinc-300 font-semibold">{getRatingLabel(feedback.rating)}</span>
                                        <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-blue-400 font-medium">
                                            {feedback.category}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-500 text-sm">
                                        <Calendar className="w-4 h-4" />
                                        {formatDate(feedback.created_at)}
                                    </div>
                                </div>
                                <p className="text-zinc-400 leading-relaxed">{feedback.message}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    return (
        <AuthGuard>
            <DashboardContent />
        </AuthGuard>
    );
}