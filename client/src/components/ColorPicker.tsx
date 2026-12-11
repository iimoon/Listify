import { Check } from "lucide-react";
import { TASK_COLORS } from "../constants/task";

interface ColorPickerProps {
    value: string;
    onChange: (color: string) => void;
}

export default function ColorPicker({ value, onChange }: ColorPickerProps) {
    return (
        <div
            role="group"
            aria-label="Task card color"
            className="flex flex-wrap items-center gap-3 md:gap-5"
        >
            {TASK_COLORS.map((color) => {
                const selected = value === color;

                return (
                    <button
                        key={color}
                        type="button"
                        aria-label={`Select color ${color}`}
                        aria-pressed={selected}
                        onClick={() => onChange(color)}
                        style={{ backgroundColor: color }}
                        className={`flex size-8 items-center justify-center rounded-full border transition-transform hover:scale-110 md:size-10 ${selected
                                ? "border-neutral-500 ring-2 ring-neutral-400 ring-offset-2"
                                : "border-black/10"
                            }`}
                    >
                        {selected && <Check size={17} className="text-neutral-700" />}
                    </button>
                );
            })}
        </div>
    );
}