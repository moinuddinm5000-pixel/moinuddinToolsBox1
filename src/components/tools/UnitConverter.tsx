import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { ArrowRightLeft, RefreshCw } from 'lucide-react';

type UnitCategory = 'length' | 'weight' | 'temp' | 'data' | 'speed';

const UNIT_CONVERSIONS: Record<UnitCategory, { name: string; units: Record<string, number | ((val: number, to: string) => number)> }> = {
  length: {
    name: 'Length',
    units: {
      meters: 1,
      kilometers: 1000,
      centimeters: 0.01,
      millimeters: 0.001,
      miles: 1609.344,
      feet: 0.3048,
      inches: 0.0254,
    },
  },
  weight: {
    name: 'Weight / Mass',
    units: {
      kilograms: 1,
      grams: 0.001,
      milligrams: 0.000001,
      pounds: 0.453592,
      ounces: 0.0283495,
      tons: 1000,
    },
  },
  data: {
    name: 'Digital Data Storage',
    units: {
      Bytes: 1,
      Kilobytes: 1024,
      Megabytes: 1024 * 1024,
      Gigabytes: 1024 * 1024 * 1024,
      Terabytes: 1024 * 1024 * 1024 * 1024,
    },
  },
  speed: {
    name: 'Speed',
    units: {
      'm/s': 1,
      'km/h': 0.277778,
      mph: 0.44704,
      knots: 0.514444,
    },
  },
  temp: {
    name: 'Temperature',
    units: {}, // handled specially
  },
};

export const UnitConverter: React.FC = () => {
  const { showToast } = useToast();
  const [category, setCategory] = useState<UnitCategory>('length');
  const [val, setVal] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('meters');
  const [toUnit, setToUnit] = useState<string>('feet');

  const unitList =
    category === 'temp'
      ? ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)']
      : Object.keys(UNIT_CONVERSIONS[category].units);

  const calculateConversion = () => {
    if (category === 'temp') {
      if (fromUnit === toUnit) return val;
      let c = val;
      if (fromUnit === 'Fahrenheit (°F)') c = ((val - 32) * 5) / 9;
      if (fromUnit === 'Kelvin (K)') c = val - 273.15;

      if (toUnit === 'Celsius (°C)') return c;
      if (toUnit === 'Fahrenheit (°F)') return (c * 9) / 5 + 32;
      if (toUnit === 'Kelvin (K)') return c + 273.15;
      return val;
    }

    const rates = UNIT_CONVERSIONS[category].units as Record<string, number>;
    const fromRate = rates[fromUnit] || 1;
    const toRate = rates[toUnit] || 1;

    const baseVal = val * fromRate;
    return baseVal / toRate;
  };

  const convertedResult = calculateConversion();

  const handleCategoryChange = (cat: UnitCategory) => {
    setCategory(cat);
    if (cat === 'temp') {
      setFromUnit('Celsius (°C)');
      setToUnit('Fahrenheit (°F)');
    } else {
      const keys = Object.keys(UNIT_CONVERSIONS[cat].units);
      setFromUnit(keys[0]);
      setToUnit(keys[1] || keys[0]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        {(Object.keys(UNIT_CONVERSIONS) as UnitCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              category === cat
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            {UNIT_CONVERSIONS[cat].name}
          </button>
        ))}
      </div>

      {/* Converter Workspace */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* From */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider">
              From Unit
            </label>
            <input
              type="number"
              value={val}
              onChange={(e) => setVal(Number(e.target.value))}
              className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xl font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold focus:outline-none"
            >
              {unitList.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          {/* To */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-indigo-500 uppercase tracking-wider">
                To Converted Unit
              </label>
              <button
                onClick={() => {
                  const temp = fromUnit;
                  setFromUnit(toUnit);
                  setToUnit(temp);
                }}
                className="text-xs text-indigo-500 hover:underline flex items-center gap-1 font-semibold"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" /> Swap Units
              </button>
            </div>
            <div className="w-full p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 text-xl font-bold text-indigo-600 dark:text-indigo-400 overflow-x-auto">
              {Number.isInteger(convertedResult) ? convertedResult : convertedResult.toFixed(4)}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold focus:outline-none"
            >
              {unitList.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Formula Display */}
        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 text-center text-xs text-zinc-500 font-mono">
          Conversion Result: <strong>{val} {fromUnit}</strong> = <strong className="text-indigo-500">{convertedResult.toFixed(4)} {toUnit}</strong>
        </div>
      </div>
    </div>
  );
};
