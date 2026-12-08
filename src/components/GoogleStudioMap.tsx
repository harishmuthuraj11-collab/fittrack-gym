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

  const queryText = branch.isPlaceholder
    ? 'Coimbatore, Tamil Nadu, India'
    : 'Avinashi Road, Near Prozone Mall, Peelamedu, Coimbatore, Tamil Nadu 641004, India';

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
  }, [branch.fullAddress, branch.id, branch.name, placesLib, queryText]);

  useEffect(() => {
    void lookupBranchCoordinates();
  }, [lookupBranchCoordinates]);

  const mapsFailed =
    !apiKey ||
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    Boolean(lookupError);

  if (mapsFailed) {
    return (
      <div
        className={`flex flex-col justify-between rounded-xl border border-[#303030] bg-[#171717] p-5 ${heightClass}`}
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Studio Map Location</span>
          </div>
          <h3 className="text-lg font-bold text-[#F5F5F5]">{branch.name}</h3>
          <p className="text-sm leading-relaxed text-[#BDBDBD]">{branch.fullAddress}</p>
          <p className="text-xs text-[#BDBDBD]">
            {branch.isPlaceholder
              ? 'Exact map coordinates will be pinned once this branch address is finalized.'
              : 'Open interactive turn-by-turn directions directly in Google Maps.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4">
          <a
            href={branch.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-semibold text-[#0D0D0D] hover:bg-[#FFAA00]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-[#303030] ${heightClass}`}>
      {resolved ? (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
          center={{ lat: resolved.lat, lng: resolved.lng }}
          defaultZoom={branch.isPlaceholder ? 12 : 15}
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
            <Pin background="#FF8500" borderColor="#0D0D0D" glyphColor="#0D0D0D" />
          </AdvancedMarker>
          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-[#0D0D0D]">
                <div className="text-sm font-bold">{branch.name}</div>
                <p className="mt-1 text-xs text-neutral-700">{branch.fullAddress}</p>
                <a
                  href={branch.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-[#FF8500] underline"
                >
                  Open Directions
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#171717] px-6 text-center">
          <MapPin className="h-6 w-6 animate-pulse text-[#FF8500]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#F5F5F5]">
            Loading interactive Google Map for {branch.name}...
          </p>
          <p className="max-w-md text-xs text-[#BDBDBD]">{branch.fullAddress}</p>
        </div>
      )}
    </div>
  );
}
