import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { GymLocation } from '../types/fittrack.ts';

interface GoogleStudioMapProps {
  branch: GymLocation;
  heightClass?: string;
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  label: string;
  formattedAddress: string;
}

export function GoogleStudioMap({
  branch,
  heightClass = 'h-[360px]',
}: GoogleStudioMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  const queryText = 'No 20, Opp. Prozone Mall, Avinashi Road, Coimbatore 641002, India';

  const lookupBranchCoordinates = useCallback(async () => {
    if (!placesLib) return;
    const key = `${branch.id}:${queryText}`;
    if (lastFetchedKeyRef.current === key) return;
    lastFetchedKeyRef.current = key;
    const reqId = ++requestIdRef.current;
    setLookupError(null);

    try {
      const { places } = await placesLib.Place.searchByText({
        textQuery: queryText,
        fields: ['location', 'displayName', 'formattedAddress'],
        maxResultCount: 1,
      });

      if (reqId !== requestIdRef.current) return;
      const first = places?.[0];
      if (first?.location) {
        setResolved({
          lat: first.location.lat(),
          lng: first.location.lng(),
          label: branch.name,
          formattedAddress: first.formattedAddress || branch.fullAddress,
        });
      } else {
        setLookupError('Location pin preview unavailable.');
      }
    } catch (err) {
      if (reqId !== requestIdRef.current) return;
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setLookupError('Interactive map search is currently unavailable.');
    }
  }, [branch.fullAddress, branch.id, branch.name, placesLib]);

  useEffect(() => {
    void lookupBranchCoordinates();
  }, [lookupBranchCoordinates]);

  const useEmbedFallback =
    !apiKey ||
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    Boolean(lookupError);

  if (useEmbedFallback) {
    return (
      <div
        className={`relative flex flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#181818] ${heightClass}`}
      >
        <iframe
          title={`Google Maps location for ${branch.name}`}
          src={branch.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full flex-1 border-0 grayscale-[20%] contrast-[1.05]"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#333333] bg-[#202020] px-4 py-3">
          <div className="min-w-0">
            <div className="text-xs font-bold text-white">{branch.name}</div>
            <div className="truncate text-xs text-[#BDBDBD]">{branch.fullAddress}</div>
          </div>
          <a
            href={branch.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#FF8A00]"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-[#333333] ${heightClass}`}>
      {resolved ? (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
          center={{ lat: resolved.lat, lng: resolved.lng }}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={{ lat: resolved.lat, lng: resolved.lng }}
            onClick={() => setInfoOpen(true)}
            title={branch.name}
          >
            <Pin background="#FF5722" borderColor="#101010" glyphColor="#FFFFFF" />
          </AdvancedMarker>
          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-[#101010]">
                <div className="text-sm font-bold">{branch.name}</div>
                <p className="mt-1 text-xs text-neutral-700">{branch.fullAddress}</p>
                <a
                  href={branch.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-[#FF5722] underline"
                >
                  Open Directions
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#181818] px-6 text-center">
          <MapPin className="h-6 w-6 animate-pulse text-[#FF5722]" aria-hidden="true" />
          <p className="text-sm font-medium text-white">
            Loading interactive Google Map for {branch.name}...
          </p>
          <p className="max-w-md text-xs text-[#BDBDBD]">{branch.fullAddress}</p>
        </div>
      )}
    </div>
  );
}
