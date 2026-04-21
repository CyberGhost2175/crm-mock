import { Package, TrendingUp, AlertCircle, ShoppingCart, Users, DollarSign, Truck } from 'lucide-react';

const stats = [
  {
    label: 'Всего на складе',
    value: '12 450',
    unit: 'шт',
    change: '+12%',
    trend: 'up',
    icon: Package,
    color: 'blue'
  },
  {
    label: 'Заказов за неделю',
    value: '48',
    unit: 'шт',
    change: '+8%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'green'
  },
  {
    label: 'Выручка за месяц',
    value: '2 450 000',
    unit: '₸',
    change: '+15%',
    trend: 'up',
    icon: DollarSign,
    color: 'purple'
  },
  {
    label: 'Активных клиентов',
    value: '156',
    unit: '',
    change: '+4%',
    trend: 'up',
    icon: Users,
    color: 'orange'
  },
];

const lowStockItems = [
  { name: 'Роза Plateau Red', length: '75-80 см', stock: 45, min: 100, class: 'S6' },
  { name: 'Тюльпан White Proud', length: '60-65 см', stock: 28, min: 80, class: 'R1' },
  { name: 'Эустома Айша', length: '70-75 см', stock: 15, min: 50, class: 'A1' },
];

const recentOrders = [
  { id: 'KZ-2026-0127', client: 'Дария', city: 'Костанай', total: 38250, status: 'Доставлен', date: '21.04.2026' },
  { id: 'KZ-2026-0128', client: 'Виктория', city: 'Рудный', total: 52100, status: 'В пути', date: '21.04.2026' },
  { id: 'KZ-2026-0129', client: 'Магазин "Флора"', city: 'Алматы', total: 125000, status: 'Новый', date: '21.04.2026' },
];

const upcomingDeliveries = [
  { id: 'CN-2026-W16', date: '24.04.2026', status: 'В пути', items: 45, eta: '3 дня' },
  { id: 'CN-2026-W17', date: '01.05.2026', status: 'Отправлен', items: 52, eta: '10 дней' },
];

export function Dashboard() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Дашборд</h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">Обзор основных показателей бизнеса</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-6 md:mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm text-gray-600 mb-1 truncate">{stat.label}</p>
                <div className="flex items-baseline gap-1 md:gap-2">
                  <p className="text-lg md:text-2xl font-semibold text-gray-900">{stat.value}</p>
                  {stat.unit && <span className="text-xs md:text-sm text-gray-500">{stat.unit}</span>}
                </div>
                <p className="text-xs md:text-sm text-green-600 mt-1 md:mt-2">{stat.change}</p>
              </div>
              <div className={`p-2 md:p-3 rounded-lg bg-${stat.color}-50 flex-shrink-0`}>
                <stat.icon className={`w-4 h-4 md:w-6 md:h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-semibold text-gray-900">Низкий остаток</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {lowStockItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.length} • Класс {item.class}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-600">{item.stock} шт</p>
                    <p className="text-xs text-gray-500">мин: {item.min}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-900">Ожидаемые поставки</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingDeliveries.map((delivery, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-gray-900">{delivery.id}</p>
                    <p className="text-sm text-gray-500">{delivery.items} позиций • {delivery.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-600">
                      {delivery.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{delivery.eta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 md:p-6 border-b border-gray-100">
          <h2 className="text-base md:text-lg font-semibold text-gray-900">Последние заказы</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">№ Заказа</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Клиент</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Город</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Дата</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Сумма</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.client}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.city}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.total.toLocaleString()} ₸</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                      order.status === 'Доставлен' ? 'bg-green-50 text-green-600' :
                      order.status === 'В пути' ? 'bg-blue-50 text-blue-600' :
                      'bg-yellow-50 text-yellow-600'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
