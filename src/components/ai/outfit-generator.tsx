'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { generateOutfitAction } from '@/app/actions';
import type { OutfitGenerationOutput } from '@/ai/flows/ai-outfit-generation';

const formSchema = z.object({
  style: z.string().min(1, 'Please select a style.'),
  color: z.string().min(1, 'Please select a color scheme.'),
  occasion: z.string().min(1, 'Please select an occasion.'),
  availableItems: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function OutfitGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OutfitGenerationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      style: '',
      color: '',
      occasion: '',
      availableItems: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    const response = await generateOutfitAction({
      ...values,
      availableItems: values.availableItems ? values.availableItems.split('\n') : [],
    });
    if ('error' in response) {
      setError(response.error as string);
    } else {
      setResult(response);
    }
    setIsLoading(false);
  }

  return (
    <section id="outfit-generator" className="py-16 sm:py-24">
      <div className="container max-w-screen-lg">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            AI Personal Stylist
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe your style preferences and let our AI, Absheree, create the
            perfect modest outfit for any occasion.
          </p>
        </div>
        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wand2 className="mr-2" />
                    Create Your Outfit
                  </CardTitle>
                  <CardDescription>
                    Fill in the details below to get a personalized
                    recommendation.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="style"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Style</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="e.g., Casual" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Casual">Casual</SelectItem>
                              <SelectItem value="Formal">Formal</SelectItem>
                              <SelectItem value="Business">Business</SelectItem>
                              <SelectItem value="Chic">Chic</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="color"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Color Scheme</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="e.g., Neutral" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Neutral">Neutral</SelectItem>
                              <SelectItem value="Vibrant">Vibrant</SelectItem>
                              <SelectItem value="Monochromatic">
                                Monochromatic
                              </SelectItem>
                              <SelectItem value="Pastel">Pastel</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="occasion"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Occasion</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="e.g., Party" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Work">Work</SelectItem>
                            <SelectItem value="Party">Party</SelectItem>
                            <SelectItem value="Date Night">Date Night</SelectItem>
                            <SelectItem value="Weekend Outing">
                              Weekend Outing
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="availableItems"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Items (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="List items you own, one per line.&#10;e.g., Black blazer&#10;White silk blouse"
                            {...field}
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Generate Outfit
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          <Card className="min-h-[300px] flex flex-col items-center justify-center bg-secondary/50 dark:bg-card">
            {isLoading && (
              <div className="flex flex-col items-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className="mt-4">Generating your perfect look...</p>
              </div>
            )}
            {error && <p className="text-destructive text-center p-4">{error}</p>}
            {result && (
              <div className="p-6 w-full">
                <CardTitle className="flex items-center mb-4">
                  <Sparkles className="mr-2 text-accent" />
                  Your Outfit Suggestion
                </CardTitle>
                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold">Suggestion</h4>
                    <p className="text-muted-foreground">
                      {result.outfitSuggestion}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Reasoning</h4>
                    <p className="text-muted-foreground">{result.reasoning}</p>
                  </div>
                </div>
              </div>
            )}
            {!isLoading && !result && !error && (
              <div className="text-center text-muted-foreground p-4">
                <p>Your AI-generated outfit will appear here.</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
