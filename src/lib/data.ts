import { PlaceHolderImages } from './placeholder-images';
import type { Product, Order } from './definitions';

const placeholderImageMap = new Map(PlaceHolderImages.map(p => [p.id, p]));

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Tee',
    description: 'A classic white t-shirt made from 100% premium cotton. Perfect for any occasion, offering both comfort and style.',
    price: 24.99,
    image: placeholderImageMap.get('classic-tee')!,
    stock: 100
  },
  {
    id: '2',
    name: 'Denim Jeans',
    description: 'Stylish and durable blue denim jeans with a modern slim fit. A wardrobe essential that pairs well with anything.',
    price: 89.99,
    image: placeholderImageMap.get('denim-jeans')!,
    stock: 75
  },
  {
    id: '3',
    name: 'Leather Jacket',
    description: 'A timeless black leather jacket crafted from genuine sheepskin. Features a classic biker design with a modern twist.',
    price: 249.99,
    image: placeholderImageMap.get('leather-jacket')!,
    stock: 30
  },
  {
    id: '4',
    name: 'Summer Dress',
    description: 'A light and airy summer dress with a vibrant floral pattern. Made from breathable fabric to keep you cool and comfortable.',
    price: 59.99,
    image: placeholderImageMap.get('summer-dress')!,
    stock: 50
  },
  {
    id: '5',
    name: 'Wool Sweater',
    description: 'A cozy and warm wool sweater, perfect for chilly days. Knitted from soft merino wool for a luxurious feel.',
    price: 120.00,
    image: placeholderImageMap.get('wool-sweater')!,
    stock: 40
  },
  {
    id: '6',
    name: 'Running Sneakers',
    description: 'High-performance running sneakers with advanced cushioning and support. Designed for maximum comfort and durability.',
    price: 150.00,
    image: placeholderImageMap.get('running-sneakers')!,
    stock: 60
  },
  {
    id: '7',
    name: 'Formal Shirt',
    description: 'A crisp white formal shirt tailored for a sharp, professional look. Made from non-iron cotton for convenience.',
    price: 75.00,
    image: placeholderImageMap.get('formal-shirt')!,
    stock: 80
  },
  {
    id: '8',
    name: 'Cargo Shorts',
    description: 'Durable and practical cargo shorts for your outdoor adventures. Features multiple pockets for all your essentials.',
    price: 45.00,
    image: placeholderImageMap.get('cargo-shorts')!,
    stock: 90
  },
];

export const orders: Order[] = [
    {
        id: 'ORD001',
        customerName: 'John Doe',
        customerEmail: 'john.doe@example.com',
        items: [
            { product: products[0], quantity: 2 },
            { product: products[1], quantity: 1 },
        ],
        total: (24.99 * 2) + 89.99,
        status: 'Shipped',
        orderDate: '2023-10-15',
        shippingAddress: '123 Main St, Anytown, USA 12345'
    },
    {
        id: 'ORD002',
        customerName: 'Jane Smith',
        customerEmail: 'jane.smith@example.com',
        items: [
            { product: products[3], quantity: 1 },
        ],
        total: 59.99,
        status: 'Processing',
        orderDate: '2023-10-20',
        shippingAddress: '456 Oak Ave, Somewhere, USA 54321'
    },
    {
        id: 'ORD003',
        customerName: 'Peter Jones',
        customerEmail: 'peter.jones@example.com',
        items: [
            { product: products[2], quantity: 1 },
            { product: products[6], quantity: 1 },
        ],
        total: 249.99 + 75.00,
        status: 'Delivered',
        orderDate: '2023-09-01',
        shippingAddress: '789 Pine Ln, Elsewhere, USA 67890'
    },
     {
        id: 'ORD004',
        customerName: 'Alice Williams',
        customerEmail: 'alice.w@example.com',
        items: [
            { product: products[4], quantity: 1 },
        ],
        total: 120.00,
        status: 'Pending',
        orderDate: '2023-10-22',
        shippingAddress: '101 Maple Dr, Anycity, USA 11223'
    },
];

export const findProductById = (id: string) => products.find(p => p.id === id);
export const findOrderById = (id: string) => orders.find(o => o.id === id);
