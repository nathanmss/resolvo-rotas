import { Link, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { useRoutes, useDeleteRoute, useCreateRoute } from "@/hooks/use-routes";
import { StatusBadge } from "@/components/status-badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { motion } from "framer-motion";
import { Copy, MapPin, MoreVertical, Plus, Route, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { data: routes, isLoading } = useRoutes();
  const deleteMutation = useDeleteRoute();
  const createMutation = useCreateRoute();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleDuplicate = (route: any) => {
    createMutation.mutate(
      {
        name: `${route.name} (Cópia)`,
        origin: route.origin,
        destination: route.destination,
        stops: route.stops,
        optimizedStops: route.optimizedStops,
        status: 'draft',
        metrics: route.metrics
      },
      {
        onSuccess: (newRoute) => {
          toast({ title: "Rota duplicada com sucesso!" });
          setLocation(`/editar/${newRoute.id}`);
        }
      }
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta rota?")) {
      deleteMutation.mutate(id, {
        onSuccess: () => toast({ title: "Rota excluída!" })
      });
    }
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Suas Rotas</h1>
          <p className="text-slate-500 mt-1">Gerencie e otimize seus trajetos diários.</p>
        </div>
        <Link href="/criar" className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 hover-elevate">
          <Plus className="w-5 h-5" />
          Nova Rota
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-slate-200 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : routes?.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white rounded-3xl border border-slate-200/60 shadow-sm"
        >
          <img src={`${import.meta.env.BASE_URL}images/empty-routes.png`} alt="Nenhuma rota" className="w-48 h-48 object-contain mb-6 opacity-90" />
          <h3 className="text-xl font-display font-bold text-slate-900">Nenhuma rota encontrada</h3>
          <p className="text-slate-500 max-w-sm mt-2 mb-8">
            Você ainda não planejou nenhuma rota. Crie sua primeira rota para começar a otimizar seu tempo.
          </p>
          <Link href="/criar" className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/25 hover-elevate">
            <Plus className="w-5 h-5" />
            Criar Minha Primeira Rota
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes?.map((route, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={route.id}
              className="group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col h-full relative cursor-pointer"
              onClick={() => setLocation(`/rota/${route.id}`)}
            >
              <div className="flex justify-between items-start mb-4">
                <StatusBadge status={route.status} />
                <div onClick={e => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-700 -mr-2 -mt-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl">
                      <DropdownMenuItem onClick={() => setLocation(`/editar/${route.id}`)}>
                        Editar Rota
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDuplicate(route)}>
                        <Copy className="w-4 h-4 mr-2" /> Duplicar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(route.id)} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                        <Trash2 className="w-4 h-4 mr-2" /> Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <h3 className="font-display font-bold text-lg text-slate-900 mb-1 line-clamp-1">{route.name}</h3>
              <p className="text-xs text-slate-500 mb-4">
                Atualizado em {format(new Date(route.updatedAt), "dd 'de' MMM, HH:mm", { locale: ptBR })}
              </p>

              <div className="flex-1 space-y-3 mb-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-blue-50" />
                    <div className="w-0.5 h-6 bg-slate-100 my-0.5" />
                  </div>
                  <p className="text-sm text-slate-700 line-clamp-1 font-medium">{route.origin.address}</p>
                </div>
                
                <div className="flex items-center gap-3 pl-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <p className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {route.stops.length} paradas intermédias
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex flex-col items-center">
                    <div className="w-0.5 h-6 bg-slate-100 mb-0.5" />
                    <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white" />
                  </div>
                  <p className="text-sm text-slate-700 line-clamp-1 font-medium">{route.destination.address}</p>
                </div>
              </div>

              {route.metrics && (
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Route className="w-4 h-4 text-primary" />
                    {route.metrics.estimatedDistance} km
                  </div>
                  <div className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md text-xs font-bold">
                    ~{route.metrics.estimatedDuration} min
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </Layout>
  );
}
