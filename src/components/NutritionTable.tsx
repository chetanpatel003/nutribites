import { NutritionInfo } from "@/lib/products";

export default function NutritionTable({
  nutrition,
  servingSize,
}: {
  nutrition: NutritionInfo;
  servingSize: string;
}) {
  const rows = [
    { label: "Calories", value: nutrition.calories, unit: "kcal" },
    { label: "Total Fat", value: nutrition.totalFat, unit: "g" },
    { label: "Saturated Fat", value: nutrition.saturatedFat, unit: "g" },
    { label: "Carbohydrates", value: nutrition.carbohydrates, unit: "g" },
    { label: "Dietary Fibre", value: nutrition.fibre, unit: "g" },
    { label: "Sugars", value: nutrition.sugars, unit: "g" },
    { label: "Protein", value: nutrition.protein, unit: "g" },
    { label: "Sodium", value: nutrition.sodium, unit: "mg" },
  ];

  return (
    <div className="rounded-xl border border-terracotta/10 bg-white overflow-hidden">
      <div className="bg-green-brand/5 px-5 py-3 border-b border-terracotta/10">
        <h3 className="font-display text-base font-semibold text-text-primary">
          Nutrition Facts
        </h3>
        <p className="text-xs text-text-secondary">
          Per serving ({servingSize})
        </p>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.label}
              className={i % 2 === 0 ? "bg-parchment/50" : "bg-white"}
            >
              <td className="px-5 py-2.5 text-text-secondary">{row.label}</td>
              <td className="px-5 py-2.5 text-right font-medium text-text-primary">
                {row.value}
                {row.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
