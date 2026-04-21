import { TrendingUp, DollarSign, Package, Users } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const salesByDay = [
  { date: '15.04', orders: 12, revenue: 456000 },
  { date: '16.04', orders: 8, revenue: 324000 },
  { date: '17.04', orders: 15, revenue: 587000 },
  { date: '18.04', orders: 18, revenue: 721000 },
  { date: '19.04', orders: 14, revenue: 542000 },
  { date: '20.04', orders: 22, revenue: 845000 },
  { date: '21.04', orders: 16, revenue: 623000 },
];

const topVarieties = [
  { name: 'Plateau Red', sold: 4500, revenue: 540000 },
  { name: 'Айша', sold: 3200, revenue: 432000 },
  { name: 'White Proud', sold: 2800, revenue: 238000 },
  { name: 'Мандала', sold: 1500, revenue: 217500 },
  { name: 'Королевская', sold: 1200, revenue: 204000 },
];

const salesByCategory = [
  { name: 'Роза', value: 45, color: '#EF4444' },
  { name: 'Кустовая роза', value: 25, color: '#F59E0B' },
  { name: 'Тюльпан', value: 15, color: '#10B981' },
  { name: 'Эустома', value: 8, color: '#8B5CF6' },
  { name: 'Лилия', value: 7, color: '#EC4899' },
];

const salesByColor = [
  { name: 'Красный', value: 35 },
  { name: 'Белый', value: 28 },
  { name: 'Розовый', value: 20 },
  { name: 'Сиреневый', value: 10 },
  { name: 'Жёлтый', value: 7 },
];

export function Analytics() {
  const totalRevenue = salesByDay.reduce((sum, day) => sum + day.revenue, 0);
  const totalOrders = salesByDay.reduce((sum, day) => sum + day.orders, 0);
  const avgCheck = Math.round(totalRevenue / totalOrders);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Аналитика</h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">Отчёты и статистика продаж</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-6 md:mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Выручка за неделю</p>
              <p className="text-2xl font-semibold text-gray-900">{totalRevenue.toLocaleString()} ₸</p>
              <p className="text-sm text-green-600 mt-2">+18% к прошлой неделе</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Заказов за неделю</p>
              <p className="text-2xl font-semibold text-gray-900">{totalOrders}</p>
              <p className="text-sm text-green-600 mt-2">+12% к прошлой неделе</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Средний чек</p>
              <p className="text-2xl font-semibold text-gray-900">{avgCheck.toLocaleString()} ₸</p>
              <p className="text-sm text-green-600 mt-2">+5% к прошлой неделе</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Новых клиентов</p>
              <p className="text-2xl font-semibold text-gray-900">8</p>
              <p className="text-sm text-green-600 mt-2">+3 к прошлой неделе</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
        <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Динамика продаж</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value: number) => value.toLocaleString() + ' ₸'}
              />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Продажи по категориям</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={salesByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {salesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Топ-5 сортов по продажам</h2>
          <div className="space-y-4">
            {topVarieties.map((variety, idx) => (
              <div key={idx} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{variety.name}</p>
                  <p className="text-sm text-gray-500">{variety.sold} штук продано</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{variety.revenue.toLocaleString()} ₸</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
          <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Продажи по цветам</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesByColor} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
