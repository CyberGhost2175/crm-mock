import { useState } from 'react';
import { Plus, Package, FileText, Clock } from 'lucide-react';

const deliveries = [
  {
    id: 'CN-2026-W16',
    dateShipped: '2026-04-18',
    dateReceived: '2026-04-21',
    supplier: 'Yunnan Flowers Co.',
    carrier: 'Air Cargo Express',
    trackingNumber: 'AWB-987654321',
    status: 'Получен',
    items: 45,
    totalCost: 2850000,
    deliveryCost: 145000,
    customsFees: 85000,
    currency: 'RMB',
    rate: 62.5
  },
  {
    id: 'CN-2026-W15',
    dateShipped: '2026-04-11',
    dateReceived: '2026-04-14',
    supplier: 'Kunming Roses Ltd.',
    carrier: 'Express Logistics',
    trackingNumber: 'AWB-876543210',
    status: 'Получен',
    items: 52,
    totalCost: 3150000,
    deliveryCost: 158000,
    customsFees: 92000,
    currency: 'RMB',
    rate: 62.3
  },
  {
    id: 'CN-2026-W17',
    dateShipped: '2026-04-21',
    dateReceived: null,
    supplier: 'Yunnan Flowers Co.',
    carrier: 'Air Cargo Express',
    trackingNumber: 'AWB-765432109',
    status: 'В пути',
    items: 48,
    totalCost: 2950000,
    deliveryCost: 148000,
    customsFees: 88000,
    currency: 'RMB',
    rate: 62.8
  },
];

const statusColors = {
  'Получен': 'bg-green-50 text-green-600',
  'В пути': 'bg-blue-50 text-blue-600',
  'На таможне': 'bg-yellow-50 text-yellow-600',
  'Отправлен': 'bg-purple-50 text-purple-600',
  'Заказан': 'bg-gray-50 text-gray-600'
};

export function Deliveries() {
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Поставки из Китая</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Еженедельные поставки цветов и растений</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Новая поставка</span>
          <span className="sm:hidden">Создать</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Package className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Получено</p>
              <p className="text-2xl font-semibold text-gray-900">
                {deliveries.filter(d => d.status === 'Получен').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">В пути</p>
              <p className="text-2xl font-semibold text-gray-900">
                {deliveries.filter(d => d.status === 'В пути').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Всего позиций</p>
              <p className="text-2xl font-semibold text-gray-900">
                {deliveries.reduce((sum, d) => sum + d.items, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">За месяц</p>
              <p className="text-2xl font-semibold text-gray-900">{deliveries.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {deliveries.map((delivery) => (
          <div
            key={delivery.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{delivery.id}</h3>
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${statusColors[delivery.status as keyof typeof statusColors]}`}>
                      {delivery.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">Поставщик: {delivery.supplier}</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Подробнее →
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Дата отправки</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(delivery.dateShipped).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Дата получения</p>
                  <p className="text-sm font-medium text-gray-900">
                    {delivery.dateReceived
                      ? new Date(delivery.dateReceived).toLocaleDateString('ru-RU')
                      : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Перевозчик</p>
                  <p className="text-sm font-medium text-gray-900">{delivery.carrier}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Трек-номер</p>
                  <p className="text-sm font-medium text-blue-600 cursor-pointer hover:underline">
                    {delivery.trackingNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Позиций</p>
                  <p className="text-sm font-medium text-gray-900">{delivery.items}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Курс RMB/KZT</p>
                  <p className="text-sm font-medium text-gray-900">{delivery.rate}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Стоимость товара</p>
                  <p className="text-sm font-medium text-gray-900">
                    {delivery.totalCost.toLocaleString()} ₸
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Доставка</p>
                  <p className="text-sm font-medium text-gray-900">
                    {delivery.deliveryCost.toLocaleString()} ₸
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Таможенные сборы</p>
                  <p className="text-sm font-medium text-gray-900">
                    {delivery.customsFees.toLocaleString()} ₸
                  </p>
                </div>
                <div className="ml-auto">
                  <p className="text-xs text-gray-500 mb-1">Итого</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {(delivery.totalCost + delivery.deliveryCost + delivery.customsFees).toLocaleString()} ₸
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
