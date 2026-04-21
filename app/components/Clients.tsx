import { useState } from 'react';
import { Search, Plus, Phone, MapPin, ShoppingBag } from 'lucide-react';

const clients = [
  {
    id: 1,
    name: 'Дария',
    phone: '+7 771 481 97 67',
    type: 'Розничный',
    city: 'Костанай',
    address: 'ул. Абая, д. 45, кв. 12',
    firstPurchase: '2025-02-15',
    lastPurchase: '2026-04-21',
    totalOrders: 15,
    totalAmount: 456000,
    debt: 0
  },
  {
    id: 2,
    name: 'Виктория',
    phone: '+7 747 673 73 02',
    type: 'Оптовый',
    city: 'Рудный',
    address: 'пр. Ленина, д. 78',
    firstPurchase: '2024-11-10',
    lastPurchase: '2026-04-21',
    totalOrders: 28,
    totalAmount: 1250000,
    debt: 25000
  },
  {
    id: 3,
    name: 'Магазин "Флора"',
    phone: '+7 702 555 12 34',
    company: 'ТОО "Флора"',
    type: 'Оптовый',
    city: 'Алматы',
    address: 'ул. Фурманова, д. 234',
    firstPurchase: '2024-03-20',
    lastPurchase: '2026-04-20',
    totalOrders: 142,
    totalAmount: 8750000,
    debt: 0
  },
  {
    id: 4,
    name: 'Анна',
    phone: '+7 777 888 99 00',
    type: 'Розничный',
    city: 'Костанай',
    address: 'ул. Карбышева, д. 12, кв. 5',
    firstPurchase: '2025-08-05',
    lastPurchase: '2026-04-18',
    totalOrders: 8,
    totalAmount: 124000,
    debt: 0
  },
  {
    id: 5,
    name: 'Цветочный салон "Роза"',
    phone: '+7 700 123 45 67',
    company: 'ИП Смирнова',
    type: 'VIP',
    city: 'Астана',
    address: 'пр. Кабанбай батыра, д. 56',
    firstPurchase: '2023-06-12',
    lastPurchase: '2026-04-19',
    totalOrders: 256,
    totalAmount: 15400000,
    debt: 150000
  },
];

const typeColors = {
  'Розничный': 'bg-blue-50 text-blue-600',
  'Оптовый': 'bg-green-50 text-green-600',
  'VIP': 'bg-purple-50 text-purple-600'
};

export function Clients() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('Все');

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         client.phone.includes(searchQuery) ||
                         client.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'Все' || client.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Клиентская база</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Управление клиентами и контактами</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Добавить клиента</span>
          <span className="sm:hidden">Добавить</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Всего клиентов</p>
              <p className="text-2xl font-semibold text-gray-900">{clients.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">VIP клиенты</p>
              <p className="text-2xl font-semibold text-gray-900">
                {clients.filter(c => c.type === 'VIP').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Оптовики</p>
              <p className="text-2xl font-semibold text-gray-900">
                {clients.filter(c => c.type === 'Оптовый').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-50 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">С долгом</p>
              <p className="text-2xl font-semibold text-gray-900">
                {clients.filter(c => c.debt > 0).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по имени, телефону или городу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Все">Все типы</option>
              <option value="Розничный">Розничный</option>
              <option value="Оптовый">Оптовый</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredClients.map((client) => (
            <div key={client.id} className="p-6 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${typeColors[client.type as keyof typeof typeColors]}`}>
                      {client.type}
                    </span>
                    {client.debt > 0 && (
                      <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-red-50 text-red-600">
                        Долг: {client.debt.toLocaleString()} ₸
                      </span>
                    )}
                  </div>
                  {client.company && (
                    <p className="text-sm text-gray-500 mb-1">{client.company}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span>{client.phone}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{client.city}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-gray-900">{client.totalAmount.toLocaleString()} ₸</p>
                  <p className="text-sm text-gray-500">{client.totalOrders} заказов</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Первая покупка</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(client.firstPurchase).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Последняя покупка</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(client.lastPurchase).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Адрес</p>
                  <p className="text-sm font-medium text-gray-900">{client.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
