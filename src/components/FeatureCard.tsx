import Card from './Card';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card variant="elevated" padding="lg" className="text-center">
      <div className="flex justify-center mb-4">
        <div className="text-5xl bg-primary-50 w-16 h-16 rounded-lg flex items-center justify-center">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
    </Card>
  );
}
