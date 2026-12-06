import { prisma } from "../db/db.js";

const WRITE_REFUSAL_MESSAGE =
  "I operate in strict **read-only** mode for ShelfMate administrators, so I cannot create, modify, or delete users, stores, or ratings. Please use the **+ Add User** or **+ Add Store** actions in the dashboard to make changes.";

const READ_ONLY_SUGGESTIONS = [
  "Platform overview",
  "Top rated stores",
  "User breakdown by role",
  "Recent activity",
];

/**
 * Detects whether a prompt is requesting a write/mutation action rather than a read query.
 */
function isWriteIntent(text) {
  const normalized = text.toLowerCase().trim();

  // Common read phrases that contain words like "added" or "created"
  const readOnlyContext =
    /\b(how many|count|number of|list|show|view|see|find|search|who|which|what|recently added|newly created|created today|without)\b/.test(
      normalized
    ) &&
    !/\b(please|can you|could you|want to|need to|help me|go ahead)\s+(add|create|update|edit|delete|remove|change|modify|reset|assign|drop)\b/.test(
      normalized
    );

  if (readOnlyContext) {
    return false;
  }

  return (
    /^(add|create|insert|register|update|edit|modify|change|rename|set|delete|remove|drop|truncate|destroy|reset|promote|demote|assign|ban|wipe)\b/i.test(
      normalized
    ) ||
    /\b(add|create|insert|register|update|edit|modify|change|rename|set|delete|remove|drop|truncate|destroy|reset|promote|demote|assign|ban|wipe)\s+(a |an |the |this |that |all |my |new |user|store|rating|review|password|role|email|admin|owner)\b|\b(delete|remove|update|edit|modify|create|add)\b\s*$/i.test(
      normalized
    )
  );
}

/**
 * Fetches high-level platform counts and rating summary (read-only).
 */
export async function getPlatformOverview() {
  const roleCounts = await prisma.user.groupBy({
    by: ["role"],
    _count: { role: true },
  });

  const stores = await prisma.store.findMany({
    select: {
      ownerId: true,
      rating: {
        select: { rating: true },
      },
    },
  });

  const roles = {
    USER: 0,
    STORE_OWNER: 0,
    SYSTEM_ADMINISTRATOR: 0,
  };
  let totalUsers = 0;
  for (const row of roleCounts) {
    roles[row.role] = row._count.role;
    totalUsers += row._count.role;
  }

  let totalRatings = 0;
  let ratingSum = 0;
  let fiveStarCount = 0;
  let unratedStoresCount = 0;
  const ownerIdsWithStore = new Set();

  for (const store of stores) {
    ownerIdsWithStore.add(store.ownerId);
    if (store.rating.length === 0) {
      unratedStoresCount += 1;
    }
    for (const r of store.rating) {
      totalRatings += 1;
      ratingSum += r.rating;
      if (r.rating === 5) {
        fiveStarCount += 1;
      }
    }
  }

  const ownersWithoutStoreCount = Math.max(
    0,
    roles.STORE_OWNER - ownerIdsWithStore.size
  );
  const averageRating =
    totalRatings > 0 ? Number((ratingSum / totalRatings).toFixed(2)) : 0;

  return {
    totalUsers,
    roles,
    totalStores: stores.length,
    totalRatings,
    averageRating,
    fiveStarCount,
    unratedStoresCount,
    ownersWithoutStoreCount,
  };
}

/**
 * Fetches stores ranked by average rating (read-only).
 */
