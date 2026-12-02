import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { eventBus } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const handleActivity = (message) => {
      setActivities((prev) => [message, ...prev].slice(0, 5));
    };

    eventBus.on("activity", handleActivity);

    return () => {
      eventBus.off("activity", handleActivity);
    };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Atividade Recente</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma atividade registrada ainda.</p>
        ) : (
          <ul className="space-y-2 text-xs">
            {activities.map((act, index) => (
              <li key={index} className="rounded bg-secondary/60 p-2 text-foreground font-medium border border-border/50">
                • {act}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}