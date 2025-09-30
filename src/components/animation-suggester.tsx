'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { suggestAnimationTransitions } from '@/ai/flows/suggest-animation-transitions';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  currentState: z.string().min(1, 'Current state is required.'),
  desiredEffect: z.string().min(1, 'Desired effect is required.'),
});

const AnimationSuggester = () => {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentState: 'Not visible',
      desiredEffect: 'Appear smoothly',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestAnimationTransitions(values);
      setSuggestion(result.transitionSuggestions);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get suggestion. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold text-lg text-primary">GSAP Animation Suggester</h3>
        <p className="text-sm text-muted-foreground">
          Use AI to get GSAP animation transition suggestions for UI elements.
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="currentState"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current State</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., hidden, off-screen" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="desiredEffect"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Desired Effect</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., slide in and fade, bounce" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Suggestion
          </Button>
        </form>
      </Form>
      {suggestion && (
        <Alert>
          <Lightbulb className="h-4 w-4 text-accent" />
          <AlertTitle className="text-primary">AI Suggestion</AlertTitle>
          <AlertDescription>
            <p className="font-mono text-sm bg-muted/50 p-3 rounded-md mt-2 text-foreground">{suggestion}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default AnimationSuggester;
