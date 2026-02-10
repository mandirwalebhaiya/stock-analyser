interface BadgeProps {
  icon: string;
  text: string;
}

export default function BadgeRow({ icon, text }: BadgeProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-2xl">{icon}</div>
      <p className="text-gray-700 font-medium">{text}</p>
    </div>
  );
}
