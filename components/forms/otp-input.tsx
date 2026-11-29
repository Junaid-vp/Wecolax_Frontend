"use client";

import React, { useRef, KeyboardEvent, ClipboardEvent } from 'react';
import { Input } from '@/components/ui/input';

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function OtpInput({ value, onChange, disabled }: OtpInputProps) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value;
    
    // Handle SMS autofill / paste where exactly 6 chars are inputted at once
    if (val.length === 6) {
      const pastedData = val.replace(/\D/g, "");
      if (pastedData.length === 6) {
        onChange(pastedData);
        inputsRef.current[5]?.focus();
      }
      return;
    }

    // Standard single char input or replacing an existing char
    let char = val;
    if (val.length > 1) {
      const oldChar = value[index] && value[index] !== ' ' ? value[index] : '';
      char = val.replace(oldChar, ""); // extract just the new character they typed
      if (char.length > 1) char = char[char.length - 1]; // fallback if they somehow typed multiple
    }
    
    char = char.replace(/\D/g, "");
    if (char) {
      const newValue = value.padEnd(6, ' ').split('');
      newValue[index] = char;
      onChange(newValue.join(''));
      
      // Auto-advance
      if (index < 5) {
        inputsRef.current[index + 1]?.focus();
      }
    } else {
      // User deleted a char by typing something invalid or emptying
      const newValue = value.padEnd(6, ' ').split('');
      newValue[index] = ' ';
      onChange(newValue.join(''));
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const paddedValue = value.padEnd(6, ' ');
      if (paddedValue[index] !== ' ') {
        // If current input HAS a character, manually delete it (bypasses iOS caret issues)
        e.preventDefault();
        const newValue = paddedValue.split('');
        newValue[index] = ' ';
        onChange(newValue.join(''));
      } else if (index > 0) {
        // If current input is empty, move to prev input and delete it
        e.preventDefault();
        const newValue = paddedValue.split('');
        newValue[index - 1] = ' ';
        onChange(newValue.join(''));
        inputsRef.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft') {
      if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowRight') {
      if (index < 5) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).replace(/\D/g, "");
    if (pastedData) {
      onChange(pastedData);
      const focusIndex = Math.min(pastedData.length - 1, 5);
      inputsRef.current[focusIndex]?.focus();
    }
  };

  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <Input
          key={i}
          ref={(el) => {
             inputsRef.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          disabled={disabled}
          value={value[i] && value[i] !== ' ' ? value[i] : ''}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()} // Auto-selects on focus for easy overwrite
          className="w-12 h-14 text-center text-2xl font-semibold border-input shadow-sm focus-visible:ring-primary focus-visible:ring-2 focus-visible:ring-offset-0"
          maxLength={6} // Allow pasting up to 6 chars in one box
        />
      ))}
    </div>
  );
}
