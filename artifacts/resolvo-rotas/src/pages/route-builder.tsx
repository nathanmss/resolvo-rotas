import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { Layout } from "@/components/layout";
import { useCreateRoute, useUpdateRoute, useRoute } from "@/hooks/use-routes";
import { useToast } from "@/hooks/use-toast";
import { Stop } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Plus, Save, Sparkles, Trash2, GripVertical, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RouteBuilderPage() {
  const { id } = useParams();
  const isEditing = !!id;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { data: existingRoute, isLoading: isRouteLoading } = useRoute(id || "");
  const createRoute = useCreateRoute();
  const updateRoute = useUpdateRoute();

  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [stops, setStops] = useState<Stop[]>([]);
  const [newStopInput, setNewStopInput] = useState("");

  useEffect(() => {
    if (existingRoute && isEditing) {
      setName(existingRoute.name);
      setOrigin(existingRoute.origin.address);
      setDestination(existingRoute.destination.address);
      setStops(existingRoute.stops);
    }
  }, [existingRoute, isEditing]);

  const handleAddStop = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newStopInput.trim()) return;
    
    setStops([...stops, {
      id: uuidv4(),
      label: `Parada ${stops.length + 1}`,
      address: newStopInput.trim(),
      coordinates: null,
      order: stops.length + 1
    }]);
    setNewStopInput("");
  };

  const handleRemoveStop = (stopId: string) => {
    setStops(stops.filter(s => s.id !== stopId).map((s, i) => ({ ...s, order: i + 1 })));
  };

  const handleSave = (status: 'draft' | 'optimized' = 'draft') => {
    if (!name.trim()) return toast({ title: "O nome da rota é obrigatório", variant: "destructive" });
    if (!origin.trim()) return toast({ title: "O endereço de origem é obrigatório", variant: "destructive" });
    if (!destination.trim()) return toast({ title: "O endereço de destino é obrigatório", variant: "destructive" });
    
    const routeData = {
      name,
      origin: { label: "Origem", address: origin, coordinates: null },
      destination: { label: "Destino", address: destination, coordinates: null },
      stops,
      optimizedStops: existingRoute?.optimizedStops || [],
      status: isEditing ? existingRoute.status : status,
    };

    if (isEditing) {
      updateRoute.mutate({ id, ...routeData }, {
        onSuccess: () => {
          toast({ title: "Rota atualizada com sucesso!" });
          setLocation(`/rota/${id}`);
        }
      });
    } else {
      createRoute.mutate(routeData, {
        onSuccess: (data) => {
          toast({ title: "Rota criada com sucesso!" });
          if (status === 'optimized') {
            setLocation(`/resultado/${data.id}`);
          } else {
            setLocation(`/rota/${data.id}`);
          }
        }
      });
    }
  };

  const handleOptimize = () => {
    if (stops.length === 0) return toast({ title: "Adicione ao menos uma parada para otimizar", variant: "destructive" });
    handleSave('optimized');
  };

  if (isEditing && isRouteLoading) {
    return <Layout><div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div></Layout>;
  }

  return (
    <Layout>
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="rounded-full">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-display font-bold text-slate-900">
          {isEditing ? "Editar Rota" : "Nova Rota"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nome da Rota</label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Entregas Zona Sul"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-4 pt-2 relative">
              {/* Visual connection line */}
              <div className="absolute left-[1.1rem] top-10 bottom-6 w-0.5 bg-slate-200 -z-0"></div>

              <div className="relative z-10 flex gap-3">
                <div className="mt-3 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white shrink-0" />
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Origem</label>
                  <input 
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Digite o endereço de partida"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="relative z-10 flex gap-3">
                <div className="mt-3 w-3 h-3 rounded-full border-2 border-emerald-500 bg-white ring-4 ring-white shrink-0" />
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Destino</label>
                  <input 
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Digite o endereço final"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Paradas Intermediárias
              </h2>
              <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-xs font-bold">
                {stops.length}
              </span>
            </div>

            <form onSubmit={handleAddStop} className="flex gap-2 mb-6">
              <input 
                type="text"
                value={newStopInput}
                onChange={(e) => setNewStopInput(e.target.value)}
                placeholder="Adicionar novo endereço..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
              <Button type="submit" variant="secondary" className="px-5 rounded-xl font-semibold shrink-0">
                Adicionar
              </Button>
            </form>

            <div className="space-y-3">
              <AnimatePresence>
                {stops.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-100 rounded-xl">
                    Nenhuma parada adicionada ainda.
                  </motion.div>
                )}
                {stops.map((stop, index) => (
                  <motion.div
                    key={stop.id}
                    initial={{ opacity: 0, height: 0, scale: 0.95 }}
                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl group"
                  >
                    <div className="cursor-grab text-slate-300 hover:text-slate-500">
                      <GripVertical className="w-5 h-5" />
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 text-sm font-medium text-slate-700 truncate">
                      {stop.address}
                    </div>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleRemoveStop(stop.id)}
                      className="text-slate-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Sidebar Actions Column */}
        <div className="lg:col-span-5 space-y-4 sticky top-24">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl text-white shadow-xl shadow-slate-900/10">
            <h3 className="font-display font-bold text-lg mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" /> Pronto para otimizar?
            </h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Adicione todas as suas paradas. Nosso algoritmo organizará a melhor sequência para economizar tempo e combustível.
            </p>
            
            <button 
              onClick={handleOptimize}
              disabled={stops.length === 0 || createRoute.isPending || updateRoute.isPending}
              className="w-full py-3.5 px-4 bg-primary hover:bg-blue-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/30"
            >
              <Navigation className="w-5 h-5" />
              {stops.length > 0 ? "Otimizar Rota Agora" : "Adicione paradas primeiro"}
            </button>
            
            <button 
              onClick={() => handleSave('draft')}
              disabled={createRoute.isPending || updateRoute.isPending}
              className="w-full mt-3 py-3 px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Salvar como Rascunho
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
