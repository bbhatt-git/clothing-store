import { getDoc, doc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/server';
import type { Metadata } from 'next';
import type { Product } from '@/lib/definitions';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from './product-detail-client';

type Props = {
  params: { id: string };
};

async function getProduct(id: string): Promise<Product | null> {
  const { firestore } = initializeFirebase();
  if (!firestore) return null;
  const productRef = doc(firestore, 'products', id);
  const productSnap = await getDoc(productRef);
  if (productSnap.exists()) {
    return { id: productSnap.id, ...productSnap.data() } as Product;
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }
  
  const imageUrl = product.imageUrls?.[0];

  return {
    title: `${product.name} - Clothing Store`,
    description: product.description,
    openGraph: {
      title: `${product.name} - Clothing Store`,
      description: product.description,
      images: imageUrl ? [
        {
          url: imageUrl,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ] : [],
    },
  };
}


export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
