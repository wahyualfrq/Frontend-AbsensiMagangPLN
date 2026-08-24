import React, { useRef } from 'react';

export default function GuestCardInput({ value = '', onChange }) {
  const inputRefs = [useRef(null), useRef(null), useRef(null)];

  // Convert full value string (e.g. "123") to array of 3 chars ['1', '2', '3']
  const digits = [
    value[0] || '',
    value[1] || '',
    value[2] || '',
  ];

  const handleDigitChange = (index, char) => {
    // Only accept numeric character
    if (char && !/^[0-9]$/.test(char)) return;

    const newDigits = [...digits];
    newDigits[index] = char;
    const newCombinedValue = newDigits.join('');

    onChange(newCombinedValue);

    // Auto-focus next input box if digit typed
    if (char && index < 2) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        // Move to previous box on backspace if current is empty
        inputRefs[index - 1].current?.focus();
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-2xs border border-slate-200/80 text-center space-y-3 select-none">
      <label htmlFor="guest_card_digit_0" className="block text-xs sm:text-sm font-extrabold text-slate-800 tracking-tight">
        Nomor Kartu Tamu
      </label>

      {/* 3 Segmented Input Boxes [ 1 ] [ 2 ] [ 3 ] */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            id={`guest_card_digit_${idx}`}
            ref={inputRefs[idx]}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleDigitChange(idx, e.target.value.slice(-1))}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            placeholder="-"
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl text-center text-lg sm:text-xl font-black transition-all duration-200 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#106386] ${
              digit
                ? 'bg-white border-2 border-[#106386] text-slate-900'
                : 'bg-slate-50 border border-slate-200 text-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
