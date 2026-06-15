/**
 * Mapea colores de Notion a Tailwind CSS.
 */
const notionToTailwind: Record<string, string> = {
  default: "bg-gray-100 text-gray-700",
  gray: "bg-gray-100 text-gray-700",
  brown: "bg-amber-100 text-amber-700",
  orange: "bg-orange-100 text-orange-700",
  yellow: "bg-yellow-100 text-yellow-700",
  green: "bg-green-100 text-green-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  pink: "bg-pink-100 text-pink-700",
  red: "bg-red-100 text-red-700",
};

export function tagStyles(color: string): string {
  return notionToTailwind[color] ?? "bg-gray-100 text-gray-600";
}

export function tagDotColor(color: string): string {
  const dotMap: Record<string, string> = {
    default: "bg-gray-400",
    gray: "bg-gray-400",
    brown: "bg-amber-500",
    orange: "bg-orange-500",
    yellow: "bg-yellow-500",
    green: "bg-green-500",
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    red: "bg-red-500",
  };
  return dotMap[color] ?? "bg-gray-400";
}
