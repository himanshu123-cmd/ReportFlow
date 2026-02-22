import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { useAgency, useClients, useSubscription } from "@/hooks/use-agency";
import { Users, TrendingUp, DollarSign, Activity, Loader2 } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];

export default function Dashboard() {
  const { data: agency, isLoading: loadingAgency } = useAgency();
  const { data: clients, isLoading: loadingClients } = useClients();
  const { data: subscription, isLoading: loadingSub } = useSubscription();

  if (loadingAgency || loadingClients || loadingSub) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 p-8">
        <div className="max-w-7xl mx-auto space-y-8 animate-in-up">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">Overview for {agency?.name}</p>
            </div>
            <div className="px-4 py-2 bg-white rounded-lg border border-border shadow-sm text-sm font-medium">
              Plan: <span className="text-primary">{subscription?.plan}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Clients" 
              value={clients?.length.toString() || "0"} 
              change="+12.5%" 
              trend="up"
              icon={<Users className="w-5 h-5" />} 
            />
            <StatCard 
              title="Active Reports" 
              value="24" 
              change="+4.2%" 
              trend="up"
              icon={<TrendingUp className="w-5 h-5" />} 
            />
            <StatCard 
              title="Revenue" 
              value="$12,450" 
              change="+8.1%" 
              trend="up"
              icon={<DollarSign className="w-5 h-5" />} 
            />
            <StatCard 
              title="Avg. Response" 
              value="2.4h" 
              change="-15%" 
              trend="down"
              icon={<Activity className="w-5 h-5" />} 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-foreground">Revenue Overview</h3>
                <select className="bg-background border border-border rounded-lg text-sm px-3 py-1 outline-none focus:ring-2 focus:ring-primary/20">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                </select>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(246 80% 60%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(246 80% 60%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">New report generated for Client A</p>
                      <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
