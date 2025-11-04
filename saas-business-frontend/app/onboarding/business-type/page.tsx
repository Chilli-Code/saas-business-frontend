'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const BUSINESS_TYPES = [
  {
    id: 'abarrotes',
    name: 'Tienda de Abarrotes',
    icon: '🏪',
    description: 'Minimarket, tienda de barrio, kiosko',
    color: 'bg-orange-50 hover:bg-orange-100 border-orange-200',
  },
  {
    id: 'barberia',
    name: 'Barbería / Salón',
    icon: '✂️',
    description: 'Barbería, peluquería, salón de belleza',
    color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
  },
  {
    id: 'restaurante',
    name: 'Restaurante / Cafetería',
    icon: '🍽️',
    description: 'Restaurante, cafetería, comida rápida',
    color: 'bg-red-50 hover:bg-red-100 border-red-200',
  },
  {
    id: 'farmacia',
    name: 'Farmacia / Droguería',
    icon: '💊',
    description: 'Farmacia, droguería, botiquín',
    color: 'bg-green-50 hover:bg-green-100 border-green-200',
  },
  {
    id: 'tienda_ropa',
    name: 'Tienda de Ropa',
    icon: '👕',
    description: 'Boutique, tienda de ropa, accesorios',
    color: 'bg-pink-50 hover:bg-pink-100 border-pink-200',
  },
  {
    id: 'ferreteria',
    name: 'Ferretería',
    icon: '🔨',
    description: 'Ferretería, materiales de construcción',
    color: 'bg-gray-50 hover:bg-gray-100 border-gray-200',
  },
];

export default function BusinessTypePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = (typeId: string) => {
    setSelected(typeId);
  };

  const handleContinue = async () => {
    if (!selected) return;

    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/business/setup/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          business_type: selected,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al configurar negocio');
      }

      // Guardar tipo de negocio
      localStorage.setItem('businessType', selected);

      // Redirigir a configuración del negocio
      router.push('/onboarding/business-info');
    } catch (err) {
      console.error('Error:', err);
      alert('Error al seleccionar tipo de negocio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Paso 1 de 2
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ¿Qué tipo de negocio tienes?
          </h1>
          <p className="text-lg text-gray-600">
            Selecciona el tipo de negocio para personalizar tu experiencia
          </p>
        </div>

        {/* Grid de tipos de negocio */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {BUSINESS_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => handleSelect(type.id)}
              className={`
                ${type.color}
                ${selected === type.id ? 'ring-4 ring-blue-500 border-blue-500' : 'border'}
                p-6 rounded-2xl shadow-sm transition-all duration-200 text-left
                hover:shadow-md hover:scale-105
              `}
            >
              <div className="text-5xl mb-4">{type.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{type.name}</h3>
              <p className="text-sm text-gray-600">{type.description}</p>

              {selected === type.id && (
                <div className="mt-4 flex items-center text-blue-600 font-semibold">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Seleccionado
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Botón de continuar */}
        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!selected || loading}
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? 'Guardando...' : 'Continuar →'}
          </button>
        </div>
      </div>
    </div>
  );
}                                                           