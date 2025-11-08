import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { useReviews } from "@/hooks/useReviews";

interface ReviewModalProps {
  itemId: string;
  itemName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewModal = ({ itemId, itemName, isOpen, onClose }: ReviewModalProps) => {
  const { addReview } = useReviews();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }
    addReview(itemId, rating, comment);
    toast.success("Thanks for your feedback! ⭐");
    onClose();
    setRating(0);
    setComment("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Rate {itemName}
          </DialogTitle>
        </DialogHeader>

        <div className="flex justify-center gap-2 py-4">
          {[1, 2, 3, 4, 5].map((value) => (
            <Star
              key={value}
              className={`h-8 w-8 cursor-pointer transition-all ${
                value <= (hover || rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground"
              }`}
              onClick={() => setRating(value)}
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover(0)}
            />
          ))}
        </div>

        <Textarea
          placeholder="Write your feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="min-h-[100px]"
        />

        <Button
          onClick={handleSubmit}
          className="w-full mt-4 gradient-hero text-white hover:shadow-glow"
        >
          Submit Review
        </Button>
      </DialogContent>
    </Dialog>
  );
};
