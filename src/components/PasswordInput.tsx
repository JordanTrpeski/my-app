import React, { useState } from 'react';

interface PasswordInputProps {
  password: string;
  setPassword: (value: string) => void;
}

export default function PasswordInput({ password, setPassword }: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <label className="block mb-2 text-gray-700 font-semibold">Password</label>
      <input
        type={show ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium hover:text-gray-700"
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}
