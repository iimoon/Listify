import type { ComponentProps } from "react";

interface AuthInputProps extends ComponentProps<"input"> {
    label: string;
    error?: string;
}

export default function AuthInput({
    label,
    error,
    ...props
}: AuthInputProps) {
    return (
        <div className="w-full">
            <label className="block">
                <span className="sr-only">{label}</span>

                <input
                    {...props}
                    placeholder={label}
                    aria-invalid={!!error}
                    className={`w-full border-b bg-transparent px-2 py-3 text-base outline-none transition-colors placeholder:text-neutral-500 ${error
                            ? "border-red-500"
                            : "border-neutral-400 focus:border-brand"
                        }`}
                />
            </label>

            {error && (
                <p className="mt-2 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}