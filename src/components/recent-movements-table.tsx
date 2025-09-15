import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { recentMovements, StockMovement } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"
import { format } from 'date-fns'
import { cn } from "@/lib/utils"

export function RecentMovementsTable() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="hidden sm:table-cell">Image</TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden md:table-cell">Quantity</TableHead>
          <TableHead className="text-right">Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recentMovements.map((movement: StockMovement) => {
          const placeholder = imageMap.get(movement.image);
          return (
            <TableRow key={movement.id}>
              <TableCell className="hidden sm:table-cell">
                 {placeholder ? (
                   <Image
                     src={placeholder.imageUrl}
                     alt={placeholder.description}
                     width={40}
                     height={40}
                     className="rounded-md object-cover"
                     data-ai-hint={placeholder.imageHint}
                   />
                 ) : <div className="h-10 w-10 rounded-md bg-muted" />}
              </TableCell>
              <TableCell>
                <div className="font-medium">{movement.productName}</div>
                <div className="text-sm text-muted-foreground">{movement.productType}</div>
              </TableCell>
              <TableCell>
                <Badge 
                  variant="outline"
                  className={cn(
                    "border-transparent",
                    movement.type === 'Incoming' 
                      ? 'bg-success/20 text-success' 
                      : 'bg-destructive/20 text-destructive'
                  )}
                >
                  {movement.type}
                </Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <span className={cn(
                    "font-medium",
                    movement.type === 'Incoming' ? 'text-success' : 'text-destructive'
                )}>
                    {movement.type === 'Incoming' ? '+' : '-'}
                    {movement.quantity}
                </span>
              </TableCell>
              <TableCell className="text-right">{format(movement.date, 'PP')}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
