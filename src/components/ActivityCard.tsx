import { Card, CardContent } from "@/components/ui/card";

interface ActivityCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const ActivityCard = ({ title, description, image, icon }: ActivityCardProps) => {
  return (
    <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-card">
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-background shadow-2xl group-hover:scale-110 transition-transform duration-500">
              {icon}
            </div>
            <h3 className="text-2xl font-bold text-background group-hover:translate-x-1 transition-transform duration-300">{title}</h3>
          </div>
        </div>
      </div>
      <CardContent className="p-6 bg-gradient-to-b from-card to-muted/30">
        <p className="text-foreground/80 leading-relaxed text-base">{description}</p>
      </CardContent>
    </Card>
  );
};

export default ActivityCard;
