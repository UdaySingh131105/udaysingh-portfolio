"use client";

import React, { useEffect, useState } from "react";
import { twMerge as cn } from "tailwind-merge";
import { CometCard } from "@/components/comet-card";
import Image from "next/image";
import Link from "next/link";

type MakeCardProps = {
  item: {
    title: string;
    image: string;
    href: string;
  };
};

const MakeCard: React.FC<MakeCardProps> = ({ item }) => {
  return (
    <CometCard className="w-72 md:w-80 transition-transform duration-300 hover:scale-[1.03]">
      <Link
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full flex-col rounded-2xl bg-[#0f0f0f] border border-white/10 p-4 shadow-xl hover:shadow-2xl hover:shadow-white/5 transition"
        aria-label={`View ${item.title}`}
      >
        {/* Title */}
        <div className="text-base md:text-lg font-semibold text-white/90 min-h-[60px]">
          {item.title}
        </div>

        {/* Image */}
        <div className="relative mt-3 w-full h-48 md:h-56 flex items-center justify-center overflow-hidden rounded-xl bg-black/20">
          <Image
            src={item.image}
            alt={item.title}
            width={400}
            height={300}
            loading="lazy"
            className="object-contain w-full h-full rounded-xl"
          />
        </div>

        {/* Footer */}
        <div className="mt-4 text-end text-sm text-gray-400">View →</div>
      </Link>
    </CometCard>
  );
};


export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    title: string;
    image: string;
    href: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards",
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse",
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-10 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
            <MakeCard key={idx} item={item}/>
        ))}
      </ul>
    </div>
  );
};
