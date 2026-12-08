import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';
import { DineoutPayment } from '../../types';
import { sounds } from '../../utils/sound';

const PAYMENT_METHODS = ['Apple Pay', 'Visa •• 4242', 'GrabPay'];
const QUICK_AMOUNTS = [35, 50, 80, 120];

export const PayBillModal: React.FC = () => {
  const { isPayBillModalOpen, payBillRestaurant, closePayBillModal, payDineoutBill, showToast } = useApp();
  const [billInput, setBillInput] = useState<string>('60');
  const [paymentMethod, setPaymentMethod] = useState<string>('Apple Pay');
  const [receipt, setReceipt] = useState<DineoutPayment | null>(null);

  useEffect(() => {
    if (isPayBillModalOpen) {
      setBillInput('60');
      setReceipt(null);
    }
  }, [isPayBillModalOpen]);

  if (!isPayBillModalOpen || !payBillRestaurant) return null;

  const numericBill = Math.max(0, parseFloat(billInput) || 0);
  const discountAmount = Number(((numericBill * payBillRestaurant.discountPercent) / 100).toFixed(2));
  const finalPayable = Number(Math.max(0, numericBill - discountAmount).toFixed(2));

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (numericBill <= 0) {
      showToast('Enter a valid bill amount', '⚠️');
      return;
    }
    const created = payDineoutBill(payBillRestaurant, numericBill, paymentMethod);
    setReceipt(created);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-t-[36px] sm:rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-700 pb-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-[#23A056] tracking-wider">
              Foodie Dineout Pay
            </span>
            <h3 className="text-base font-black text-gray-900 dark:text-zinc-100">
              {receipt ? 'Payment Successful ✓' : 'Pay Restaurant Bill'}
            </h3>
          </div>
          <button
            onClick={closePayBillModal}
            className="w-7 h-7 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Restaurant Summary */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
          <div className="w-11 h-11 rounded-xl bg-white dark:bg-zinc-700 p-1.5 flex items-center justify-center flex-shrink-0">
            <FoodSVG name={payBillRestaurant.svg} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-extrabold text-gray-900 dark:text-zinc-100 truncate">
              {payBillRestaurant.name}
            </h4>
            <p className="text-[11px] font-bold text-[#23A056]">{payBillRestaurant.offerText}</p>
          </div>
        </div>

        {receipt ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
              <span className="text-3xl block">🎉</span>
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                You saved ${receipt.discountAmount.toFixed(2)} with Dineout!
              </p>
              <p className="text-2xl font-black text-gray-900 dark:text-white">
                ${receipt.finalPaid.toFixed(2)}
              </p>
              <p className="text-[11px] font-mono text-gray-500 dark:text-zinc-400">
                Receipt #{receipt.receiptCode} · {receipt.paymentMethod} · {receipt.paidAt}
              </p>
            </div>
            <button
              onClick={closePayBillModal}
              className="w-full py-3 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-black shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-4">
            {/* Enter Bill Amount */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
                Enter Total Bill Amount ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-black text-gray-400">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={billInput}
                  onChange={e => setBillInput(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 text-xl font-black rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-750 text-gray-900 dark:text-white outline-none focus:border-[#23A056]"
                />
              </div>
              <div className="flex items-center gap-2">
                {QUICK_AMOUNTS.map(amt => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => {
                      sounds.playTap();
                      setBillInput(String(amt));
                    }}
                    className="flex-1 py-1.5 rounded-xl text-xs font-bold bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-zinc-200 hover:bg-gray-200 dark:hover:bg-zinc-600"
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Instant Savings Breakdown */}
            <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700 space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-500 dark:text-zinc-400">
                <span>Total Bill</span>
                <span className="font-bold text-gray-800 dark:text-zinc-200">${numericBill.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                <span>Dineout Instant Discount ({payBillRestaurant.discountPercent}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 dark:border-zinc-700 pt-1.5 flex justify-between text-sm font-black text-gray-900 dark:text-white">
                <span>To Pay</span>
                <span className="text-[#23A056]">${finalPayable.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PAYMENT_METHODS.map(pm => (
                  <button
                    type="button"
                    key={pm}
                    onClick={() => {
                      sounds.playTap();
                      setPaymentMethod(pm);
                    }}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                      paymentMethod === pm
                        ? 'border-[#23A056] bg-emerald-50/70 dark:bg-emerald-950/50 text-[#23A056] dark:text-emerald-400'
                        : 'border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-750 text-gray-700 dark:text-zinc-300'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-sm font-black shadow-lg shadow-emerald-600/30 active:scale-95 transition-all"
            >
              Pay ${finalPayable.toFixed(2)} Now →
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
