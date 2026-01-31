"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AdUnitProps {
  slot: string;
  format?: "auto" | "rectangle" | "vertical" | "horizontal";
  className?: string;
}

export function AdUnit({ slot, format = "auto", className }: AdUnitProps) {
  // In production, this will be replaced with actual Google AdSense code
  // For development, we show a placeholder

  const formatStyles = {
    auto: "min-h-[250px]",
    rectangle: "h-[250px] w-[300px]",
    vertical: "h-[600px] w-[160px]",
    horizontal: "h-[90px] w-full",
  };

  return (
    <div
      className={cn(
        "bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg flex flex-col items-center justify-center text-center p-4",
        formatStyles[format],
        className
      )}
    >
      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
        Advertisement
      </div>
      <div className="text-[10px] text-gray-400 dark:text-gray-500">
        Google AdSense Slot: {slot}
      </div>
      <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">
        {format} format
      </div>
      {/* 
      Production code will be:
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      */}
    </div>
  );
}

export function InArticleAd({ className }: { className?: string }) {
  return <AdUnit slot="in-article-01" format="auto" className={className} />;
}

export function DisplayAd({ className }: { className?: string }) {
  return <AdUnit slot="display-01" format="rectangle" className={className} />;
}

export function SidebarAd({ className }: { className?: string }) {
  return <AdUnit slot="sidebar-01" format="vertical" className={className} />;
}
