import React from 'react';

interface DateTimeInputProps {
  label: string;
  id: string;
  type: 'date' | 'time';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: string;
}

export default function DateTimeInput({
  label,
  id,
  type,
  value,
  onChange,
  min
}: DateTimeInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        min={min}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        required
      />
    </div>
  );
}