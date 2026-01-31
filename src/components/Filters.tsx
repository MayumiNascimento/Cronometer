interface FiltersProps {
  selectedArea: "todos" | "ti" | "concurso";
  onChange: (area: "todos" | "ti" | "concurso") => void;
}

export default function Filters({ selectedArea, onChange }: FiltersProps) {
  const baseStyle =
    "px-3 py-1 rounded-full text-sm border transition";

  const active =
    "bg-blue-600 text-white border-blue-600";

  const inactive =
    "bg-white text-gray-600 border-gray-300 hover:bg-gray-100";

  return (
    <div className="max-w-5xl mx-auto px-4 flex gap-2 mt-4">
      <button
        className={`${baseStyle} ${
          selectedArea === "todos" ? active : inactive
        }`}
        onClick={() => onChange("todos")}
      >
        Todos
      </button>

      <button
        className={`${baseStyle} ${
          selectedArea === "ti" ? active : inactive
        }`}
        onClick={() => onChange("ti")}
      >
        TI
      </button>

      <button
        className={`${baseStyle} ${
          selectedArea === "concurso" ? active : inactive
        }`}
        onClick={() => onChange("concurso")}
      >
        Concurso
      </button>
    </div>
  );
}
