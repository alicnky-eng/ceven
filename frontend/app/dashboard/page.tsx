'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const kpiData = [
  { title: 'Toplam Emisyon', value: '42.180 tCO2e', change: '-6.2%', trend: 'down' },
  { title: 'Karbon Yoğunluğu', value: '0.71 tCO2e/ton', change: '-3.8%', trend: 'down' },
  { title: 'Spesifik Enerji', value: '93.4 kWh/ton', change: '-2.1%', trend: 'down' },
  { title: 'CBAM Maliyeti', value: '€128.900', change: '+4.4%', trend: 'up' },
];

const monthlyEmission = [
  { month: 'Oca', scope1: 3200, scope2: 1800, scope3: 2200 },
  { month: 'Şub', scope1: 3000, scope2: 1700, scope3: 2100 },
  { month: 'Mar', scope1: 3100, scope2: 1650, scope3: 2000 },
  { month: 'Nis', scope1: 2950, scope2: 1600, scope3: 1900 },
  { month: 'May', scope1: 2850, scope2: 1550, scope3: 1800 },
  { month: 'Haz', scope1: 2700, scope2: 1500, scope3: 1750 },
];

const scopeShare = [
  { name: 'Kapsam 1', value: 39, color: '#dc2626' },
  { name: 'Kapsam 2', value: 24, color: '#f59e0b' },
  { name: 'Kapsam 3', value: 37, color: '#3b82f6' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Karbon ve Enerji Yönetim Paneli</h1>
            <p className="mt-1 text-sm text-slate-500">Canlı veri entegrasyonu öncesi demo önizleme ekranı</p>
          </div>
          <button className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Rapor İndir (Demo)
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpiData.map((item) => (
            <article key={item.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <p className="text-sm text-slate-500">{item.title}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
              <p className={`mt-2 text-sm font-medium ${item.trend === 'up' ? 'text-red-600' : 'text-emerald-600'}`}>
                {item.change} (geçen döneme göre)
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Aylık Emisyon Trendi (tCO2e)</h2>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyEmission}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="scope1" stroke="#dc2626" name="Kapsam 1" strokeWidth={2} />
                  <Line type="monotone" dataKey="scope2" stroke="#f59e0b" name="Kapsam 2" strokeWidth={2} />
                  <Line type="monotone" dataKey="scope3" stroke="#3b82f6" name="Kapsam 3" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Kapsam Dağılımı (%)</h2>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={scopeShare} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label>
                    {scopeShare.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100 lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Kapsam Bazlı Toplam Emisyonlar (Demo)</h2>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scopeShare}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" name="Pay (%)">
                    {scopeShare.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
