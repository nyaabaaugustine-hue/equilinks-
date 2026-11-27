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
        The interactive map is provided by Google and loads only when you ask for it, so nothing is sent to Google
        before then.
      </p>
      <div className="map-facade-actions">
        <button type="button" className="button button-primary" onClick={() => setLoaded(true)}>
          Load interactive map
        </button>
        <a className="button button-outline" href={directionsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