export async function getRankedStores({ order = "desc", limit = 5 } = {}) {
  const safeLimit = Math.max(1, Math.min(20, Number(limit) || 5));
  const stores = await prisma.store.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      owner: {
        select: { id: true, name: true, email: true },
      },
      rating: {
        select: { rating: true },
      },
    },
  });

  const formatted = stores.map((store) => {
    const count = store.rating.length;
    const avg =
      count > 0
        ? store.rating.reduce((sum, r) => sum + r.rating, 0) / count
        : 0;
    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      ownerName: store.owner?.name || "Unknown",
      averageRating: Number(avg.toFixed(2)),
      ratingCount: count,
    };
  });

  formatted.sort((a, b) => {
    if (order === "asc") {
      return a.averageRating - b.averageRating || b.ratingCount - a.ratingCount;
    }
    return b.averageRating - a.averageRating || b.ratingCount - a.ratingCount;
  });

  return formatted.slice(0, safeLimit);
}

/**
 * Fetches rating star distribution and latest reviews (read-only).
 */
export async function getRatingSummary(limit = 5) {
  const safeLimit = Math.max(1, Math.min(15, Number(limit) || 5));
  const [grouped, recentRatings, agg] = await Promise.all([
    prisma.rating.groupBy({
      by: ["rating"],
      _count: { rating: true },
      orderBy: { rating: "desc" },
    }),
    prisma.rating.findMany({
      take: safeLimit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        rating: true,
        comment: true,
        createdAt: true,
        user: { select: { id: true, name: true } },
        store: { select: { id: true, name: true } },
      },
    }),
    prisma.rating.aggregate({
      _avg: { rating: true },
      _count: { rating: true },
    }),
  ]);

  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const row of grouped) {
    distribution[row.rating] = row._count.rating;
  }

  return {
    totalRatings: agg._count.rating || 0,
    averageRating: Number((agg._avg.rating || 0).toFixed(2)),
    distribution,
    recentRatings,
  };
}

/**
 * Fetches recent users and stores (read-only, omits passwords).
 */
export async function getRecentEntities(limit = 5) {
  const safeLimit = Math.max(1, Math.min(15, Number(limit) || 5));
  const [users, stores] = await Promise.all([
    prisma.user.findMany({
      take: safeLimit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        address: true,
        createdAt: true,
      },
    }),
    prisma.store.findMany({
      take: safeLimit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        createdAt: true,
        owner: { select: { name: true } },
      },
    }),
  ]);

  return { users, stores };
}

/**
 * Searches users and stores by name, email, or address (read-only, omits passwords).
 */
export async function searchDirectory(query, limit = 6) {
  const term = String(query || "").trim();
  const safeLimit = Math.max(1, Math.min(15, Number(limit) || 6));

  if (!term) {
    return { users: [], stores: [] };
  }

  const [users, stores] = await Promise.all([
    prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: term, mode: "insensitive" } },
          { email: { contains: term, mode: "insensitive" } },
          { address: { contains: term, mode: "insensitive" } },
        ],
      },
      take: safeLimit,
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        stores: { select: { id: true, name: true } },
      },
    }),
    prisma.store.findMany({
      where: {
        OR: [
          { name: { contains: term, mode: "insensitive" } },
          { email: { contains: term, mode: "insensitive" } },
          { address: { contains: term, mode: "insensitive" } },
        ],
      },
      take: safeLimit,
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        owner: { select: { name: true, email: true } },
        rating: { select: { rating: true } },
      },
    }),
  ]);

  const formattedStores = stores.map((s) => {
    const avg =
      s.rating.length > 0
        ? s.rating.reduce((sum, r) => sum + r.rating, 0) / s.rating.length
        : 0;
    return {
      id: s.id,
      name: s.name,
      email: s.email,
      address: s.address,
      ownerName: s.owner?.name || "Unknown",
      averageRating: Number(avg.toFixed(2)),
      ratingCount: s.rating.length,
    };
  });

  return { users, stores: formattedStores };
}

/**
 * Fetches operational gaps such as unrated stores or store owners without a store.
 */
export async function getDirectoryGaps() {
  const [unratedStores, ownersWithoutStores] = await Promise.all([
    prisma.store.findMany({
      where: { rating: { none: {} } },
      select: { id: true, name: true, address: true },
      take: 10,
    }),
    prisma.user.findMany({
      where: { role: "STORE_OWNER", stores: { none: {} } },
      select: { id: true, name: true, email: true },
      take: 10,
    }),
  ]);

  return { unratedStores, ownersWithoutStores };
}

