
"use client"

import { useState } from 'react';
import { suggestMealPairings, MealRecommendationOutput } from '@/ai/flows/meal-recommendation';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, Wine, UtensilsCrossed } from 'lucide-react';

export default function MealPairing() {
  const { items } = useCart();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<MealRecommendationOutput | null>(null);

  const handleGetRecommendations = async () => {
    if (items.length === 0) return;
    
    setLoading(true);
    try {
      const mainCourses = items.map(i => i.name);
      const result = await suggestMealPairings({ mainCourses });
      setRecommendations(result);
    } catch (error) {
      console.error("Failed to get pairings", error);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) return null;

  return (
    <section className="py-8">
      <Card className="border-accent/20 bg-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Sommelier Pairing
          </CardTitle>
          <CardDescription>
            Let our expert AI suggest the perfect sides and drinks for your selection.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!recommendations ? (
            <Button 
              onClick={handleGetRecommendations} 
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Flavors...
                </>
              ) : (
                "Suggest Pairings"
              )}
            </Button>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold flex items-center gap-2">
                    <UtensilsCrossed className="h-4 w-4 text-primary" />
                    Complementary Sides
                  </h4>
                  <ul className="space-y-2">
                    {recommendations.suggestions.sideDishes.map((side, idx) => (
                      <li key={idx} className="text-sm bg-background/50 p-2 rounded border text-muted-foreground">
                        {side}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold flex items-center gap-2">
                    <Wine className="h-4 w-4 text-primary" />
                    Perfect Beverages
                  </h4>
                  <ul className="space-y-2">
                    {recommendations.suggestions.beverages.map((bev, idx) => (
                      <li key={idx} className="text-sm bg-background/50 p-2 rounded border text-muted-foreground">
                        {bev}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => setRecommendations(null)}
              >
                Reset Suggestions
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
