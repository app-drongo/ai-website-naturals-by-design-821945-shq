'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  Shield,
  RefreshCw,
  Plus,
  Minus,
  Check,
} from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRODUCT_SHOWCASE = {
  badge1Text: 'New Launch',
  badge2Text: 'Bestseller',
  productName: 'PureGlow Vitamin C Brightening Serum',
  rating: 4.8,
  reviewCount: 1247,
  reviewsText: 'reviews',
  currentPrice: 89.99,
  originalPrice: 119.99,
  savingsText: 'You save $30 (25%)',
  description:
    'Transform your skin with our potent Vitamin C serum featuring 20% L-Ascorbic Acid and botanical extracts. Clinically proven to brighten, firm, and protect against environmental damage while promoting natural collagen production for radiant, youthful-looking skin.',
  colorLabel: 'Size: 30ml',
  addToCartButton: 'Add to Cart',
  feature1Text: 'Free Shipping',
  feature2Text: 'Dermatologist Tested',
  feature3Text: '30-Day Returns',
  feature4Text: 'In Stock',
  featuresTab: 'Benefits',
  specsTab: 'Ingredients',
  reviewsTab: 'Reviews',
  feature1Detail: '20% Vitamin C (L-Ascorbic Acid)',
  feature2Detail: 'Hyaluronic Acid for hydration',
  feature3Detail: 'Botanical antioxidant complex',
  feature4Detail: 'Cruelty-free and vegan formula',
  specWeight: '30ml',
  specWeightLabel: 'Volume:',
  specDriver: 'Vitamin C 20%',
  specDriverLabel: 'Active Ingredient:',
  specFrequency: 'Morning & Evening',
  specFrequencyLabel: 'Usage:',
  specImpedance: 'All Skin Types',
  specImpedanceLabel: 'Suitable For:',
  reviewsSummary:
    '1,247 customers have rated this product with an average of 4.8 stars for visible brightening results.',
  mainImage:
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1920&auto=format&fit=crop',
  mainImageAlt: 'PureGlow Vitamin C Serum',
} as const;

type ProductShowcaseProps = Partial<typeof DEFAULT_PRODUCT_SHOWCASE>;

export default function Productshowcase(props: ProductShowcaseProps) {
  const config = { ...DEFAULT_PRODUCT_SHOWCASE, ...props };
  const navigate = useSmartNavigation();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl bg-muted overflow-hidden">
              <img
                src={config.mainImage}
                alt={config.mainImageAlt}
                className="w-full h-full object-cover"
                data-editable-src="mainImage"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="aspect-square rounded-lg bg-muted overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img
                    src="/api/placeholder/150/150"
                    alt={`Product ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="flex gap-2">
              <Badge variant="destructive">
                <span data-editable="badge1Text">{config.badge1Text}</span>
              </Badge>
              <Badge variant="secondary">
                <span data-editable="badge2Text">{config.badge2Text}</span>
              </Badge>
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                <span data-editable="productName">{config.productName}</span>
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`size-5 ${
                        i < Math.floor(config.rating) ? 'fill-primary text-primary' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  <span data-editable="rating">{config.rating}</span> (
                  <span data-editable="reviewCount">{config.reviewCount}</span>{' '}
                  <span data-editable="reviewsText">{config.reviewsText}</span>)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-foreground">
                  $<span data-editable="currentPrice">{config.currentPrice}</span>
                </span>
                <span className="text-xl text-muted-foreground line-through">
                  $<span data-editable="originalPrice">{config.originalPrice}</span>
                </span>
              </div>
              <p className="text-sm text-green-600 dark:text-green-400">
                <span data-editable="savingsText">{config.savingsText}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Color Options */}
            <div className="space-y-2">
              <span className="text-sm font-medium">
                <span data-editable="colorLabel">{config.colorLabel}</span>
              </span>
              <div className="flex gap-2">
                {['bg-primary', 'bg-secondary', 'bg-accent', 'bg-muted border-2'].map(
                  (color, i) => (
                    <button
                      key={i}
                      className={`size-10 rounded-full ${color} hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all ${
                        i === 0 ? 'ring-2 ring-primary ring-offset-2' : ''
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-r-none"
                  onClick={handleDecrement}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="px-4 py-2 min-w-[50px] text-center">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-l-none"
                  onClick={handleIncrement}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
              <Button size="lg" className="flex-1 gap-2">
                <ShoppingCart className="size-5" />
                <span data-editable="addToCartButton">{config.addToCartButton}</span>
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="size-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
              <div className="flex items-center gap-2">
                <Truck className="size-5 text-primary" />
                <span className="text-sm" data-editable="feature1Text">
                  {config.feature1Text}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                <span className="text-sm" data-editable="feature2Text">
                  {config.feature2Text}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="size-5 text-primary" />
                <span className="text-sm" data-editable="feature3Text">
                  {config.feature3Text}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="size-5 text-green-600" />
                <span className="text-sm" data-editable="feature4Text">
                  {config.feature4Text}
                </span>
              </div>
            </div>

            {/* Product Tabs */}
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="features">
                  <span data-editable="featuresTab">{config.featuresTab}</span>
                </TabsTrigger>
                <TabsTrigger value="specs">
                  <span data-editable="specsTab">{config.specsTab}</span>
                </TabsTrigger>
                <TabsTrigger value="reviews">
                  <span data-editable="reviewsTab">{config.reviewsTab}</span>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="features" className="mt-4 space-y-2">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-primary mt-0.5" />
                    <span className="text-muted-foreground" data-editable="feature1Detail">
                      {config.feature1Detail}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-primary mt-0.5" />
                    <span className="text-muted-foreground" data-editable="feature2Detail">
                      {config.feature2Detail}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-primary mt-0.5" />
                    <span className="text-muted-foreground" data-editable="feature3Detail">
                      {config.feature3Detail}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-primary mt-0.5" />
                    <span className="text-muted-foreground" data-editable="feature4Detail">
                      {config.feature4Detail}
                    </span>
                  </li>
                </ul>
              </TabsContent>
              <TabsContent value="specs" className="mt-4">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground" data-editable="specWeightLabel">
                      {config.specWeightLabel}
                    </dt>
                    <dd className="font-medium" data-editable="specWeight">
                      {config.specWeight}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground" data-editable="specDriverLabel">
                      {config.specDriverLabel}
                    </dt>
                    <dd className="font-medium" data-editable="specDriver">
                      {config.specDriver}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground" data-editable="specFrequencyLabel">
                      {config.specFrequencyLabel}
                    </dt>
                    <dd className="font-medium" data-editable="specFrequency">
                      {config.specFrequency}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground" data-editable="specImpedanceLabel">
                      {config.specImpedanceLabel}
                    </dt>
                    <dd className="font-medium" data-editable="specImpedance">
                      {config.specImpedance}
                    </dd>
                  </div>
                </dl>
              </TabsContent>
              <TabsContent value="reviews" className="mt-4">
                <p className="text-muted-foreground">
                  <span data-editable="reviewsSummary">{config.reviewsSummary}</span>
                </p>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
