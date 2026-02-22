'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Smartphone, Laptop, Headphones, Gamepad2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { products } from '@/lib/products';
import { useStore } from '@/contexts/store-context';
import { toast } from 'sonner';

const categories = [
  { id: 'phones', name: 'Phones', icon: Smartphone, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { id: 'laptops', name: 'Laptops', icon: Laptop, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
  { id: 'headphones', name: 'Headphones', icon: Headphones, color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  { id: 'gaming', name: 'Gaming', icon: Gamepad2, color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
  { id: 'accessories', name: 'Accessories', icon: Package, color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400' },
];

export default function HomePage() {
  const { addToCart, addToWishlist } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center space-y-6">
              <Badge className="w-fit bg-accent text-accent-foreground">New Arrivals</Badge>
              <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Premium Tech
                <br />
                <span className="text-muted-foreground">Extraordinary Value</span>
              </h1>
              <p className="text-pretty text-lg text-muted-foreground md:text-xl">
                Discover the latest electronics and gadgets from top brands. Quality you can trust, prices you'll love.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild className="w-full sm:w-auto">
                  <Link href="/catalog">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                  <Link href="/catalog?featured=true">View Featured</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl" />
              <div className="relative h-full rounded-3xl bg-muted/50 p-8">
                <div className="grid h-full grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
                        alt="Product"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
                        alt="Product"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80"
                        alt="Product"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
                        alt="Product"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">Shop by Category</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.id} href={`/catalog?category=${category.id}`}>
                  <Card className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="flex flex-col items-center gap-4 p-6">
                      <div className={`rounded-2xl p-4 ${category.color}`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-center font-semibold text-foreground">{category.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Featured Products</h2>
            <Button variant="ghost" asChild>
              <Link href="/catalog">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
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
                    <h3 className="mb-2 line-clamp-2 font-semibold text-foreground hover:underline">{product.name}</h3>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-xl font-bold text-foreground">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </Link>
                  <Button
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-accent py-16 text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Summer Sale</h2>
          <p className="mb-6 text-lg md:text-xl">Up to 40% off on selected items</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/catalog">Shop Sale</Link>
          </Button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">Stay in the Loop</h2>
                <p className="mb-6 text-muted-foreground">
                  Subscribe to our newsletter for exclusive deals, new arrivals, and tech tips.
                </p>
                <form
                  className="flex flex-col gap-3 sm:flex-row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    toast.success('Thanks for subscribing!');
                  }}
                >
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1"
                    required
                  />
                  <Button type="submit">Subscribe</Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
