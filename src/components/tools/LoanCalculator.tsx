import React, { useState } from 'react';
import { Calculator, DollarSign, PieChart } from 'lucide-react';

export const LoanCalculator: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState<number>(250000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [tenureYears, setTenureYears] = useState<number>(15);

  const calculateLoan = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    if (monthlyRate === 0) {
      const emi = principal / totalMonths;
      return { emi, totalPayment: principal, totalInterest: 0 };
    }

    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - principal;

    return { emi, totalPayment, totalInterest };
  };

  const { emi, totalPayment, totalInterest } = calculateLoan();
  const interestRatio = Math.round((totalInterest / totalPayment) * 100) || 0;
  const principalRatio = 100 - interestRatio;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form Controls */}
        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-500" /> Loan & EMI Parameters
          </h3>

          <div>
            <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              <span>Loan Principal ($)</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">${loanAmount.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="1000000"
              step="5000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              <span>Annual Interest Rate (%)</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="25"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              <span>Tenure (Years)</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Results Metrics */}
        <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
          <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 text-center space-y-1">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Estimated Monthly EMI</p>
            <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
              ${Math.round(emi).toLocaleString()} <span className="text-xs font-normal">/ mo</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
              <p className="text-xs text-zinc-500 font-semibold">Total Repayment</p>
              <p className="text-base font-bold text-zinc-900 dark:text-white">${Math.round(totalPayment).toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
              <p className="text-xs text-zinc-500 font-semibold">Total Interest</p>
              <p className="text-base font-bold text-rose-500">${Math.round(totalInterest).toLocaleString()}</p>
            </div>
          </div>

          {/* Visual Ratio Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-indigo-500">Principal ({principalRatio}%)</span>
              <span className="text-rose-500">Interest ({interestRatio}%)</span>
            </div>
            <div className="w-full h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex">
              <div className="h-full bg-indigo-600 transition-all" style={{ width: `${principalRatio}%` }} />
              <div className="h-full bg-rose-500 transition-all" style={{ width: `${interestRatio}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
