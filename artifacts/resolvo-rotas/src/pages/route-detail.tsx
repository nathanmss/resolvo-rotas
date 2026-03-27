import { useLocation, useParams } from "wouter";
import { Layout } from "@/components/layout";
import { useRoute, useDeleteRoute, useCreateRoute } from "@/hooks/use-routes";
import { StatusBadge } from "@/components/status-badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ArrowLeft, Clock, Copy, Edit2, MapPin, Navigation, Route as RouteIcon, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function RouteDetailPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: route, isLoading } = useRoute(id || "");
  const deleteRoute = useDeleteRoute();
  const createRoute = useCreateRoute();
  const { toast } = useToast();

  if (isLoading || !route) {
    return <Layout><div className="flex justify-center p-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div></Layout>;
  }

  const stopsToDisplay = route.status === 'optimized' && route.optimizedStops.length > 0 
    ? route.optimizedStops 
    : route.stops;

  const handleDelete = () => {
    if (confirm("Tem certeza que deseja excluir esta rota permanentemente?")) {
      deleteRoute.mutate(route.id, {
        onSuccess: () => {
          toast({ title: "Rota excluída com sucesso" });
          setLocation("/");
        }
      });
    }
  };

  const handleDuplicate = () => {
    createRoute.mutate({
      name: `${route.name} (Cópia)`,
      origin: route.origin,
      destination: route.destination,
      stops: route.stops,
      optimizedStops: route.optimizedStops,
      status: 'draft',
      metrics: route.metrics
    }, {
      onSuccess: (newRoute) => {
        toast({ title: "Rota duplicada!" });
        setLocation(`/editar/${newRoute.id}`);
      }
    });
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="rounded-full mt-1 shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-display font-bold text-slate-900">{route.name}</h1>
              <StatusBadge status={route.status} />
            </div>
            <p className="text-sm text-slate-500">
              Criada em {format(new Date(route.createdAt), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleDuplicate} className="rounded-xl bg-white">
            <Copy className="w-4 h-4 mr-2" /> Duplicar
          </Button>
          <Button onClick={() => setLocation(`/editar/${route.id}`)} className="rounded-xl bg-primary text-white hover-elevate">
            <Edit2 className="w-4 h-4 mr-2" /> Editar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" /> Itinerário {route.status === 'optimized' ? 'Otimizado' : ''}
            </h3>
            
            <div className="relative pl-4 space-y-6 before:absolute before:inset-0 before:ml-[23px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-slate-200 before:to-emerald-500">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 ring-4 ring-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[7px]"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-slate-50 p-4 rounded-xl border border-slate-200 ml-4 shadow-sm">
                  <div className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-wider">Origem</div>
                  <div className="font-medium text-slate-800">{route.origin.address}</div>
                </div>
              </div>

              {stopsToDisplay.map((stop, i) => (
                <div key={stop.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white border-2 border-slate-300 ring-4 ring-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[7px]">
                    <span className="text-[10px] font-bold text-slate-500">{i + 1}</span>
                  </div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-white p-4 rounded-xl border border-slate-200 ml-4 hover:border-primary/30 transition-colors shadow-sm">
                    <div className="font-medium text-slate-700">{stop.address}</div>
                  </div>
                </div>
              ))}

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white border-4 border-emerald-500 ring-4 ring-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[7px]"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-slate-50 p-4 rounded-xl border border-slate-200 ml-4 shadow-sm">
                  <div className="text-xs font-bold text-emerald-600 mb-1 uppercase tracking-wider">Destino Final</div>
                  <div className="font-medium text-slate-800">{route.destination.address}</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="space-y-6">
          {route.metrics ? (
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-900/10 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 opacity-5"><Navigation className="w-32 h-32" /></div>
              <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2">
                Resumo da Viagem
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <MapPin className="w-5 h-5" /> Paradas
                  </div>
                  <div className="font-bold text-xl">{route.metrics.stopCount}</div>
                </div>
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <RouteIcon className="w-5 h-5" /> Distância
                  </div>
                  <div className="font-bold text-xl text-blue-400">{route.metrics.estimatedDistance} km</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Clock className="w-5 h-5" /> Tempo Est.
                  </div>
                  <div className="font-bold text-xl text-emerald-400">~{route.metrics.estimatedDuration} min</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 text-center">
              <Navigation className="w-10 h-10 text-blue-300 mx-auto mb-3" />
              <h3 className="font-display font-bold text-blue-900 mb-2">Rota não otimizada</h3>
              <p className="text-sm text-blue-700/80 mb-4">Otimize esta rota para calcular distâncias e tempo estimado.</p>
              <Button onClick={() => setLocation(`/resultado/${route.id}`)} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Otimizar Agora
              </Button>
            </div>
          )}

          <div className="bg-red-50 border border-red-100 rounded-3xl p-5">
            <h4 className="text-sm font-bold text-red-900 mb-2">Zona de Perigo</h4>
            <p className="text-xs text-red-700/80 mb-4">A exclusão da rota não pode ser desfeita.</p>
            <Button variant="destructive" onClick={handleDelete} className="w-full rounded-xl bg-red-600 hover:bg-red-700">
              <Trash2 className="w-4 h-4 mr-2" /> Excluir Rota
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
