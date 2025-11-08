import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Clock, Star, Search, Filter } from 'lucide-react';
import { menuItems } from '@/data/menuData';
import { useCart } from '@/hooks/useCart';
import { useReviews } from '@/hooks/useReviews';
import { ReviewModal } from '@/components/ReviewModal';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'meals', label: 'Meals' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'specials', label: 'Specials' },
];

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openReviewId, setOpenReviewId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('none');
  const [showVegOnly, setShowVegOnly] = useState(false);

  const { addItem } = useCart();
  const { getAverageRating } = useReviews();

  // Filter + sort logic
  const filteredItems = menuItems
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = !showVegOnly || item.isVeg;
      return matchesCategory && matchesSearch && matchesVeg;
    })
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'time') return a.prepTime - b.prepTime;
      return 0;
    });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Our Menu</h1>
            <p className="text-muted-foreground">
              Choose from our delicious selection of freshly prepared items 🍛
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className={
                  selectedCategory === category.id
                    ? 'gradient-hero text-white'
                    : ''
                }
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch
                checked={showVegOnly}
                onCheckedChange={setShowVegOnly}
                id="veg-only"
              />
              <Label htmlFor="veg-only" className="text-sm">
                Veg Only
              </Label>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="price">Price (Low → High)</SelectItem>
                <SelectItem value="rating">Rating (High → Low)</SelectItem>
                <SelectItem value="time">Prep Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const avgRating = getAverageRating(item.id);

            return (
              <Card key={item.id} className="overflow-hidden hover-lift group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    {item.isVeg ? (
                      <Badge className="bg-green-500/90 text-white">Veg</Badge>
                    ) : (
                      <Badge className="bg-red-500/90 text-white">Non-Veg</Badge>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{avgRating ? avgRating.toFixed(1) : item.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Clock className="h-4 w-4" />
                    <span>{item.prepTime} mins</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">
                      ₹{item.price}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(item)}
                      className="gradient-hero text-white"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>

                  {/* Rate Button */}
                  <div className="mt-3 flex justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setOpenReviewId(item.id)}
                    >
                      ⭐ Rate
                    </Button>
                  </div>

                  {openReviewId === item.id && (
                    <ReviewModal
                      itemId={item.id}
                      itemName={item.name}
                      isOpen={true}
                      onClose={() => setOpenReviewId(null)}
                    />
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No items found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
