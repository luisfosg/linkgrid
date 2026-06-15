const NOTION_VERSION = "2022-06-28";
const API_BASE = "https://api.notion.com/v1";

export interface NotionLink {
  id: string;
  title: string;
  url: string;
  tags: { name: string; color: string }[];
  createdAt: string;
}

export interface NotionTag {
  name: string;
  color: string;
}

function headers() {
  const token = import.meta.env.NOTION_TOKEN;
  if (!token) {
    throw new Error(
      "Falta NOTION_TOKEN en el entorno. Creá una integración en " +
        "https://www.notion.so/my-integrations y compartí tu DB."
    );
  }
  return {
    Authorization: `Bearer ${token}`,
    "Notion-Version": NOTION_VERSION,
    "Content-Type": "application/json",
  };
}

function dbId(): string {
  const id = import.meta.env.NOTION_DATABASE_ID;
  if (!id) {
    throw new Error("Falta NOTION_DATABASE_ID en el entorno.");
  }
  return id;
}

/**
 * Obtiene todas las páginas de la base de datos con paginación completa.
 */
export async function fetchAllLinks(): Promise<NotionLink[]> {
  const links: NotionLink[] = [];
  let cursor: string | null = null;
  let hasMore = true;

  while (hasMore) {
    const body: Record<string, unknown> = { page_size: 100 };
    if (cursor) body.start_cursor = cursor;

    const res = await fetch(`${API_BASE}/databases/${dbId()}/query`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Notion API error ${res.status}: ${err}`);
    }

    const data = await res.json();

    for (const page of data.results) {
      if (!("properties" in page)) continue;

      const props = page.properties;

      // Titulo (title)
      const titleProp = props.Titulo;
      const title =
        titleProp?.type === "title"
          ? titleProp.title.map((t: { plain_text: string }) => t.plain_text).join("")
          : "Sin título";

      // Link (url)
      const linkProp = props.Link;
      const url = linkProp?.type === "url" && linkProp.url ? linkProp.url : "";

      // Tags (multi_select)
      const tagsProp = props.Tags;
      const tags: NotionTag[] =
        tagsProp?.type === "multi_select"
          ? tagsProp.multi_select.map((t: { name: string; color: string }) => ({
              name: t.name,
              color: t.color,
            }))
          : [];

      // Fecha (created_time)
      const fechaProp = props.Fecha;
      const createdAt =
        fechaProp?.type === "created_time" ? fechaProp.created_time : "";

      if (url) {
        links.push({ id: page.id, title, url, tags, createdAt });
      }
    }

    hasMore = data.has_more;
    cursor = data.next_cursor ?? null;
  }

  return links;
}

/**
 * Obtiene los tags únicos con sus colores desde la base de datos.
 */
export async function fetchTags(): Promise<NotionTag[]> {
  const res = await fetch(`${API_BASE}/databases/${dbId()}`, {
    headers: headers(),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Notion API error ${res.status}: ${err}`);
  }

  const db = await res.json();
  const tagsProp = db.properties.Tags;

  if (tagsProp?.type === "multi_select") {
    return tagsProp.multi_select.options.map(
      (o: { name: string; color: string }) => ({
        name: o.name,
        color: o.color,
      })
    );
  }
  return [];
}
