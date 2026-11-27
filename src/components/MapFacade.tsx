"use client";

import { useState } from "react";
import { directionsUrl, fullAddress, mapEmbedUrl } from "@/content/site";

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={`Google Maps: Equilinks at ${fullAddress}`}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="map-facade">
      <p>
        Directions open in Google Maps. The embedded map below is optional: it loads from Google only if you ask for
        it here, so nothing is sent to Google before then.
      </p>
      <div className="map-facade-actions">
        <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
        <button type="button" className="button button-outline" onClick={() => setLoaded(true)}>
          Load embed on this page
        </button>
      </div>
    </div>
  );
}