const READ_ONLY_TOOLS = {
  get_platform_overview: () => getPlatformOverview(),
  get_ranked_stores: (args) => getRankedStores(args),
  get_rating_summary: (args) => getRatingSummary(args?.limit),
  get_recent_activity: (args) => getRecentEntities(args?.limit),
  search_directory: (args) => searchDirectory(args?.query, args?.limit),
  get_directory_gaps: () => getDirectoryGaps(),
};

/**
 * Optional Gemini LLM synthesis using strictly read-only tool declarations.
 * Returns null if GOOGLE_AI_STUDIO_API (or GEMINI_API_KEY) is not set or the API call fails.
 */
async function tryGeminiAssistant(message, history = []) {
  const apiKey = process.env.GOOGLE_AI_STUDIO_API || process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const systemInstruction = {
    parts: [
      {
        text: [
          "You are ShelfMate Admin AI, a minimal read-only analytics assistant for ShelfMate administrators.",
          "You can ONLY inspect platform data (users, stores, ratings, averages, searches) using the provided read-only tools.",
          "Never claim to create, edit, update, or delete any record. If asked to modify data, politely explain you are read-only.",
          "Keep answers concise, scannable, and accurate based strictly on tool output. Never invent numbers.",
        ].join(" "),
      },
    ],
  };

  const toolDeclarations = [
    {
      functionDeclarations: [
        {
          name: "get_platform_overview",
          description:
            "Get total counts of users, users by role, stores, ratings, average rating, unrated stores, and owners without stores.",
          parameters: { type: "OBJECT", properties: {} },
        },
        {
          name: "get_ranked_stores",
          description:
            "Get stores ranked by average rating (desc for top rated, asc for lowest rated).",
          parameters: {
            type: "OBJECT",
            properties: {
              order: { type: "STRING", enum: ["asc", "desc"] },
              limit: { type: "INTEGER" },
            },
          },
        },
        {
          name: "get_rating_summary",
          description:
            "Get 1-5 star rating distribution, overall average rating, and latest reviews.",
          parameters: {
            type: "OBJECT",
            properties: { limit: { type: "INTEGER" } },
          },
        },
        {
          name: "get_recent_activity",
          description: "Get the most recently created users and stores.",
          parameters: {
            type: "OBJECT",
            properties: { limit: { type: "INTEGER" } },
          },
        },
        {
          name: "search_directory",
          description:
            "Search users and stores by name, email, or address.",
          parameters: {
            type: "OBJECT",
            properties: {
              query: { type: "STRING" },
              limit: { type: "INTEGER" },
            },
            required: ["query"],
          },
        },
        {
          name: "get_directory_gaps",
          description:
            "List stores with zero ratings and store owners without an assigned store.",
          parameters: { type: "OBJECT", properties: {} },
        },
      ],
    },
  ];

  const recentHistory = Array.isArray(history)
    ? history.slice(-6).map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: String(item.content || "") }],
      }))
    : [];

  const contents = [
    ...recentHistory,
    { role: "user", parts: [{ text: message }] },
  ];

  try {
    for (let step = 0; step < 4; step += 1) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction,
          contents,
          tools: toolDeclarations,
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 512,
          },
        }),
      });

      if (!response.ok) return null;
      const data = await response.json();
      const candidate = data.candidates?.[0]?.content;
      if (!candidate?.parts?.length) return null;

      const functionCalls = candidate.parts.filter((p) => p.functionCall);
      if (functionCalls.length === 0) {
        const text = candidate.parts
          .map((p) => p.text)
          .filter(Boolean)
          .join("\n")
          .trim();
        if (!text) return null;
        return {
          reply: text,
          mode: "ai",
          suggestions: READ_ONLY_SUGGESTIONS,
        };
      }

      contents.push(candidate);
      const functionResponses = [];
      for (const part of functionCalls) {
        const { name, args, id } = part.functionCall;
        const handler = READ_ONLY_TOOLS[name];
        const result = handler
          ? await handler(args || {})
          : { error: "Unknown read-only tool" };
        functionResponses.push({
          functionResponse: {
            ...(id ? { id } : {}),
            name,
            response: { result },
          },
        });
      }
      contents.push({ role: "user", parts: functionResponses });
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Extracts a likely search term from queries like "find user john" or "details for store cafe".
 */
