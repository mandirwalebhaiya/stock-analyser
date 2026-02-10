interface StepProps {
  number: number;
  title: string;
  description: string;
}

export default function StepCard({ number, title, description }: StepProps) {
  return (
    <div className="relative">
      {/* Number Badge */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-700 to-accent-500 flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-lg">{number}</span>
        </div>
      </div>
      
      {/* Content */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
