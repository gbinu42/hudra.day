"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Hymn, CHURCH_DISPLAY_ORDER, getGenreLabel, normalizeGenreId } from "@/lib/types/hymn";
import { formatHymnReshQalaLabel } from "@/lib/types/reshQala";
import {
  getSeasonLabel,
  getHourLabel,
  LITURGICAL_SEASONS,
  LITURGICAL_HOURS,
} from "@/lib/types/liturgy";
import {
  Music,
  User,
  Languages,
  Plus,
  ChevronUp,
  Church,
  X,
  HelpCircle,
  Search,
  SlidersHorizontal,
  Image as ImageIcon,
} from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useAuth } from "@/lib/hooks/useAuth";
import { cn } from "@/lib/utils";
import { normalizeSyriacForSearch } from "@/lib/utils/syriacText";

const FILTER_CHURCHES = CHURCH_DISPLAY_ORDER.slice(0, 4);

const CHURCH_FILTER_LABELS: Record<string, string> = {
  "Syro-Malabar Church": "Syro-Malabar",
  "Chaldean Catholic Church": "Chaldean",
  "Assyrian Church of the East": "Assyrian",
  "Ancient Church of the East": "Ancient",
};

function churchFilterLabel(church: string) {
  return CHURCH_FILTER_LABELS[church] || church;
}

interface HymnsListStaticProps {
  hymns: Hymn[];
}

function getApprovedRecordings(hymn: Hymn) {
  return (hymn.recordings || []).filter(
    (recording) => (recording.status || "approved") === "approved",
  );
}

function getVisibleRecordingCount(hymn: Hymn, selectedChurches: string[]) {
  const recordings = getApprovedRecordings(hymn);
  if (selectedChurches.length === 0) {
    return recordings.length;
  }

  return recordings.filter(
    (recording) =>
      recording.church && selectedChurches.includes(recording.church),
  ).length;
}

function getHymnImageGroups(hymn: Hymn) {
  return (hymn.hymnImageGroups || []).filter(
    (group) => (group.images?.length || 0) > 0,
  );
}

function getVisibleImageCount(hymn: Hymn, selectedChurches: string[]) {
  const groups = getHymnImageGroups(hymn);
  const visible =
    selectedChurches.length === 0
      ? groups
      : groups.filter(
          (group) =>
            group.churchName && selectedChurches.includes(group.churchName),
        );
  return visible.reduce(
    (total, group) => total + (group.images?.length || 0),
    0,
  );
}

