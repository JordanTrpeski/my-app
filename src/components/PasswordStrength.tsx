import React from 'react';

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const rules = [
    { regex: /.{8,}/, label: '8+ characters' },
    { regex: /[A-Z]/, label: 'Uppercase' },
    { regex: /[a-z]/, label: 'Lowercase' },
    { regex: /[0-9]/, label: 'Number' },
    { regex: /[^A-Za-z0-9]/, label: 'Special character' },
  ];

  const passed = rules.filter((r) => r.regex.test(password)).length;
  const score = passed / rules.length;

  const getBarColor = () => {
    if (score <= 0.4) return 'bg-red-500';
    if (score <= 0.8) return 'bg-yellow-400';
    return 'bg-green-500';
  };

  return (
    <div className="w-full mt-4">
      <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-2">
        <div
          className={`h-3 rounded-full ${getBarColor()} transition-all duration-300`}
          style={{ width: `${score * 100}%` }}
        />
      </div>
      <div className="flex justify-between text-sm font-medium mb-1">
        <span>Password Strength</span>
        <span>{score <= 0.4 ? 'Weak' : score <= 0.8 ? 'Medium' : 'Strong'}</span>
      </div>
      <ul className="text-xs space-y-1">
        {rules.map((r, i) => (
          <li
            key={i}
            className={`flex items-center ${r.regex.test(password) ? 'text-green-600' : 'text-red-600'}`}
          >
            {r.regex.test(password) ? '✅' : '❌'} <span className="ml-2">{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
