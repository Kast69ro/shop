'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/contexts/store-context';
import { toast } from 'sonner';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore();

  const handleRemove = (id: string, name: string) => {
    removeFromWishlist(id);
    toast.info(`${name} removed from wishlist`);
  };

  const handleMoveToCart = (product: typeof wishlist[0]) => {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success(`${product.name} moved to cart`);
  };

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="mx-auto max-w-md">
          <CardContent className="flex flex-col items-center gap-6 p-12 text-center">
            <div className="rounded-full bg-muted p-6">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Your wishlist is empty</h2>
              <p className="text-muted-foreground">
                Save your favorite items here for later
              </p>
            </div>
            <Button size="lg" asChild>
              <Link href="/catalog">Start Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">My Wishlist</h1>
        <p className="text-muted-foreground">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {wishlist.map((product) => (
          <Card key={product.id} className="group overflow-hidden transition-all hover:shadow-lg">
            <Link href={`/product/${product.id}`}>
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                {product.originalPrice && (
                  <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                    Save ${product.originalPrice - product.price}
                  </Badge>
                )}
              </div>
            </Link>
            <CardContent className="p-4">
              <Link href={`/product/${product.id}`}>
                <p className="mb-1 text-xs text-muted-foreground">{product.brand}</p>
                <h3 className="mb-2 line-clamp-2 font-semibold text-foreground hover:underline">
                  {product.name}
                </h3>
                <div className="mb-4 flex items-baseline gap-2">
                  <span className="text-xl font-bold text-foreground">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </Link>
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => handleMoveToCart(product)}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => handleRemove(product.id, product.name)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
