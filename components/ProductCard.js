"use client";

import { useState } from "react";
import { deleteProduct, updateTargetPrice, simulatePriceDrop } from "@/app/actions";
import PriceChart from "./PriceChart";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Trash2,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  BellRing,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  const [showChart, setShowChart] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [targetPrice, setTargetPrice] = useState(product.target_price || "");
  const [updatingTarget, setUpdatingTarget] = useState(false);
  const [simulating, setSimulating] = useState(false);

  // Parse store domain name from product URL
  const getStoreName = (url) => {
    try {
      const host = new URL(url).hostname;
      const cleanHost = host.replace("www.", "");
      const parts = cleanHost.split(".");
      const domain = parts[0] || "Store";
      return domain.charAt(0).toUpperCase() + domain.slice(1);
    } catch {
      return "Store";
    }
  };

  const handleDelete = () => {
    toast("Remove product from Mercato?", {
      description: `This will permanently delete surveillance history for "${product.name.slice(0, 30)}..."`,
      action: {
        label: "Confirm Delete",
        onClick: async () => {
          setDeleting(true);
          const result = await deleteProduct(product.id);
          if (result && result.error) {
            toast.error(result.error);
            setDeleting(false);
          } else {
            toast.success("Product unsubscribed successfully.");
          }
        },
      },
      cancel: {
        label: "Cancel",
      },
    });
  };

  const handleUpdateTarget = async () => {
    setUpdatingTarget(true);
    const result = await updateTargetPrice(product.id, targetPrice);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(result.message);
    }
    setUpdatingTarget(false);
  };

  const handleSimulate = async () => {
    setSimulating(true);
    const result = await simulatePriceDrop(product.id);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(result.message);
    }
    setSimulating(false);
  };

  const storeName = getStoreName(product.url);

  return (
    <Card className="bg-slate-900/40 border-slate-800 hover:border-slate-700/80 hover:shadow-2xl hover:shadow-teal-500/[0.02] transition-all duration-300 relative overflow-hidden group">
      <CardHeader className="pb-4">
        <div className="flex gap-4 items-start">
          {product.image_url && (
            <div className="w-20 h-20 shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <Badge className="bg-teal-500/10 text-teal-400 hover:bg-teal-500/15 border border-teal-500/20 text-[10px] px-2 py-0.5 font-semibold uppercase tracking-wider flex items-center gap-1 font-sans">
                <ShoppingBag className="w-2.5 h-2.5" />
                {storeName}
              </Badge>
              <Badge variant="secondary" className="bg-slate-800 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[10px] px-2 py-0.5 font-semibold gap-1 font-sans">
                <TrendingDown className="w-2.5 h-2.5 text-teal-400" />
                Tracking
              </Badge>
              {product.target_price && (
                <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2 py-0.5 font-semibold gap-1 font-sans">
                  Target: {product.currency} {product.target_price}
                </Badge>
              )}
            </div>

            <h3 className="font-bold text-slate-100 line-clamp-2 text-sm leading-snug group-hover:text-white transition-colors font-display mb-3">
              {product.name}
            </h3>

            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-teal-400 tracking-tight font-display">
                {product.currency} {product.current_price}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        {/* Custom Target Price Threshold & Simulator Section */}
        <div className="mb-5 p-3 rounded-xl bg-slate-950/50 border border-slate-850 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1 font-sans">
              <BellRing className="w-3 h-3 text-teal-400" />
              Alert Trigger Threshold ({product.currency})
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.01"
                placeholder="Alert when price drops"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs px-3 py-1.5 text-slate-200 placeholder:text-slate-650 focus:outline-none focus:border-teal-500/40 font-sans"
              />
              <Button
                size="sm"
                onClick={handleUpdateTarget}
                disabled={updatingTarget}
                className="h-8 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 rounded-lg text-xs shrink-0 cursor-pointer px-3 font-semibold transition-colors"
              >
                {updatingTarget ? "..." : "Save"}
              </Button>
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 font-sans">
              Verify Pipeline
            </label>
            <Button
              size="sm"
              onClick={handleSimulate}
              disabled={simulating}
              className="h-8 bg-teal-500/5 hover:bg-teal-500/10 text-teal-400 hover:text-teal-300 border border-teal-500/20 hover:border-teal-500/35 rounded-lg text-xs cursor-pointer px-3.5 font-semibold transition-all shrink-0"
            >
              {simulating ? "Sending..." : "Test Email"}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowChart(!showChart)}
            className="gap-1.5 bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer h-9 transition-colors text-xs font-semibold"
          >
            {showChart ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Hide Analysis
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Show Analysis
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            asChild 
            className="gap-1.5 bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer h-9 transition-colors text-xs font-semibold"
          >
            <Link href={product.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-3.5 h-3.5" />
              Store Page
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={deleting}
            className="text-red-400 hover:text-red-300 hover:bg-red-950/20 cursor-pointer h-9 transition-all text-xs font-semibold gap-1.5 ml-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Unsubscribe
          </Button>
        </div>
      </CardContent>

      {showChart && (
        <CardFooter className="pt-2 pb-6 border-t border-slate-850/65 mt-2 bg-slate-950/40">
          <PriceChart productId={product.id} />
        </CardFooter>
      )}
    </Card>
  );
}
