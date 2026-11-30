import { ArrowUpRight, MapPin } from "lucide-react";
import { directionsUrl, fullAddress, mapEmbedUrl } from "@/content/site";

/**
 * The practice's Google Maps listing, framed like a mounted print: the map sits
 * inside a paper mount with a caption plate, so nothing is overlaid on Google's
 * own labels or attribution. The embed loads lazily, when it nears the viewport.
 */
export function LocationMap() {
  return (
    <div className="map-frame">
      <div className="map-canvas">
        <iframe
          title={`Google Maps: Equilinks at ${fullAddress}`}
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="map-plate">
        <span className="map-plate-id">
          <span className="map-plate-mark" aria-hidden="true">
            <MapPin size={16} />
          </span>
          <span>
            <strong>Sakumono, Accra</strong>
            <small>{fullAddress}</small>
          </span>
        </span>
        <a className="map-plate-link" href={directionsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
