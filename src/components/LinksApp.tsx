import { useState, useMemo, useCallback } from "react";
import type { NotionLink, NotionTag } from "../lib/notion";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import LinkGrid from "./LinkGrid";

interface LinksAppProps {
  links: NotionLink[];
  tags: NotionTag[];
}

interface TagCount {
  name: string;
  color: string;
  count: number;
}

export default function LinksApp({ links, tags }: LinksAppProps) {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Tag lookup (name → color)
  const tagColorMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of tags) map.set(t.name, t.color);
    return map;
  }, [tags]);

  // Tag counts from all links
  const tagCounts = useMemo<TagCount[]>(() => {
    const counts = new Map<string, number>();
    for (const link of links) {
      for (const tag of link.tags) {
        counts.set(tag.name, (counts.get(tag.name) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        color: tagColorMap.get(name) ?? "default",
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [links, tagColorMap]);

  // Filtered links
  const filtered = useMemo(() => {
    let result = links;

    // Filter by selected tags
    if (selectedTags.length > 0) {
      result = result.filter((link) =>
        link.tags.some((t) => selectedTags.includes(t.name))
      );
    }

    // Filter by search
    const q = search.toLowerCase().trim();
    if (q) {
      result = result.filter((link) => {
        const title = link.title.toLowerCase();
        const url = link.url.toLowerCase();
        const tagNames = link.tags.map((t) => t.name.toLowerCase()).join(" ");
        return title.includes(q) || url.includes(q) || tagNames.includes(q);
      });
    }

    return result;
  }, [links, selectedTags, search]);

  const handleToggleTag = useCallback((name: string) => {
    setSelectedTags((prev) =>
      prev.includes(name)
        ? prev.filter((t) => t !== name)
        : [...prev, name]
    );
  }, []);

  const handleClearTags = useCallback(() => {
    setSelectedTags([]);
  }, []);

  return (
    <div className="space-y-6">
      {/* Search */}
      <SearchBar
        value={search}
        onChange={setSearch}
        totalCount={links.length}
        filteredCount={filtered.length}
      />

      {/* Category filters */}
      <CategoryFilter
        tags={tagCounts}
        selected={selectedTags}
        onToggle={handleToggleTag}
        onClear={handleClearTags}
        totalCount={links.length}
      />

      {/* Results info */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400">
          {filtered.length === links.length
            ? `${links.length} links`
            : `${filtered.length} de ${links.length} links`}
        </p>
        {filtered.length > 0 && (
          <p className="text-xs text-gray-400">
            {selectedTags.length > 0
              ? `${selectedTags.length} categorías seleccionadas`
              : "todas las categorías"}
          </p>
        )}
      </div>

      {/* Grid */}
      <LinkGrid links={filtered} />
    </div>
  );
}
