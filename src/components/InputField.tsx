"use client";

interface InputFieldProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: "text" | "email" | "number";
  placeholder?: string;
  suffix?: string;
  hint?: string;
  required?: boolean;
  min?: number;
  max?: number;
}

export default function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  suffix,
  hint,
  required,
  min,
  max,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-white/70">
        {label}
        {required && <span className="text-violet-400 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          className={`w-full px-4 py-3 rounded-xl text-white placeholder-white/20 outline-none transition-all duration-200
            bg-white/5 border border-white/10
            focus:border-violet-500/60 focus:bg-white/8 focus:shadow-lg focus:shadow-violet-500/10
            ${suffix ? "pr-16" : ""}
          `}
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-white/40 font-medium">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="text-xs text-white/30">{hint}</p>}
    </div>
  );
}
