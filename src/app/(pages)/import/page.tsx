'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import Papa from 'papaparse';
import { Loader2, Upload, FileText, CheckCircle } from 'lucide-react';
import { collection, writeBatch, serverTimestamp, doc } from 'firebase/firestore';
import { firestore } from '@/firebase/client';
import { StockMovement } from '@/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function ImportPage() {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [parsedData, setParsedData] = useState<StockMovement[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selectedFile = event.target.files[0];
      if (selectedFile.type !== 'text/csv') {
        toast({
          title: 'Invalid File Type',
          description: 'Please upload a CSV file.',
          variant: 'destructive',
        });
        return;
      }
      setFile(selectedFile);
      setParsedData([]);
    }
  };

  const handleParse = () => {
    if (!file) {
      toast({
        title: 'No File Selected',
        description: 'Please select a CSV file to parse.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const requiredFields = ['productName', 'productType', 'type', 'quantity', 'date', 'image'];
        const headers = results.meta.fields || [];
        const missingFields = requiredFields.filter(field => !headers.includes(field));

        if (missingFields.length > 0) {
          toast({
            title: 'Missing CSV Headers',
            description: `Your CSV is missing the following required columns: ${missingFields.join(', ')}`,
            variant: 'destructive',
          });
          setLoading(false);
          return;
        }
        
        const data = results.data.map((row: any) => ({
          ...row,
          id: doc(collection(firestore, 'dummy')).id, // Generate temporary client-side ID
          quantity: parseInt(row.quantity, 10),
          date: new Date(row.date),
        })) as StockMovement[];

        setParsedData(data);
        setLoading(false);
      },
      error: (error) => {
        toast({
          title: 'Parsing Error',
          description: error.message,
          variant: 'destructive',
        });
        setLoading(false);
      }
    });
  };

  const handleImport = async () => {
    if (parsedData.length === 0) {
      toast({
        title: 'No Data to Import',
        description: 'Please parse a CSV file first.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const batch = writeBatch(firestore);
      const stockMovementsRef = collection(firestore, 'stockMovements');

      parsedData.forEach((movement) => {
        const docRef = doc(stockMovementsRef);
        batch.set(docRef, { ...movement, createdAt: serverTimestamp(), id: docRef.id });
      });

      await batch.commit();

      toast({
        title: 'Import Successful',
        description: `${parsedData.length} records have been imported.`,
        variant: 'default',
      });
      setFile(null);
      setParsedData([]);
    } catch (error: any) {
      console.error('Error importing data:', error);
      toast({
        title: 'Import Failed',
        description: error.message || 'An unknown error occurred.',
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
          <h1 className="text-3xl font-bold tracking-tight">Import Stock Data</h1>
          <p className="text-muted-foreground">
            Bulk upload stock movements from a CSV file.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upload CSV</CardTitle>
            <CardDescription>
              Select a CSV file to import. The file must contain the headers: productName, productType, type, quantity, date, image.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="max-w-xs"
                disabled={loading}
              />
              <Button onClick={handleParse} disabled={loading || !file}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
                Parse File
              </Button>
            </div>
             {file && !loading && (
                <div className="text-sm text-muted-foreground">
                    Selected file: <strong>{file.name}</strong>
                </div>
            )}
          </CardContent>
        </Card>

        {parsedData.length > 0 && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Preview Data</CardTitle>
                    <CardDescription>
                        Review the parsed data before importing. A total of {parsedData.length} records will be imported.
                    </CardDescription>
                </div>
                <Button onClick={handleImport} disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                    Confirm and Import
                </Button>
            </CardHeader>
            <CardContent>
              <div className="max-h-[400px] overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Movement</TableHead>
                      <TableHead className="text-right">Quantity</TableHead>
                      <TableHead className="text-right">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.productName}</TableCell>
                        <TableCell>{row.productType}</TableCell>
                        <TableCell>{row.type}</TableCell>
                        <TableCell className="text-right">{row.quantity}</TableCell>
                        <TableCell className="text-right">{row.date.toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
