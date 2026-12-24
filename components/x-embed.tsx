"use client";

import React, { useEffect, useRef } from "react";

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (el?: HTMLElement | null) => void;
      };
    };
  }
}

export default function XEmbed({ url }: { url: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadWidget = () => {
      window.twttr?.widgets?.load(ref.current);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://platform.twitter.com/widgets.js"]'
    );

    if (existing) {
      if (window.twttr?.widgets) {
        loadWidget();
      } else {
        existing.addEventListener("load", loadWidget, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.onload = loadWidget;
    document.body.appendChild(script);
  }, [url]);

  return (
    <div ref={ref} className="my-8 flex justify-center not-prose">
      <blockquote className="twitter-tweet" data-dnt="true">
        <a href={url.replace("https://x.com/", "https://twitter.com/")}>
          View post on X
        </a>
      </blockquote>
    </div>
  );
}
