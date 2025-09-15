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
    { date: "2024-05-01", GPU: 200, RAM: 400, CPU: 150 },
    { date: "2024-05-05", GPU: 220, RAM: 450, CPU: 180 },
    { date: "2024-05-10", GPU: 210, RAM: 430, CPU: 200 },
    { date: "2024-05-15", GPU: 250, RAM: 480, CPU: 220 },
    { date: "2024-05-20", GPU: 240, RAM: 470, CPU: 210 },
    { date: "2024-05-25", GPU: 280, RAM: 500, CPU: 250 },
    { date: "2024-06-01", GPU: 400, RAM: 600, CPU: 300 },
    { date: "2024-06-05", GPU: 380, RAM: 550, CPU: 320 },
    { date: "2024-06-10", GPU: 420, RAM: 580, CPU: 280 },
    { date: "2024-06-15", GPU: 450, RAM: 620, CPU: 350 },
    { date: "2024-06-20", GPU: 430, RAM: 610, CPU: 340 },
    { date: "2024-06-25", GPU: 480, RAM: 650, CPU: 380 },
    { date: "2024-07-01", GPU: 500, RAM: 700, CPU: 400 },
    { date: "2024-07-05", GPU: 480, RAM: 680, CPU: 420 },
    { date: "2024-07-10", GPU: 520, RAM: 710, CPU: 390 },
    { date: "2024-07-15", GPU: 550, RAM: 750, CPU: 450 },
    { date: "2024-07-20", GPU: 530, RAM: 740, CPU: 440 },
    { date: "2024-07-25", GPU: 580, RAM: 780, CPU: 480 },
]
