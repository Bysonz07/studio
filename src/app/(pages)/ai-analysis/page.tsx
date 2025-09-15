'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { identifyHighTurnoverProducts, IdentifyHighTurnoverProductsOutput } from '@/ai/flows/identify-high-turnover-products';
import { Loader2, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal } from "lucide-react"

const sampleIncomingData = `Product: GeForce RTX 4090, Quantity: 50, Date: 2024-07-20
Product: Samsung 980 Pro 2TB, Quantity: 200, Date: 2024-07-19
Product: GeForce RTX 4080 Super, Quantity: 75, Date: 2024-07-18
Product: Core i5-13600K, Quantity: 150, Date: 2024-07-15`;

const sampleOutgoingData = `Product: Ryzen 9 7950X, Quantity: 25, Date: 2024-07-20
Product: Corsair Vengeance 32GB, Quantity: 100, Date: 2024-07-19
Product: ASUS ROG Strix B650E-F, Quantity: 30, Date: 2024-07-18
Product: GeForce RTX 4090, Quantity: 45, Date: 2024-07-21`;


export default function AiAnalysisPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifyHighTurnoverProductsOutput | null>(null);
  const [incomingData, setIncomingData] = useState(sampleIncomingData);
  const [outgoingData, setOutgoingData] = useState(sampleOutgoingData);
  const [timePeriod, setTimePeriod] = useState<'1 week' | '1 month' | '3 months'>('1 month');


  const handleAnalysis = async () => {
    setLoading(true);
    setResult(null);
    try {
      const analysisResult = await identifyHighTurnoverProducts({
        incomingStockData: incomingData,
        outgoingStockData: outgoingData,
        timePeriod: timePeriod,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Analysis Failed',
        description: 'Something went wrong while analyzing the data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Trend Identification</h1>
          <p className="text-muted-foreground">
            Leverage AI to identify products with a high turnover rate.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Analysis Parameters</CardTitle>
            <CardDescription>
              Input your stock data and select a time period for analysis. You can use the sample data provided.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Incoming Stock Data</label>
                <Textarea 
                  value={incomingData}
                  onChange={(e) => setIncomingData(e.target.value)}
                  className="min-h-[150px] font-mono text-xs"
                  placeholder="Product: Name, Quantity: X, Date: YYYY-MM-DD"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Outgoing Stock Data</label>
                <Textarea 
                  value={outgoingData}
                  onChange={(e) => setOutgoingData(e.target.value)}
                  className="min-h-[150px] font-mono text-xs"
                  placeholder="Product: Name, Quantity: X, Date: YYYY-MM-DD"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="space-y-2 flex-1 w-full">
                <label className="text-sm font-medium">Time Period</label>
                 <Select value={timePeriod} onValueChange={(value) => setTimePeriod(value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1 week">1 Week</SelectItem>
                    <SelectItem value="1 month">1 Month</SelectItem>
                    <SelectItem value="3 months">3 Months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAnalysis} disabled={loading} className="w-full sm:w-auto self-end">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Analyze Trends
              </Button>
            </div>
          </CardContent>
        </Card>

        {loading && (
           <div className="flex items-center justify-center rounded-lg border border-dashed p-12">
             <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <h3 className="mt-4 text-lg font-semibold">AI is analyzing...</h3>
                <p className="mt-2 text-sm text-muted-foreground">Please wait while we process your stock data.</p>
             </div>
           </div>
        )}

        {result && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Analysis Results</h2>
            <Card>
              <CardHeader>
                <CardTitle>High-Turnover Products</CardTitle>
                <CardDescription>Products identified by the AI as having high turnover.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {result.highTurnoverProducts.map((product) => (
                    <Badge key={product} variant="default" className="text-base px-3 py-1">{product}</Badge>
                ))}
              </CardContent>
            </Card>

             <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>AI Analyst Summary</AlertTitle>
                <AlertDescription className="mt-2 prose dark:prose-invert max-w-none">
                  <p>{result.analysisSummary}</p>
                </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
