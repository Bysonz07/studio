
export type StockMovement = {
  id: string;
  productName: string;
  productType: 'GPU' | 'RAM' | 'CPU' | 'Motherboard' | 'Storage';
  type: 'Incoming' | 'Outgoing';
  quantity: number;
  date: Date;
  image: string;
};

export const recentMovements: StockMovement[] = [
  {
    id: '1',
    productName: 'GeForce RTX 4090',
    productType: 'GPU',
    type: 'Incoming',
    quantity: 50,
    date: new Date('2024-07-20T10:00:00Z'),
    image: '1'
  },
  {
    id: '2',
    productName: 'Ryzen 9 7950X',
    productType: 'CPU',
    type: 'Outgoing',
    quantity: 25,
    date: new Date('2024-07-20T09:30:00Z'),
    image: '2'
  },
  {
    id: '3',
    productName: 'Corsair Vengeance 32GB',
    productType: 'RAM',
    type: 'Outgoing',
    quantity: 100,
    date: new Date('2024-07-19T15:00:00Z'),
    image: '3'
  },
  {
    id: '4',
    productName: 'Samsung 980 Pro 2TB',
    productType: 'Storage',
    type: 'Incoming',
    quantity: 200,
    date: new Date('2024-07-19T11:00:00Z'),
    image: '4'
  },
  {
    id: '5',
    productName: 'ASUS ROG Strix B650E-F',
    productType: 'Motherboard',
    type: 'Outgoing',
    quantity: 30,
    date: new Date('2024-07-18T16:20:00Z'),
    image: '5'
  },
    {
    id: '6',
    productName: 'GeForce RTX 4080 Super',
    productType: 'GPU',
    type: 'Incoming',
    quantity: 75,
    date: new Date('2024-07-18T14:00:00Z'),
    image: '6'
  },
];

export const stockLevelData = [
  { date: '2024-05-01', incoming: 220, outgoing: 150 },
  { date: '2024-05-08', incoming: 250, outgoing: 180 },
  { date: '2024-05-15', incoming: 210, outgoing: 200 },
  { date: '2024-05-22', incoming: 280, outgoing: 220 },
  { date: '2024-05-29', incoming: 260, outgoing: 240 },
  { date: '2024-06-05', incoming: 300, outgoing: 200 },
  { date: '2024-06-12', incoming: 280, outgoing: 250 },
  { date: '2024-06-19', incoming: 320, outgoing: 210 },
  { date: '2024-06-26', incoming: 350, outgoing: 280 },
  { date: '2024-07-03', incoming: 400, outgoing: 300 },
  { date: '2024-07-10', incoming: 380, outgoing: 320 },
  { date: '2024-07-17', incoming: 420, outgoing: 350 },
  { date: '2024-07-24', incoming: 450, outgoing: 380 },
]
