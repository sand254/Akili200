import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Users, BookOpen, Clock, Calendar } from 'lucide-react';

const visitData = [
  { day: 'Mon', visits: 120, loans: 45 },
  { day: 'Tue', visits: 150, loans: 52 },
  { day: 'Wed', visits: 180, loans: 68 },
  { day: 'Thu', visits: 160, loans: 61 },
  { day: 'Fri', visits: 210, loans: 85 },
  { day: 'Sat', visits: 250, loans: 92 },
  { day: 'Sun', visits: 190, loans: 74 },
];

const categoryData = [
  { name: 'Fiction', value: 400, color: '#A65D3D' },
  { name: 'Non-Fiction', value: 300, color: '#7D8E7B' },
  { name: 'Reference', value: 200, color: '#E6D5B8' },
  { name: 'Swahili', value: 150, color: '#4A3728' },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl font-bold italic text-terracotta tracking-tight">Analytics Explorer</h2>
          <p className="text-sage italic font-medium">Daily insights and library performance across Mombasa</p>
        </div>
        <div className="flex h-10 items-center gap-2 rounded-xl bg-white px-4 border border-sand py-2 shadow-sm order-first md:order-last">
          <Calendar className="h-4 w-4 text-sage" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-wood">Apr 1, 2026 - Apr 30, 2026</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Weekly Visits', value: '1,260', change: '+12%', icon: Users },
          { label: 'Total Loans', value: '477', change: '+5%', icon: BookOpen },
          { label: 'Avg Hold Time', value: '11 days', change: '-2d', icon: Clock },
          { label: 'Active Members', value: '3,842', change: '+85', icon: TrendingUp },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-sand shadow-sm">
            <header className="flex items-center justify-between mb-2">
              <stat.icon className="h-5 w-5 text-terracotta" />
              <span className={`text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                stat.change.startsWith('+') ? 'text-sage' : 'text-terracotta'
              }`}>
                {stat.change}
              </span>
            </header>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">{stat.label}</p>
            <p className="font-serif text-3xl font-bold text-wood italic">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-sand shadow-sm">
          <header className="mb-8 flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-wood italic">Engagement Trends</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-sage">
                 <div className="h-2 w-2 rounded-full bg-sage" /> Visits
              </div>
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-terracotta">
                 <div className="h-2 w-2 rounded-full bg-terracotta" /> Loans
              </div>
            </div>
          </header>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6D5B8" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#7D8E7B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#7D8E7B' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E6D5B8', backgroundColor: '#FAF7F2', fontSize: '12px', fontWeight: 700 }}
                  cursor={{ fill: 'rgba(166, 93, 61, 0.05)' }}
                />
                <Bar dataKey="visits" fill="#7D8E7B" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="loans" fill="#A65D3D" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-sand shadow-sm">
           <h3 className="font-serif text-xl font-bold text-wood italic mb-6">Catalog Mix</h3>
           <div className="h-[200px] w-full relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={categoryData}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {categoryData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-sm font-bold text-wood font-serif">11.4k</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Items</span>
             </div>
           </div>
           <div className="mt-8 space-y-3">
             {categoryData.map((item) => (
               <div key={item.name} className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-bold text-wood uppercase tracking-tighter">{item.name}</span>
                 </div>
                 <span className="text-[10px] font-mono text-sage">{item.value}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
