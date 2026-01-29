"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrainCircuit, Loader2, Wand } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { generateCdnConfiguration } from "@/app/actions";
import { type IntelligentCDNConfigurationOutput } from "@/ai/flows/intelligent-cdn-configuration";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "../ui/scroll-area";

const formSchema = z.object({
  usagePatterns: z.string().min(10, "Please describe your usage patterns in more detail."),
  performanceMetrics: z.string().min(10, "Please provide some key performance metrics."),
  existingConfiguration: z.string().optional(),
});

export default function IntelligentConfiguratorCard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IntelligentCDNConfigurationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usagePatterns: "",
      performanceMetrics: "",
      existingConfiguration: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await generateCdnConfiguration(values);
      setResult(response);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: (error as Error).message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand className="h-6 w-6 text-primary" />
          <span className="font-headline">Intelligent Configuration</span>
        </CardTitle>
        <CardDescription>
          Leverage AI to get optimal CDN configurations based on your needs.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="usagePatterns"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Usage Patterns</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., High traffic video streaming, primarily in North America..." {...field} className="h-24"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="performanceMetrics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Performance Metrics</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Average latency: 80ms, 99% success rate..." {...field} className="h-24" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="existingConfiguration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Existing Configuration (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Caching policy: 1 hour TTL, Gzip enabled..." {...field} className="h-24" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Recommendation"
              )}
            </Button>
          </form>
        </Form>
        {(loading || result) && (
            <div className="mt-6 flex-grow">
                {loading && (
                    <div className="flex items-center justify-center h-full">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {result && (
                <Alert className="h-full">
                    <ScrollArea className="h-full pr-4">
                        <BrainCircuit className="h-4 w-4" />
                        <AlertTitle className="font-headline">AI Recommendation</AlertTitle>
                        <AlertDescription className="mt-2 space-y-4">
                        <div>
                            <h4 className="font-semibold text-foreground">Recommendations:</h4>
                            <p className="whitespace-pre-wrap text-sm">{result.recommendations}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground mt-4">Explanation:</h4>
                            <p className="whitespace-pre-wrap text-sm">{result.explanation}</p>
                        </div>
                        </AlertDescription>
                    </ScrollArea>
                </Alert>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
