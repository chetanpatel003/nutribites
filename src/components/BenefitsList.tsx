import { FaLeaf } from "react-icons/fa";

export default function BenefitsList({ benefits }: { benefits: string[] }) {
  return (
    <ul className="space-y-2">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-center gap-2 text-text-secondary">
          <FaLeaf className="h-4 w-4 shrink-0 text-green-brand" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}
