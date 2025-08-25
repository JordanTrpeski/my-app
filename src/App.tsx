import React, { useState } from 'react';
import PasswordInput from './components/PasswordInput';
import PasswordStrength from './components/PasswordStrength';
import BruteForceEstimator from './components/BruteForceEstimator';

export default function App() {
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center  ">
          Password Strength Checker
        </h1>

        <PasswordInput password={password} setPassword={setPassword} />
        <PasswordStrength password={password} />
        <BruteForceEstimator password={password} />

        <p className="text-xs text-gray-500 text-center">
          Enter your password to check its strength and estimated brute-force resistance.
        </p>
      </div>
    </div>
  );
}
