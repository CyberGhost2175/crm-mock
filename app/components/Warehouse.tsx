import { useState } from 'react';
import { Search, Plus, Filter, Package2 } from 'lucide-react';

const products = [
  {
    id: 1,
    category: 'Роза',
    variety: 'Plateau Red',
    varietyCN: '高原红',
    length: '75-80',
    class: 'S6',
    color: 'Красный',
    bundle: 20,
    stock: 450,
    bundles: 22.5,
    costPrice: 85,
    wholesalePrice: 120,
    retailPrice: 150,
    status: 'В наличии'
  },
  {
    id: 2,
    category: 'Роза',
    variety: 'Plateau Red',
    varietyCN: '高原红',
    length: '70-75',
    class: 'R1',
    color: 'Красный',
    bundle: 20,
    stock: 45,
    bundles: 2.25,
    costPrice: 75,
    wholesalePrice: 110,
    retailPrice: 140,
    status: 'Мало'
  },
  {
    id: 3,
    category: 'Кустовая роза',
    variety: 'Айша',
    varietyCN: 'Elsa',
    length: '80-85',
    class: 'A1',
    color: 'Белый',
    bundle: 10,
    stock: 180,
    bundles: 18,
    costPrice: 95,
    wholesalePrice: 135,
    retailPrice: 170,
    status: 'В наличии'
  },
  {
    id: 4,
    category: 'Тюльпан',
    variety: 'White Proud',
    varietyCN: 'White Proud',
    length: '60-65',
    class: 'R1',
    color: 'Белый',
    bundle: 20,
    stock: 28,
    bundles: 1.4,
    costPrice: 55,
    wholesalePrice: 85,
    retailPrice: 110,
    status: 'Мало'
  },
  {
    id: 5,
    category: 'Эустома',
    variety: 'Мандала',
    varietyCN: 'Mandala',
    length: '70-75',
    class: 'S6',
    color: 'Сиреневый',
    bundle: 10,
    stock: 15,
    bundles: 1.5,
    costPrice: 105,
    wholesalePrice: 145,
    retailPrice: 180,
    status: 'Мало'
  },
  {
    id: 6,
    category: 'Лилия',
    variety: 'Королевская',
    varietyCN: 'Royal',
    length: '80-90',
    class: 'A1',
    color: 'Розовый',
    bundle: 10,
    stock: 240,
    bundles: 24,
    costPrice: 125,
    wholesalePrice: 170,
    retailPrice: 210,
    status: 'В наличии'
  },
];

const categories = ['Все', 'Роза', 'Кустовая роза', 'Тюльпан', 'Эустома', 'Лилия'];
const statusFilters = ['Все', 'В наличии', 'Мало', 'Нет в наличии'];

export function Warehouse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedStatus, setSelectedStatus] = useState('Все');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.variety.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.varietyCN.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
    const matchesStatus = selectedStatus === 'Все' || product.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Склад</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Управление товарными позициями</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Добавить товар</span>
          <span className="sm:hidden">Добавить</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Всего позиций</p>
              <p className="text-2xl font-semibold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Package2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Всего штук</p>
              <p className="text-2xl font-semibold text-gray-900">
                {products.reduce((sum, p) => sum + p.stock, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-50 rounded-lg">
              <Package2 className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Мало остаток</p>
              <p className="text-2xl font-semibold text-gray-900">
                {products.filter(p => p.status === 'Мало').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-50 rounded-lg">
              <Package2 className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Нет в наличии</p>
              <p className="text-2xl font-semibold text-gray-900">
                {products.filter(p => p.status === 'Нет в наличии').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg md:rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 md:p-6 border-b border-gray-100">
          <div className="flex flex-col gap-3 md:gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по сорту..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="flex-1 px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statusFilters.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Категория</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Сорт</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Длина</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Класс</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Цвет</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Остаток (шт)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Банчей</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Цена опт</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Цена розница</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 text-sm text-gray-900">{product.category}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{product.variety}</p>
                      <p className="text-xs text-gray-500">{product.varietyCN}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.length} см</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.class}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.color}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.stock}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.bundles}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.wholesalePrice} ₸</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.retailPrice} ₸</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                      product.status === 'В наличии' ? 'bg-green-50 text-green-600' :
                      product.status === 'Мало' ? 'bg-yellow-50 text-yellow-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {product.status}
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