function extractSearchTerm(message) {
  const patterns = [
    /\b(?:find|search|lookup|look up|about|details(?: for| of)?|info(?: on| about)?|who is|where is)\s+(?:the\s+)?(?:user|store|owner|member|admin)?\s*["']?([a-z0-9@._\-\s]{2,40})["']?/i,
    /["']([^"']{2,40})["']/,
  ];
  for (const regex of patterns) {
    const match = message.match(regex);
    if (match?.[1]) {
      return match[1].trim().replace(/[?.!]+$/, "");
    }
  }
  return "";
}

/**
 * Deterministic read-only query engine so the assistant always works without external API keys.
 */
async function runBuiltInReadOnlyQuery(message) {
  const q = message.toLowerCase().trim();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q) || /\b(what can you do|help)\b/.test(q)) {
    const overview = await getPlatformOverview();
    return {
      reply: `Hi! I'm your **read-only** ShelfMate Admin assistant. Right now you have **${overview.totalUsers} users**, **${overview.totalStores} stores**, and **${overview.totalRatings} ratings** (avg **${overview.averageRating} ★**). Ask me about role counts, top stores, rating trends, or searching users and stores.`,
      metrics: [
        { label: "Users", value: String(overview.totalUsers) },
        { label: "Stores", value: String(overview.totalStores) },
        { label: "Ratings", value: String(overview.totalRatings) },
      ],
      suggestions: READ_ONLY_SUGGESTIONS,
    };
  }

  if (/\b(without ratings?|unrated|no ratings?|zero ratings?|without stores?|no stores?|unassigned)\b/.test(q)) {
    const { unratedStores, ownersWithoutStores } = await getDirectoryGaps();
    const parts = [];
    if (unratedStores.length > 0) {
      parts.push(
        `**Unrated stores (${unratedStores.length})**: ${unratedStores
          .map((s) => s.name)
          .join(", ")}`
      );
    } else {
      parts.push("All registered stores have at least one rating.");
    }
    if (ownersWithoutStores.length > 0) {
      parts.push(
        `**Store owners without a store (${ownersWithoutStores.length})**: ${ownersWithoutStores
          .map((o) => `${o.name} (${o.email})`)
          .join(", ")}`
      );
    } else {
      parts.push("Every store owner currently has a store assigned.");
    }
    return {
      reply: parts.join("\n\n"),
      metrics: [
        { label: "Unrated Stores", value: String(unratedStores.length) },
        { label: "Owners w/o Store", value: String(ownersWithoutStores.length) },
      ],
      suggestions: ["Platform overview", "Top rated stores", "Recent activity"],
    };
  }

  if (/\b(top|best|highest|popular)\b/.test(q) && /\b(store|stores|rated|rating)\b/.test(q)) {
    const stores = await getRankedStores({ order: "desc", limit: 5 });
    if (stores.length === 0) {
      return {
        reply: "There are no stores registered on ShelfMate yet.",
        suggestions: READ_ONLY_SUGGESTIONS,
      };
    }
    const lines = stores.map(
      (s, i) =>
        `${i + 1}. **${s.name}** — ${s.averageRating} ★ (${s.ratingCount} ${
          s.ratingCount === 1 ? "review" : "reviews"
        })`
    );
    return {
      reply: `Here are the **top ${stores.length} stores** by average rating:\n\n${lines.join("\n")}`,
      suggestions: ["Lowest rated stores", "Rating distribution", "Platform overview"],
    };
  }

  if (/\b(worst|lowest|bottom|least)\b/.test(q) && /\b(store|stores|rated|rating)\b/.test(q)) {
    const stores = await getRankedStores({ order: "asc", limit: 5 });
    if (stores.length === 0) {
      return {
        reply: "There are no stores registered on ShelfMate yet.",
        suggestions: READ_ONLY_SUGGESTIONS,
      };
    }
    const lines = stores.map(
      (s, i) =>
        `${i + 1}. **${s.name}** — ${s.averageRating} ★ (${s.ratingCount} ${
          s.ratingCount === 1 ? "review" : "reviews"
        })`
    );
    return {
      reply: `Here are the **lowest-rated stores**:\n\n${lines.join("\n")}`,
      suggestions: ["Top rated stores", "Stores without ratings", "Platform overview"],
    };
  }

  if (/\b(recent|latest|newest|last)\b/.test(q)) {
    const [{ users, stores }, { recentRatings }] = await Promise.all([
      getRecentEntities(3),
      getRatingSummary(3),
    ]);
    const sections = [];
    if (users.length) {
      sections.push(
        `**Latest users:** ${users.map((u) => `${u.name} (${u.role})`).join(", ")}`
      );
    }
    if (stores.length) {
      sections.push(
        `**Latest stores:** ${stores.map((s) => `${s.name} — owner ${s.owner?.name || "N/A"}`).join(", ")}`
      );
    }
    if (recentRatings.length) {
      sections.push(
        `**Latest ratings:** ${recentRatings
          .map((r) => `${r.rating}★ on ${r.store?.name} by ${r.user?.name}`)
          .join("; ")}`
      );
    }
    return {
      reply: sections.length
        ? sections.join("\n\n")
        : "No recent users, stores, or ratings found yet.",
      suggestions: ["Platform overview", "Top rated stores", "User breakdown by role"],
    };
  }

  if (/\b(find|search|lookup|look up|details|info|who is)\b/.test(q)) {
    const term = extractSearchTerm(message);
    if (term) {
      const { users, stores } = await searchDirectory(term);
      if (users.length === 0 && stores.length === 0) {
        return {
          reply: `No users or stores matched **"${term}"**.`,
          suggestions: READ_ONLY_SUGGESTIONS,
        };
      }
      const parts = [];
      if (users.length > 0) {
        parts.push(
          `**Matching users (${users.length}):**\n` +
            users
              .map((u) => `• **${u.name}** (${u.role}) — ${u.email}, ${u.address}`)
              .join("\n")
        );
      }
      if (stores.length > 0) {
        parts.push(
          `**Matching stores (${stores.length}):**\n` +
            stores
              .map(
                (s) =>
                  `• **${s.name}** — ${s.averageRating} ★ (${s.ratingCount} reviews), Owner: ${s.ownerName}`
              )
              .join("\n")
        );
      }
      return {
        reply: parts.join("\n\n"),
        metrics: [
          { label: "User Matches", value: String(users.length) },
          { label: "Store Matches", value: String(stores.length) },
        ],
        suggestions: READ_ONLY_SUGGESTIONS,
      };
    }
  }

  if (/\b(distribution|breakdown|star|stars|reviews|ratings)\b/.test(q) && !/\b(store|user|overview|summary)\b/.test(q)) {
    const summary = await getRatingSummary(3);
    const distLine = [5, 4, 3, 2, 1]
      .map((star) => `${star}★: ${summary.distribution[star]}`)
      .join(" · ");
    return {
      reply: `There are **${summary.totalRatings} ratings** in total with an average of **${summary.averageRating} ★**.\n\n**Star breakdown:** ${distLine}`,
      metrics: [
        { label: "Total Ratings", value: String(summary.totalRatings) },
        { label: "Avg Score", value: `${summary.averageRating} ★` },
        { label: "5-Star", value: String(summary.distribution[5]) },
      ],
      suggestions: ["Top rated stores", "Recent activity", "Platform overview"],
    };
  }

  if (/\b(role|roles|breakdown|owners|admins|members|users)\b/.test(q) && !/\b(store|stores|overview|summary|all)\b/.test(q)) {
    const overview = await getPlatformOverview();
    return {
      reply: `ShelfMate currently has **${overview.totalUsers} registered users**:\n\n• **Normal Users:** ${overview.roles.USER}\n• **Store Owners:** ${overview.roles.STORE_OWNER} (${overview.ownersWithoutStoreCount} without a store)\n• **Administrators:** ${overview.roles.SYSTEM_ADMINISTRATOR}`,
      metrics: [
        { label: "Total Users", value: String(overview.totalUsers) },
        { label: "Owners", value: String(overview.roles.STORE_OWNER) },
        { label: "Admins", value: String(overview.roles.SYSTEM_ADMINISTRATOR) },
      ],
      suggestions: ["Platform overview", "Top rated stores", "Recent activity"],
    };
  }

  if (/\b(list stores|all stores|stores)\b/.test(q) && !/\b(overview|summary|how many|count|number|users)\b/.test(q)) {
    const stores = await getRankedStores({ order: "desc", limit: 10 });
    if (stores.length === 0) {
      return {
        reply: "No stores are currently registered on ShelfMate.",
        suggestions: READ_ONLY_SUGGESTIONS,
      };
    }
    const list = stores
      .map((s) => `• **${s.name}** (${s.averageRating} ★, ${s.ratingCount} reviews) — Owner: ${s.ownerName}`)
      .join("\n");
    return {
      reply: `Showing **${stores.length}** registered stores:\n\n${list}`,
      metrics: [{ label: "Shown Stores", value: String(stores.length) }],
      suggestions: ["Top rated stores", "Stores without ratings", "Platform overview"],
    };
  }

  // Default: rich live platform overview
  const overview = await getPlatformOverview();
  return {
    reply: `Here is your live **ShelfMate** snapshot:\n\n• **Users:** ${overview.totalUsers} total (${overview.roles.USER} users, ${overview.roles.STORE_OWNER} store owners, ${overview.roles.SYSTEM_ADMINISTRATOR} admins)\n• **Stores:** ${overview.totalStores} total (${overview.unratedStoresCount} unrated)\n• **Ratings:** ${overview.totalRatings} total averaging **${overview.averageRating} ★** (${overview.fiveStarCount} five-star reviews)`,
    metrics: [
      { label: "Users", value: String(overview.totalUsers) },
      { label: "Stores", value: String(overview.totalStores) },
      { label: "Avg Rating", value: `${overview.averageRating} ★` },
    ],
    suggestions: [
      "Top rated stores",
      "Rating distribution",
      "Recent activity",
      "Stores without ratings",
    ],
  };
}

/**
 * Handles an admin read-only assistant query.
 */
export async function answerAdminQuery(message, history = []) {
  const cleaned = String(message || "").trim();
  if (!cleaned) {
    return {
      reply: "Ask me about user counts, store ratings, recent activity, or searching the directory.",
      readOnly: true,
      suggestions: READ_ONLY_SUGGESTIONS,
    };
  }

  if (isWriteIntent(cleaned)) {
    return {
      reply: WRITE_REFUSAL_MESSAGE,
      readOnly: true,
      refusedWrite: true,
      suggestions: READ_ONLY_SUGGESTIONS,
    };
  }

  const aiResult = await tryGeminiAssistant(cleaned, history);
  if (aiResult) {
    return { ...aiResult, readOnly: true };
  }

  const builtInResult = await runBuiltInReadOnlyQuery(cleaned);
  return { ...builtInResult, mode: "local", readOnly: true };
}