export default function HymnsListStatic({ hymns }: HymnsListStaticProps) {
  const { userProfile } = useAuth();
  const isAdmin = userProfile?.role === "admin";
  const [alphabetOrder, setAlphabetOrder] = useState<"english" | "syriac">(
    "english",
  );
  const [selectedChurches, setSelectedChurches] = useState<string[]>([]);
  const [selectedImageChurches, setSelectedImageChurches] = useState<string[]>(
    [],
  );
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedSeasons, setSelectedSeasons] = useState<string[]>([]);
  const [selectedHours, setSelectedHours] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  const availableChurches = useMemo(() => {
    const churchSet = new Set<string>();
    hymns.forEach((hymn) => {
      getApprovedRecordings(hymn).forEach((recording) => {
        if (recording.church) {
          churchSet.add(recording.church);
        }
      });
    });

    return FILTER_CHURCHES.filter((church) => churchSet.has(church));
  }, [hymns]);

  const availableImageChurches = useMemo(() => {
    const churchSet = new Set<string>();
    hymns.forEach((hymn) => {
      getHymnImageGroups(hymn).forEach((group) => {
        if (group.churchName) {
          churchSet.add(group.churchName);
        }
      });
    });

    const ordered = CHURCH_DISPLAY_ORDER.filter((church) =>
      churchSet.has(church),
    );
    const extras = [...churchSet]
      .filter(
        (church) =>
          !(CHURCH_DISPLAY_ORDER as readonly string[]).includes(church),
      )
      .sort((a, b) => a.localeCompare(b));
    return [...ordered, ...extras];
  }, [hymns]);

  // Facet options present in the current hymn set (only show usable filters)
  const availableGenres = useMemo(() => {
    const set = new Set<string>();
    hymns.forEach((h) => {
      const id = normalizeGenreId(h.category);
      if (id) set.add(id);
    });
    return set;
  }, [hymns]);

  const availableSeasons = useMemo(() => {
    const set = new Set<string>();
    hymns.forEach((h) =>
      (h.liturgicalUses || []).forEach((u) => u.seasonId && set.add(u.seasonId)),
    );
    return set;
  }, [hymns]);

  const availableHours = useMemo(() => {
    const set = new Set<string>();
    hymns.forEach((h) =>
      (h.liturgicalUses || []).forEach((u) => u.hourId && set.add(u.hourId)),
    );
    return set;
  }, [hymns]);

  const genreOptions = useMemo(
    () => [...availableGenres].sort((a, b) => getGenreLabel(a).localeCompare(getGenreLabel(b))),
    [availableGenres],
  );
  const seasonOptions = useMemo(
    () => LITURGICAL_SEASONS.filter((s) => availableSeasons.has(s.id)),
    [availableSeasons],
  );
  const hourOptions = useMemo(
    () => LITURGICAL_HOURS.filter((h) => availableHours.has(h.id)),
    [availableHours],
  );

  const hymnMatchesSearch = useCallback((hymn: Hymn, term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return true;

    const englishTerm = trimmed.toLowerCase();
    const syriacTerm = normalizeSyriacForSearch(trimmed).toLowerCase();

    const textMatches = (value?: string) => {
      if (!value) return false;
      if (value.toLowerCase().includes(englishTerm)) return true;
      return (
        !!syriacTerm &&
        normalizeSyriacForSearch(value).toLowerCase().includes(syriacTerm)
      );
    };

    if ((hymn.titles || []).some((t) => textMatches(t.title))) return true;
    if (textMatches(hymn.description)) return true;

    // Match resh qala names (both scripts, pointing-insensitive)
    if (
      (hymn.reshQale || []).some(
        (ref) => textMatches(ref.displayName) || textMatches(ref.nameAsGiven),
      )
    ) {
      return true;
    }

    // Match Qale d'Udrane catalogue number, e.g. "qala 18" or "qala 18 variant 4"
    if (hymn.qaleDUdrane) {
      const { qala, variant } = hymn.qaleDUdrane;
      const label = `qala ${qala}${
        variant != null ? ` variant ${variant}` : ""
      }`;
      if (label.includes(englishTerm)) return true;
    }

    return false;
  }, []);

  const filteredHymns = useMemo(() => {
    return hymns.filter((hymn) => {
      if (
        selectedChurches.length > 0 &&
        !getApprovedRecordings(hymn).some(
          (recording) =>
            recording.church && selectedChurches.includes(recording.church),
        )
      ) {
        return false;
      }

      if (
        selectedImageChurches.length > 0 &&
        !getHymnImageGroups(hymn).some(
          (group) =>
            group.churchName &&
            selectedImageChurches.includes(group.churchName),
        )
      ) {
        return false;
      }

      if (
        selectedGenres.length > 0 &&
        !(
          hymn.category &&
          selectedGenres.includes(normalizeGenreId(hymn.category))
        )
      ) {
        return false;
      }

      if (
        selectedSeasons.length > 0 &&
        !(hymn.liturgicalUses || []).some(
          (u) => u.seasonId && selectedSeasons.includes(u.seasonId),
        )
      ) {
        return false;
      }

      if (
        selectedHours.length > 0 &&
        !(hymn.liturgicalUses || []).some(
          (u) => u.hourId && selectedHours.includes(u.hourId),
        )
      ) {
        return false;
      }

      return hymnMatchesSearch(hymn, searchTerm);
    });
  }, [
    hymns,
    selectedChurches,
    selectedImageChurches,
    selectedGenres,
    selectedSeasons,
    selectedHours,
    searchTerm,
    hymnMatchesSearch,
  ]);

  // Handle scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Complete alphabets
  const ENGLISH_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const SYRIAC_ALPHABET = [
    "ܐ",
    "ܒ",
    "ܓ",
    "ܕ",
    "ܗ",
    "ܘ",
    "ܙ",
    "ܚ",
    "ܛ",
    "ܝ",
    "ܟ",
    "ܠ",
    "ܡ",
    "ܢ",
    "ܣ",
    "ܥ",
    "ܦ",
    "ܨ",
    "ܩ",
    "ܪ",
    "ܫ",
    "ܬ",
  ];

  // Helper function to get the title for alphabetical sorting
  const getTitleForAlphabet = useCallback(
    (hymn: Hymn): string => {
      if (alphabetOrder === "syriac") {
        // Try to get Syriac title first
        const syriacTitle = hymn.titles?.find(
          (t) => t.language?.toLowerCase() === "syriac",
        )?.title;
        if (syriacTitle) return syriacTitle;
      }
      // Fallback to English title
      const englishTitle = hymn.titles?.find(
        (t) => t.language?.toLowerCase() === "english",
      )?.title;
      return englishTitle || hymn.titles?.[0]?.title || "Untitled";
    },
    [alphabetOrder],
  );

  // Sort hymns based on selected alphabet order
  const sortedHymns = useMemo(() => {
    return [...filteredHymns].sort((a, b) => {
      const aTitle = getTitleForAlphabet(a);
      const bTitle = getTitleForAlphabet(b);
      return aTitle.localeCompare(bTitle);
    });
  }, [filteredHymns, getTitleForAlphabet]);

  // Calculate total recordings and images in the current result set
  const totalRecordings = useMemo(() => {
    return sortedHymns.reduce(
      (total, hymn) =>
        total + getVisibleRecordingCount(hymn, selectedChurches),
      0,
    );
  }, [sortedHymns, selectedChurches]);

  const totalImages = useMemo(() => {
    return sortedHymns.reduce(
      (total, hymn) =>
        total + getVisibleImageCount(hymn, selectedImageChurches),
      0,
    );
  }, [sortedHymns, selectedImageChurches]);

  const activeFilterCount =
    selectedChurches.length +
    selectedImageChurches.length +
    selectedGenres.length +
    selectedSeasons.length +
    selectedHours.length;

  const hasActiveFilters = activeFilterCount > 0 || searchTerm.trim().length > 0;

  const clearFacetFilters = () => {
    setSelectedChurches([]);
    setSelectedImageChurches([]);
    setSelectedGenres([]);
    setSelectedSeasons([]);
    setSelectedHours([]);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    clearFacetFilters();
  };

  // Helper function to get the first character for grouping
  const getFirstChar = (text: string): string => {
    if (!text || text.length === 0) return "#";
    const firstChar = text.charAt(0).toUpperCase();
    // Check if it's a letter (English or Syriac/Unicode)
    if (/[A-Z]/.test(firstChar)) return firstChar;
    if (/[\u0700-\u074F]/.test(firstChar)) return firstChar; // Syriac Unicode range
    return "#"; // For numbers and special characters
  };

  // Group hymns by alphabet
  const groupedHymns = useMemo(() => {
    const groups: { [key: string]: Hymn[] } = {};

    sortedHymns.forEach((hymn) => {
      const title = getTitleForAlphabet(hymn);
      const firstChar = getFirstChar(title);

      if (!groups[firstChar]) {
        groups[firstChar] = [];
      }
      groups[firstChar].push(hymn);
    });

    // Sort hymns within each group based on the selected alphabet order
    Object.keys(groups).forEach((letter) => {
      groups[letter].sort((a, b) => {
        const aTitle = getTitleForAlphabet(a);
        const bTitle = getTitleForAlphabet(b);
        return aTitle.localeCompare(bTitle);
      });
    });

    // Sort groups alphabetically
    const sortedGroups = Object.keys(groups).sort((a, b) => {
      // Put # at the end
      if (a === "#") return 1;
      if (b === "#") return -1;
      return a.localeCompare(b);
    });

    return sortedGroups.map((letter) => ({
      letter,
      hymns: groups[letter],
    }));
  }, [sortedHymns, getTitleForAlphabet]);

  const formatTitles = (hymn: Hymn) => {
    if (!hymn.titles || hymn.titles.length === 0) {
      return {
        english: "Untitled",
        syriacVocalized: null,
        syriacNonVocalized: null,
      };
    }

    const englishTitle =
      hymn.titles.find((t) => t.language?.toLowerCase() === "english")?.title ||
      "Untitled";

    const syriacVocalized = hymn.titles.find(
      (t) =>
        t.language?.toLowerCase() === "syriac" &&
        t.transliteration !== "non-vocalized",
    )?.title;

    const syriacNonVocalized = hymn.titles.find(
      (t) =>
        t.language?.toLowerCase() === "syriac" &&
        t.transliteration === "non-vocalized",
    )?.title;

    return { english: englishTitle, syriacVocalized, syriacNonVocalized };
  };

  const toggleClassName =
    "text-xs sm:text-sm whitespace-normal h-auto min-h-8 px-2.5 py-1";

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold">Syriac Hymns & Prayers</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {sortedHymns.length} {sortedHymns.length === 1 ? "hymn" : "hymns"}
            {" · "}
            {totalRecordings}{" "}
            {totalRecordings === 1 ? "recording" : "recordings"}
            {" · "}
            {totalImages} {totalImages === 1 ? "image" : "images"}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button asChild variant="outline" size="sm">
            <Link href="/hymns/unidentified-recordings">
              <HelpCircle className="h-4 w-4 mr-1.5" />
              Unidentified
            </Link>
          </Button>
          {isAdmin && (
            <Button asChild size="sm">
              <Link href="/hymns/new">
                <Plus className="h-4 w-4 mr-1.5" />
                New Hymn
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search titles and descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              aria-label="Search hymns by title or description"
              dir="auto"
            />
          </div>
          <Button
            type="button"
            variant={filterOpen || activeFilterCount > 0 ? "default" : "outline"}
            onClick={() => setFilterOpen((open) => !open)}
            className="shrink-0"
            aria-expanded={filterOpen}
            aria-controls="hymn-filters"
          >
            <SlidersHorizontal className="h-4 w-4 mr-1.5" />
            Filters
            {activeFilterCount > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 min-w-5 px-1.5 text-xs"
              >
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </div>

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedChurches.map((church) => (
              <Badge
                key={`rec-${church}`}
                variant="secondary"
                className="gap-1 pr-1 font-normal"
              >
                Recording: {churchFilterLabel(church)}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedChurches((prev) =>
                      prev.filter((item) => item !== church),
                    )
                  }
                  className="rounded-sm p-0.5 hover:bg-muted"
                  aria-label={`Remove ${church} recording filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {selectedImageChurches.map((church) => (
              <Badge
                key={`img-${church}`}
                variant="secondary"
                className="gap-1 pr-1 font-normal"
              >
                Image: {churchFilterLabel(church)}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageChurches((prev) =>
                      prev.filter((item) => item !== church),
                    )
                  }
                  className="rounded-sm p-0.5 hover:bg-muted"
                  aria-label={`Remove ${church} image filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {selectedGenres.map((id) => (
              <Badge
                key={`genre-${id}`}
                variant="secondary"
                className="gap-1 pr-1 font-normal"
              >
                {getGenreLabel(id)}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedGenres((prev) => prev.filter((item) => item !== id))
                  }
                  className="rounded-sm p-0.5 hover:bg-muted"
                  aria-label={`Remove ${getGenreLabel(id)} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {selectedSeasons.map((id) => (
              <Badge
                key={`season-${id}`}
                variant="secondary"
                className="gap-1 pr-1 font-normal"
              >
                {getSeasonLabel(id)}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedSeasons((prev) =>
                      prev.filter((item) => item !== id),
                    )
                  }
                  className="rounded-sm p-0.5 hover:bg-muted"
                  aria-label={`Remove ${getSeasonLabel(id)} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {selectedHours.map((id) => (
              <Badge
                key={`hour-${id}`}
                variant="secondary"
                className="gap-1 pr-1 font-normal"
              >
                {getHourLabel(id)}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedHours((prev) => prev.filter((item) => item !== id))
                  }
                  className="rounded-sm p-0.5 hover:bg-muted"
                  aria-label={`Remove ${getHourLabel(id)} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFacetFilters}
              className="h-7 px-2 text-muted-foreground"
            >
              Clear all
            </Button>
          </div>
        )}

        {filterOpen && (
          <div
            id="hymn-filters"
            className="rounded-lg border bg-muted/30 p-3 sm:p-4 space-y-4 max-h-[min(28rem,60vh)] overflow-y-auto"
          >
            {availableChurches.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Church className="h-3.5 w-3.5" />
                  Recordings by church
                </div>
                <ToggleGroup
                  type="multiple"
                  value={selectedChurches}
                  onValueChange={setSelectedChurches}
                  className="flex flex-wrap justify-start gap-1.5"
                >
                  {availableChurches.map((church) => (
                    <ToggleGroupItem
                      key={church}
                      value={church}
                      aria-label={`Show hymns with recordings from ${church}`}
                      className={toggleClassName}
                    >
                      {churchFilterLabel(church)}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            )}

            {availableImageChurches.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <ImageIcon className="h-3.5 w-3.5" />
                  Images by church
                </div>
                <ToggleGroup
                  type="multiple"
                  value={selectedImageChurches}
                  onValueChange={setSelectedImageChurches}
                  className="flex flex-wrap justify-start gap-1.5"
                >
                  {availableImageChurches.map((church) => (
                    <ToggleGroupItem
                      key={church}
                      value={church}
                      aria-label={`Show hymns with images from ${church}`}
                      className={toggleClassName}
                    >
                      {churchFilterLabel(church)}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            )}

            {genreOptions.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Genre
                </span>
                <ToggleGroup
                  type="multiple"
                  value={selectedGenres}
                  onValueChange={setSelectedGenres}
                  className="flex flex-wrap justify-start gap-1.5"
                >
                  {genreOptions.map((id) => (
                    <ToggleGroupItem
                      key={id}
                      value={id}
                      className={toggleClassName}
                    >
                      {getGenreLabel(id)}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            )}

            {(seasonOptions.length > 0 || hourOptions.length > 0) && (
              <div className="grid gap-4 sm:grid-cols-2">
                {seasonOptions.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Season
                    </span>
                    <ToggleGroup
                      type="multiple"
                      value={selectedSeasons}
                      onValueChange={setSelectedSeasons}
                      className="flex flex-wrap justify-start gap-1.5"
                    >
                      {seasonOptions.map((s) => (
                        <ToggleGroupItem
                          key={s.id}
                          value={s.id}
                          className={toggleClassName}
                        >
                          {getSeasonLabel(s.id)}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                )}
                {hourOptions.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Office hour
                    </span>
                    <ToggleGroup
                      type="multiple"
                      value={selectedHours}
                      onValueChange={setSelectedHours}
                      className="flex flex-wrap justify-start gap-1.5"
                    >
                      {hourOptions.map((h) => (
                        <ToggleGroupItem
                          key={h.id}
                          value={h.id}
                          className={toggleClassName}
                        >
                          {getHourLabel(h.id)}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {sortedHymns.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <Languages className="h-4 w-4 text-muted-foreground" />
            <ToggleGroup
              type="single"
              size="sm"
              value={alphabetOrder}
              onValueChange={(value: "english" | "syriac") => {
                if (value) setAlphabetOrder(value);
              }}
            >
              <ToggleGroupItem value="english" aria-label="English alphabet">
                A–Z
              </ToggleGroupItem>
              <ToggleGroupItem
                value="syriac"
                aria-label="Syriac alphabet"
                className="font-['East_Syriac_Adiabene']"
              >
                ܐ–ܬ
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div
            className="flex flex-wrap gap-1 justify-start"
            dir={alphabetOrder === "syriac" ? "rtl" : "ltr"}
          >
            {(alphabetOrder === "english"
              ? ENGLISH_ALPHABET
              : SYRIAC_ALPHABET
            ).map((letter) => {
              const hasHymns = groupedHymns.some(
                (group) => group.letter === letter,
              );
              return (
                <button
                  key={letter}
                  onClick={() => {
                    if (hasHymns) {
                      const element = document.getElementById(
                        `letter-${letter}`,
                      );
                      if (element) {
                        element.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }
                    }
                  }}
                  disabled={!hasHymns}
                  className={`rounded transition-all ${
                    alphabetOrder === "syriac"
                      ? "font-['East_Syriac_Adiabene'] font-normal text-lg min-w-[1.75rem] h-8 px-1.5"
                      : "font-semibold text-sm min-w-[1.6rem] h-7 px-1"
                  } ${
                    hasHymns
                      ? "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                      : "bg-transparent text-muted-foreground/30 cursor-not-allowed"
                  }`}
                  aria-label={`${
                    hasHymns ? "Scroll to" : "No hymns for"
                  } letter ${letter}`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Hymns Grid - Grouped by Alphabet */}
      {sortedHymns.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Music className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No hymns found</h3>
            <p className="text-muted-foreground">
              {hasActiveFilters
                ? searchTerm.trim()
                  ? "No hymns match your search"
                  : "No hymns match the selected filters"
                : "No hymns have been added yet"}
            </p>
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={clearAllFilters}
              >
                Clear filters
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {groupedHymns.map((group) => (
            <div
              key={group.letter}
              id={`letter-${group.letter}`}
              className="space-y-4 scroll-mt-32"
            >
              {/* Alphabet Header */}
              <div className="border-b pb-2">
                <h2
                  className={`text-3xl font-bold ${
                    alphabetOrder === "syriac"
                      ? "font-['East_Syriac_Adiabene']"
                      : ""
                  }`}
                  dir={alphabetOrder === "syriac" ? "rtl" : "ltr"}
                >
                  {group.letter}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {group.hymns.length}{" "}
                  {group.hymns.length === 1 ? "hymn" : "hymns"}
                </p>
              </div>

              {/* Hymns in this group */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.hymns.map((hymn) => {
                  const { english, syriacVocalized, syriacNonVocalized } =
                    formatTitles(hymn);
                  const recordingCount = getVisibleRecordingCount(
                    hymn,
                    selectedChurches,
                  );
                  const imageCount = getVisibleImageCount(
                    hymn,
                    selectedImageChurches,
                  );
                  return (
                    <Link key={hymn.id} href={`/hymns/${hymn.id}`}>
                      <Card className="h-full gap-3 hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader className="gap-2">
                          <CardTitle className="line-clamp-2">
                            <div className="flex flex-wrap items-center gap-1">
                              <span>{english}</span>
                              {syriacVocalized && (
                                <>
                                  <span className="text-muted-foreground">
                                    |
                                  </span>
                                  <span
                                    className="font-['East_Syriac_Adiabene'] text-2xl font-normal"
                                    dir="rtl"
                                  >
                                    {syriacVocalized}
                                  </span>
                                </>
                              )}
                              {syriacNonVocalized && (
                                <>
                                  <span className="text-muted-foreground">
                                    |
                                  </span>
                                  <span
                                    className="font-estrangelo-edessa text-xl font-normal"
                                    dir="rtl"
                                  >
                                    {syriacNonVocalized}
                                  </span>
                                </>
                              )}
                            </div>
                          </CardTitle>
                          {(hymn.category ||
                            hymn.occasion ||
                            hymn.isReshQala ||
                            (hymn.reshQale && hymn.reshQale.length > 0) ||
                            (hymn.tags && hymn.tags.length > 0) ||
                            hymn.qaleDUdrane) && (
                            <div className="flex flex-wrap gap-1">
                              {hymn.category && (
                                <Badge
                                  variant="secondary"
                                  className="text-xs font-normal"
                                >
                                  {getGenreLabel(hymn.category)}
                                </Badge>
                              )}
                              {hymn.occasion && (
                                <Badge
                                  variant="outline"
                                  className="text-xs font-normal"
                                >
                                  {hymn.occasion}
                                </Badge>
                              )}
                              {hymn.isReshQala ? (
                                <Badge
                                  variant="outline"
                                  className="text-xs font-normal gap-1"
                                >
                                  <Music className="h-3 w-3" />
                                  Resh Qala
                                </Badge>
                              ) : (
                                (hymn.reshQale || []).map((ref, index) => (
                                  <Badge
                                    key={ref.id || `${ref.reshQalaId}-${index}`}
                                    variant="outline"
                                    className="text-xs font-normal gap-1"
                                  >
                                    <Music className="h-3 w-3" />
                                    {ref.part
                                      ? `${ref.part}: ${formatHymnReshQalaLabel(ref)}`
                                      : formatHymnReshQalaLabel(ref)}
                                  </Badge>
                                ))
                              )}
                              {hymn.qaleDUdrane && (
                                <Badge
                                  variant="outline"
                                  className="text-xs font-normal"
                                >
                                  Qala {hymn.qaleDUdrane.qala}
                                  {hymn.qaleDUdrane.variant != null &&
                                    ` · V${hymn.qaleDUdrane.variant}`}
                                </Badge>
                              )}
                              {(hymn.tags || []).slice(0, 2).map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="text-xs font-normal"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {hymn.authorName && (
                            <div className="flex items-center gap-2 text-sm">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="text-muted-foreground">
                                {hymn.authorName}
                              </span>
                            </div>
                          )}
                          {hymn.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {hymn.description}
                            </p>
                          )}
                          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                            <div className="flex items-center gap-3">
                              {hymn.churchVersions?.length > 0 && (
                                <span>
                                  {hymn.churchVersions.length}{" "}
                                  {hymn.churchVersions.length === 1
                                    ? "version"
                                    : "versions"}
                                </span>
                              )}
                              {hymn.translations &&
                                hymn.translations.length > 0 && (
                                  <span>
                                    {hymn.translations.length}{" "}
                                    {hymn.translations.length === 1
                                      ? "translation"
                                      : "translations"}
                                  </span>
                                )}
                              {recordingCount > 0 && (
                                <span>
                                  {recordingCount}{" "}
                                  {recordingCount === 1
                                    ? "recording"
                                    : "recordings"}
                                </span>
                              )}
                              {imageCount > 0 && (
                                <span>
                                  {imageCount}{" "}
                                  {imageCount === 1 ? "image" : "images"}
                                </span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        size="icon"
        className={cn(
          "fixed bottom-10 right-4 z-50 rounded-full shadow-lg transition-all duration-300",
          showScrollToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none",
        )}
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-5 w-5" />
      </Button>
    </div>
  );
}
