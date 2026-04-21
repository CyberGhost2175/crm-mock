import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';

const orders = [
  {
    id: 'KZ-2026-0127',
    client: 'Дария',
    phone: '+7 771 481 97 67',
    city: 'Костанай',
    address: 'ул. Абая, д. 45, кв. 12',
    date: '2026-04-21',
    time: '14:30',
    items: [
      { variety: 'Plateau Red', length: '75-80', class: 'S6', qty: 450, price: 85, total: 38250 }
    ],
    total: 38250,
    status: 'Доставлен',
    paymentMethod: 'Каспи',
    paymentStatus: 'Полная',
    deliveryType: 'Доставка',
    courier: 'Мейрам (404ZLZ)',
    deliveryCost: 2000,
    type: 'Оптовая'
  },
  {
    id: 'KZ-2026-0128',
    client: 'Виктория',
    phone: '+7 747 673 73 02',
    city: 'Рудный',
    address: 'пр. Ленина, д. 78',
    date: '2026-04-21',
    time: '16:00',
    items: [
      { variety: 'Айша', length: '80-85', class: 'A1', qty: 200, price: 135, total: 27000 },
      { variety: 'White Proud', length: '60-65', class: 'R1', qty: 300, price: 85, total: 25500 }
    ],
    total: 52500,
    status: 'В пути',
    paymentMethod: 'Наличные',
    paymentStatus: 'Частичная',
    deliveryType: 'Доставка',
    courier: 'Асан (123ABC)',
    deliveryCost: 3500,
    type: 'Оптовая'
  },
  {
    id: 'KZ-2026-0129',
    client: 'Магазин "Флора"',
    phone: '+7 702 555 12 34',
    city: 'Алматы',
    address: 'ул. Фурманова, д. 234',
    date: '2026-04-21',
    time: '10:00',
    items: [
      { variety: 'Plateau Red', length: '75-80', class: 'S6', qty: 600, price: 120, total: 72000 },
      { variety: 'Королевская', length: '80-90', class: 'A1', qty: 300, price: 170, total: 51000 }
    ],
    total: 123000,
    status: 'Новый',
    paymentMethod: 'Безналичные',
    paymentStatus: 'Не оплачено',
    deliveryType: 'Самовывоз',
    courier: null,
    deliveryCost: 0,
    type: 'Оптовая'
  },
  {
    id: 'KZ-2026-0130',
    client: 'Анна',
    phone: '+7 777 888 99 00',
    city: 'Костанай',
    address: 'ул. Карбышева, д. 12, кв. 5',
    date: '2026-04-22',
    time: '12:00',
    items: [
      { variety: 'Plateau Red', length: '75-80', class: 'S6', qty: 50, price: 150, total: 7500 },
      { variety: 'Мандала', length: '70-75', class: 'S6', qty: 30, price: 180, total: 5400 }
    ],
    total: 12900,
    status: 'Подтверждён',
    paymentMethod: 'Каспи',
    paymentStatus: 'Полная',
    deliveryType: 'Доставка',
    courier: 'Мейрам (404ZLZ)',
    deliveryCost: 1500,
    type: 'Розничная'
  },
];

const statusColors = {
  'Новый': 'bg-yellow-50 text-yellow-600',
  'Подтверждён': 'bg-blue-50 text-blue-600',
  'В пути': 'bg-purple-50 text-purple-600',
  'Доставлен': 'bg-green-50 text-green-600',
  'Отменён': 'bg-red-50 text-red-600'
};

export function Orders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('Все');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.phone.includes(searchQuery);
    const matchesStatus = selectedStatus === 'Все' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Заказы</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Управление продажами и заказами клиентов</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Новый заказ</span>
          <span className="sm:hidden">Создать</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mb-4 md:mb-6">
        {['Все', 'Новый', 'Подтверждён', 'В пути', 'Доставлен'].map((status) => {
          const count = status === 'Все'
            ? orders.length
            : orders.filter(o => o.status === status).length;

          return (
            <div
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`p-3 md:p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedStatus === status
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <p className="text-xs md:text-sm text-gray-600 mb-1 truncate">{status}</p>
              <p className="text-lg md:text-2xl font-semibold text-gray-900">{count}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по номеру заказа, клиенту или телефону..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${statusColors[order.status as keyof typeof statusColors]}`}>
                      {order.status}
                    </span>
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                      {order.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{order.client}</span>
                      <span>•</span>
                      <span>{order.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-gray-900">{order.total.toLocaleString()} ₸</p>
                  <p className="text-sm text-gray-500">{order.paymentMethod}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Город</p>
                  <p className="text-sm font-medium text-gray-900">{order.city}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Дата отправки</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(order.date).toLocaleDateString('ru-RU')} {order.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Тип доставки</p>
                  <p className="text-sm font-medium text-gray-900">{order.deliveryType}</p>
                </div>
                {order.courier && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Курьер</p>
                    <p className="text-sm font-medium text-gray-900">{order.courier}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-500 mb-1">Статус оплаты</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                    order.paymentStatus === 'Полная' ? 'bg-green-50 text-green-600' :
                    order.paymentStatus === 'Частичная' ? 'bg-yellow-50 text-yellow-600' :
                    'bg-red-50 text-red-600'
                  }`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Состав заказа:</p>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex-1">
                        <span className="text-gray-900">{item.variety}</span>
                        <span className="text-gray-500"> • {item.length} см • {item.class} • </span>
                        <span className="text-gray-900">{item.qty} шт</span>
                        <span className="text-gray-500"> × {item.price} ₸</span>
                      </div>
                      <span className="font-medium text-gray-900">{item.total.toLocaleString()} ₸</span>
                    </div>
                  ))}
                  {order.deliveryCost > 0 && (
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                      <span className="text-gray-600">Доставка</span>
                      <span className="font-medium text-gray-900">{order.deliveryCost.toLocaleString()} ₸</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
