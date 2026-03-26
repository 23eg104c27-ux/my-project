import React from 'react';
import { User, CreditCard, Phone } from 'lucide-react';

interface UserDetailsInputProps {
  name: string;
  aadhaar: string;
  phone: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function UserDetailsInput({
  name,
  aadhaar,
  phone,
  onChange
}: UserDetailsInputProps) {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Your Name
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={onChange}
            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your name"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="aadhaar" className="block text-sm font-medium text-gray-700 mb-1">
          Aadhaar Number
        </label>
        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            id="aadhaar"
            name="aadhaar"
            value={aadhaar}
            onChange={onChange}
            pattern="[0-9]{12}"
            maxLength={12}
            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter 12-digit Aadhaar number"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="tel"
            id="phone"
            name="phone"
            value={phone}
            onChange={onChange}
            pattern="[0-9]{10}"
            maxLength={10}
            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter 10-digit phone number"
            required
          />
        </div>
      </div>
    </div>
  );
}