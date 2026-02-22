import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">About TechXpress</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted destination for the latest electronics and tech gadgets. Premium quality, exceptional service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/catalog" className="text-muted-foreground transition-colors hover:text-foreground">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=phones" className="text-muted-foreground transition-colors hover:text-foreground">
                  Smartphones
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=laptops" className="text-muted-foreground transition-colors hover:text-foreground">
                  Laptops
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=headphones" className="text-muted-foreground transition-colors hover:text-foreground">
                  Audio
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Stay Connected</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Subscribe to get special offers and updates.
            </p>
            <div className="flex gap-3">
              <a href="#" className="rounded-lg bg-muted p-2 transition-colors hover:bg-accent hover:text-accent-foreground">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-muted p-2 transition-colors hover:bg-accent hover:text-accent-foreground">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-muted p-2 transition-colors hover:bg-accent hover:text-accent-foreground">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-muted p-2 transition-colors hover:bg-accent hover:text-accent-foreground">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 TechXpress. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
