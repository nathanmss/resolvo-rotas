import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import { Layout } from "@/components/layout";
import { useRoute, useUpdateRoute } from "@/hooks/use-routes";
import { optimizeRouteSequence } from "@/services/optimization";
import { RouteMetrics, Stop } from "@/types";
import { calculateTotalDistance, estimateDuration } from "@/services/metrics";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ChevronRight, Save, Route, Clock, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function OptimizationResultPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: route, isLoading } = useRoute(id || "");
  const updateRoute = useUpdateRoute();
  const { toast } = useToast();

  const [optimized, setOptimized] = useState<{ stops: Stop[], metrics: RouteMetrics, savings: number } | null>(null);
  const [originalMetrics, setOriginalMetrics] = useState<RouteMetrics | null>(null);

  useEffect(() => {
    if (route && !optimized) {
      // Calculate original metrics
      const origSeq = [route.origin, ...route.stops, route.destination];
      const origDist = calculateTotalDistance(origSeq);
      setOriginalMetrics({
        stopCount: route.stops.length,
        estimatedDistance: Number(origDist.toFixed(1)),
        estimatedDuration: estimateDuration(origDist, route.stops.length)
      });

      // Run optimization
      const result = optimizeRouteSequence(route.origin, route.destination, route.stops);
      setOptimized(result);
    }
  }, [route, optimized]);

  const handleSave = () => {
    if (!route || !optimized) return;
    
    updateRoute.mutate({
      id: route.id,
      optimizedStops: optimized.stops,
      metrics: optimized.metrics,
      status: 'optimized'
    }, {
      onSuccess: () => {
        toast({ title: "Rota otimizada salva com sucesso!" });
        setLocation(`/rota/${route.id}`);
      }
    });
  };

  if (isLoading || !route || !optimized || !originalMetrics) {
    return <Layout><div className="flex flex-col items-center justify-center p-20 gap-4">
      <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-primary"></div>
      <p className="text-slate-500 font-medium animate-pulse">Calculando a melhor rota...</p>
    </div></Layout>;
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setLocation(`/editar/${id}`)} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900">Resultado da Otimização</h1>
            <p className="text-sm text-slate-500">{route.name}</p>
          </div>
        </div>
        <Button onClick={handleSave} className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/20 hover-elevate hidden md:flex">
          <Save className="w-4 h-4" /> Salvar Rota
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-sm text-slate-500 mb-1 flex items-center gap-1.5"><Route className="w-4 h-4" /> Distância Original</div>
          <div className="text-xl font-bold text-slate-800">{originalMetrics.estimatedDistance} km</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-sm text-slate-500 mb-1 flex items-center gap-1.5"><Clock className="w-4 h-4" /> Tempo Original</div>
          <div className="text-xl font-bold text-slate-800">{originalMetrics.estimatedDuration} min</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 shadow-sm">
          <div className="text-sm text-blue-600 font-semibold mb-1 flex items-center gap-1.5"><Route className="w-4 h-4" /> Distância Otimizada</div>
          <div className="text-xl font-bold text-blue-900">{optimized.metrics.estimatedDistance} km</div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10 text-emerald-600"><ArrowDownRight className="w-24 h-24" /></div>
          <div className="text-sm text-emerald-700 font-semibold mb-1">Economia Estimada</div>
          <div className="text-2xl font-bold text-emerald-600">-{optimized.savings} km</div>
        </div>
      </div>

      {/* Comparison Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-200 rounded-full items-center justify-center text-slate-400 shadow-sm z-10">
          <ChevronRight className="w-5 h-5" />
        </div>

        {/* Original */}
        <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/60">
          <h3 className="font-display font-bold text-slate-700 mb-4 px-2">Ordem Original</h3>
          <div className="space-y-2">
            <div className="p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" /> {route.origin.address}
            </div>
            {route.stops.map((stop, i) => (
              <div key={stop.id} className="p-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                <span className="truncate">{stop.address}</span>
              </div>
            ))}
            <div className="p-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white shrink-0" /> {route.destination.address}
            </div>
          </div>
        </div>

        {/* Optimized */}
        <div className="bg-blue-50/50 p-5 rounded-3xl border border-blue-100 relative">
          <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
            <Check className="w-3 h-3" /> Otimizado
          </div>
          <h3 className="font-display font-bold text-blue-900 mb-4 px-2">Melhor Rota Encontrada</h3>
          <div className="space-y-2">
            <div className="p-3 bg-white border-2 border-transparent rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" /> {route.origin.address}
            </div>
            {optimized.stops.map((stop, i) => (
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                key={stop.id} 
                className="p-3 bg-white border-2 border-blue-500/20 rounded-xl text-sm font-medium text-blue-900 flex items-center gap-3 shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                <span className="truncate">{stop.address}</span>
                {stop.order !== i + 1 && (
                   <span className="ml-auto text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full shrink-0">Movido</span>
                )}
              </motion.div>
            ))}
            <div className="p-3 bg-white border-2 border-transparent rounded-xl text-sm font-medium text-slate-700 flex items-center gap-3 shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white shrink-0" /> {route.destination.address}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 md:hidden">
         <Button onClick={handleSave} className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/20 py-6 text-lg">
          <Save className="w-5 h-5" /> Salvar Otimização
        </Button>
      </div>
    </Layout>
  );
}
