import fs from "fs";
import path from "path";

const OUT = path.resolve(process.argv[2] || ".claude/skills/focker.pen");
const WIDTH = 375;
const HEIGHT = 812;
const COL_GAP = 415;
const ROW_GAP = 872;
const COLS = 5;

const colors = {
  bg: "#faf8f4",
  page: "#ffffff",
  pageMuted: "#f9fafb",
  card: "#ffffff",
  cardWarm: "#f4efe6",
  cardSoft: "#eef4ef",
  sand: "#efe8db",
  text: "#151515",
  textSoft: "#5f5b55",
  textMuted: "#8a867f",
  green: "#16a34a",
  greenDark: "#15803d",
  greenSoft: "#dcfce7",
  blueSoft: "#e6effd",
  yellowSoft: "#fff6db",
  redSoft: "#fee2e2",
  red: "#dc2626",
  black: "#111827",
  slate: "#1f2937",
  overlay: "#14141466",
  line: "#e7e2d9",
  chip: "#f3f0ea",
  chipDark: "#222222",
  chipText: "#3f3a33",
  hero: "#d9d2c5",
};

const seededImageFills = {
  img_welcome_hero: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832056573.png" },
  img_otp_verified: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772833728640.png" },
  img_map_preview: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832239000.png" },
  img_camera_view: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1662193216548-d9334fef990a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyNzV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_ai_identifying: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1637636230447-492fabffbf7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTZ8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_low_confidence: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1720180244195-d58268d7e7f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_ai_draft: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1724333771672-201b0689ab6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_review_edit: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1637636230447-492fabffbf7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTZ8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_publish_success: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832150815.png" },
  img_items_empty: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832165983.png" },
  img_edit_item: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1686569388385-15ecc5c9d498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_browse_1: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1622044939413-0b829c342434?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIxNjB8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_browse_2: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1633440171363-99f953c64dd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTN8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_browse_empty: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832182395.png" },
  img_filtered_1: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1693417528078-89975a806a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTN8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_filtered_2: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1731339792557-47583fea380a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTN8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_search_1: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1649740999556-6cca98d40123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTR8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_search_2: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1641652336360-f0ad8671058b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTR8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_search_empty: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832204258.png" },
  img_item_detail: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1753947687946-a28eea84a73f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTR8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_item_detail_unavailable: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1614621127296-a947a965bc9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTR8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_request_sent: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832264793.png" },
  img_approval: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832275073.png" },
  img_checkout_camera: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1662193216548-d9334fef990a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyNzV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_checkout_confirmation: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832295972.png" },
  img_return_camera: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1660712725562-b7cb7b022295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyNzV8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_return_good: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832313479.png" },
  img_return_issue: { enabled: true, mode: "fill", type: "image", url: "https://images.unsplash.com/photo-1649740999556-6cca98d40123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzI4MzIyMTR8&ixlib=rb-4.1.0&q=80&w=1080" },
  img_borrows_empty: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832215771.png" },
  img_lending_empty: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772829903315.png" },
  img_rating_confirmation: { enabled: true, mode: "fill", type: "image", url: "./images/generated-1772832337005.png" },
};

let counter = 0;
let screenIndex = 0;
const imageTargets = [];
const topLevel = [];

const nextId = (prefix = "n") => `${prefix}${(++counter).toString(36)}`;

const softWrap = (value, size) => {
  if (typeof value !== "string" || value.includes("\n")) return value;
  const maxChars = size >= 30 ? 18 : size >= 24 ? 22 : size >= 18 ? 28 : size >= 15 ? 34 : 42;
  if (value.length <= maxChars) return value;

  const words = value.split(" ");
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines.join("\n");
};

const text = (content, {
  name,
  size = 16,
  weight = "400",
  fill = colors.text,
  align = "left",
  width = null,
  letterSpacing,
  lineHeight,
} = {}) => {
  const node = {
    type: "text",
    id: nextId("t"),
    name: name || "Text",
    fill,
    content: softWrap(content, size),
    fontFamily: "DM Sans",
    fontSize: size,
    fontWeight: String(weight),
    textAlign: align,
  };
  if (width !== null) node.width = width;
  if (letterSpacing !== undefined) node.letterSpacing = letterSpacing;
  return node;
};

const frame = (name, props = {}, children = []) => {
  return {
    type: "frame",
    id: props.id || nextId("f"),
    name,
    children,
    ...props,
  };
};

// Preserve the provided ID instead of the generated one.
const withId = (node, id) => ({ ...node, id });

const spacer = (height = 8) => frame("Spacer", {
  width: "fill_container",
  height,
  fill: "#00000000",
});

const circle = (name, size, fill, id) => frame(name, {
  id,
  width: size,
  height: size,
  cornerRadius: size / 2,
  fill,
});

const pill = (label, {
  active = false,
  fill = active ? colors.green : colors.chip,
  textFill = active ? "#ffffff" : colors.chipText,
} = {}) => frame("Chip", {
  height: 36,
  padding: [0, 14, 0, 14],
  cornerRadius: 18,
  fill,
  layout: "horizontal",
  justifyContent: "center",
  alignItems: "center",
}, [
  text(label, { size: 13, weight: active ? "700" : "600", fill: textFill, width: null }),
]);

const statPill = (label, value, tone = "neutral") => {
  const fill = tone === "good" ? colors.greenSoft : tone === "bad" ? colors.redSoft : colors.chip;
  const valueFill = tone === "good" ? colors.greenDark : tone === "bad" ? colors.red : colors.text;
  return frame("Stat Pill", {
    width: "fill_container",
    height: 64,
    fill,
    cornerRadius: 18,
    padding: [12, 14, 12, 14],
    layout: "vertical",
    gap: 4,
  }, [
    text(label, { size: 12, weight: "600", fill: colors.textSoft }),
    text(value, { size: 18, weight: "700", fill: valueFill }),
  ]);
};

const button = (label, {
  primary = true,
  height = 54,
  fill,
  textFill,
  subtitle,
} = {}) => {
  const bg = fill || (primary ? colors.green : colors.card);
  const fg = textFill || (primary ? "#ffffff" : colors.text);
  return frame(primary ? "Primary CTA" : "Secondary CTA", {
    width: "fill_container",
    height,
    cornerRadius: 18,
    fill: bg,
    layout: "vertical",
    justifyContent: "center",
    alignItems: "center",
    gap: subtitle ? 2 : 0,
  }, [
    text(label, { size: 16, weight: "700", fill: fg, width: null, align: "center" }),
    ...(subtitle ? [text(subtitle, { size: 11, weight: "500", fill: fg, width: null, align: "center" })] : []),
  ]);
};

const outlineButton = (label) => button(label, {
  primary: false,
  fill: colors.card,
  textFill: colors.text,
});

const tinyMeta = (label) => text(label, {
  size: 12,
  weight: "600",
  fill: colors.textMuted,
});

const statusBar = (variant = "light") => {
  const fill = variant === "warm" ? colors.bg : variant === "muted" ? colors.pageMuted : colors.page;
  return frame("Status Bar", {
    width: "fill_container",
    height: 62,
    fill,
    layout: "horizontal",
    padding: [0, 20, 0, 20],
    justifyContent: "space_between",
    alignItems: "center",
  }, [
    text("9:41", { size: 15, weight: "700", width: null }),
    text("5G   100%", { size: 12, weight: "600", width: null, fill: colors.textSoft }),
  ]);
};

const iconStack = (label, active = false) => frame("Tab Item", {
  width: "fill_container",
  height: "fill_container",
  cornerRadius: 26,
  fill: active ? colors.green : "#00000000",
  layout: "vertical",
  justifyContent: "center",
  alignItems: "center",
  gap: active ? 4 : 0,
}, [
  circle("Icon", 18, active ? "#ffffff" : colors.textMuted),
  ...(active ? [text(label.toUpperCase(), {
    size: 10,
    weight: "700",
    fill: "#ffffff",
    align: "center",
    width: null,
    letterSpacing: 0.5,
  })] : []),
]);

const tabBar = (active) => frame("Tab Bar", {
  width: "fill_container",
  height: 94,
  fill: "#00000000",
  padding: [12, 21, 20, 21],
}, [
  frame("Pill", {
    width: "fill_container",
    height: 62,
    fill: colors.card,
    cornerRadius: 36,
    padding: [4, 4, 4, 4],
    layout: "horizontal",
    gap: 4,
    alignItems: "center",
  }, [
    iconStack("Browse", active === "browse"),
    iconStack("Items", active === "items"),
    iconStack("Requests", active === "requests"),
    iconStack("Profile", active === "profile"),
  ]),
]);

const headerBlock = (eyebrow, title, body, opts = {}) => frame("Header Block", {
  width: "fill_container",
  layout: "vertical",
  gap: opts.tight ? 6 : 10,
  }, [
    ...(eyebrow ? [text(eyebrow.toUpperCase(), {
      size: 11,
      weight: "700",
      fill: colors.greenDark,
      width: null,
      letterSpacing: 1.1,
    })] : []),
  text(title, { size: opts.titleSize || 32, weight: "700", lineHeight: (opts.titleSize || 32) + 6 }),
  ...(body ? [text(body, {
    size: 15,
    weight: "500",
    fill: colors.textSoft,
    lineHeight: 22,
  })] : []),
]);

const photo = (name, id, height, hint, overlay = []) => {
  imageTargets.push({ id, prompt: hint, name });
  const fill = seededImageFills[id] || colors.hero;
  return frame(name, {
    id,
    width: "fill_container",
    height,
    fill,
    cornerRadius: 28,
    layout: "vertical",
    justifyContent: overlay.length ? "space_between" : "center",
    padding: overlay.length ? [16, 16, 16, 16] : undefined,
  }, overlay.length ? overlay : [
    text("Photo", { size: 14, weight: "700", fill: colors.textSoft, align: "center" }),
  ]);
};

const card = (name, children, props = {}) => frame(name, {
  width: "fill_container",
  fill: props.fill || colors.card,
  cornerRadius: props.cornerRadius || 24,
  padding: props.padding || [16, 16, 16, 16],
  layout: "vertical",
  gap: props.gap || 12,
  ...props,
}, children);

const field = (label, value, hint = "", tone = "default") => {
  const boxFill = tone === "error" ? colors.redSoft : colors.card;
  return frame("Field", {
    width: "fill_container",
    layout: "vertical",
    gap: 8,
  }, [
    text(label, { size: 13, weight: "700", fill: colors.textSoft }),
    frame("Input", {
      width: "fill_container",
      height: 54,
      fill: boxFill,
      cornerRadius: 18,
      padding: [0, 16, 0, 16],
      justifyContent: "center",
    }, [
      text(value, { size: 16, weight: value === hint ? "500" : "600", fill: value === hint ? colors.textMuted : colors.text }),
    ]),
  ]);
};

const otpRow = (state = "default") => {
  const tone = state === "error" ? colors.red : colors.green;
  const boxes = ["3", "8", "2", state === "verified" ? "1" : "", state === "verified" ? "4" : "", state === "verified" ? "7" : ""];
  return frame("OTP Row", {
    width: "fill_container",
    layout: "horizontal",
    gap: 8,
    alignItems: "center",
  }, boxes.map((digit, i) => {
    const fill = state === "error" ? colors.redSoft : colors.pageMuted;
    return frame("OTP Box", {
      width: 50,
      height: 58,
      fill,
      cornerRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      padding: [0, 0, 0, 0],
    }, [
      text(digit || (i === 3 && state === "default" ? "|" : ""), {
        size: 22,
        weight: "700",
        fill: digit ? colors.text : tone,
        align: "center",
        width: null,
      }),
    ]);
  }));
};

const metaRow = (items) => frame("Meta Row", {
  width: "fill_container",
  layout: "horizontal",
  gap: 8,
  alignItems: "center",
}, items.map((item) => pill(item)));

const itemCard = ({
  imageId,
  prompt,
  title,
  owner,
  meta,
  distance,
  score,
  unavailable = false,
}) => card("Item Card", [
  photo("Card Image", imageId, 104, prompt),
  frame("Copy", {
    width: "fill_container",
    layout: "vertical",
    gap: 8,
  }, [
    text(title, { size: 18, weight: "700" }),
    text(`${owner} · ${distance}`, { size: 13, weight: "600", fill: colors.textSoft }),
    text(meta, { size: 14, weight: "500", fill: colors.textSoft }),
    frame("Card Foot", {
      width: "fill_container",
      layout: "horizontal",
      justifyContent: "space_between",
      alignItems: "center",
    }, [
      pill(unavailable ? "Currently unavailable" : `${score} borrowability`, {
        active: unavailable,
        fill: unavailable ? colors.redSoft : colors.greenSoft,
        textFill: unavailable ? colors.red : colors.greenDark,
      }),
      tinyMeta(unavailable ? "Read only" : "Tap for details"),
    ]),
  ]),
], { padding: [12, 12, 12, 12], gap: 12 });

const requestSummaryCard = (title, item, person, when) => card("Request Summary", [
  text(title, { size: 22, weight: "700" }),
  text(item, { size: 15, weight: "600", fill: colors.textSoft }),
  frame("Summary Row", {
    width: "fill_container",
    layout: "horizontal",
    gap: 12,
    alignItems: "center",
  }, [
    circle("Avatar", 44, colors.sand),
    frame("Copy", { width: "fill_container", layout: "vertical", gap: 4 }, [
      text(person, { size: 15, weight: "700" }),
      text(when, { size: 13, weight: "500", fill: colors.textSoft }),
    ]),
  ]),
]);

const profileCard = ({ name, subtitle, trust, since, loans }) => card("Profile Card", [
  frame("Top", {
    width: "fill_container",
    layout: "horizontal",
    gap: 14,
    alignItems: "center",
  }, [
    circle("Avatar", 64, colors.sand),
    frame("Info", { width: "fill_container", layout: "vertical", gap: 6 }, [
      text(name, { size: 24, weight: "700" }),
      text(subtitle, { size: 14, weight: "600", fill: colors.textSoft }),
      text(trust, { size: 13, weight: "700", fill: colors.greenDark }),
    ]),
  ]),
  frame("Stats", {
    width: "fill_container",
    layout: "horizontal",
    gap: 10,
  }, [
    statPill("Completed loans", loans, "good"),
    statPill("Member since", since, "neutral"),
  ]),
]);

const reviewCard = (quote, author) => card("Review", [
  text(`“${quote}”`, { size: 15, weight: "500", lineHeight: 22 }),
  text(author, { size: 13, weight: "700", fill: colors.textMuted }),
], { fill: colors.cardWarm });

const listRow = (title, meta, tag, tone = "neutral") => frame("List Row", {
  width: "fill_container",
  fill: colors.card,
  cornerRadius: 22,
  padding: [14, 14, 14, 14],
  layout: "horizontal",
  gap: 12,
  alignItems: "center",
}, [
  circle("Thumb", 54, colors.sand),
  frame("Copy", {
    width: "fill_container",
    layout: "vertical",
    gap: 4,
  }, [
    text(title, { size: 17, weight: "700" }),
    text(meta, { size: 13, weight: "600", fill: colors.textSoft }),
  ]),
  pill(tag, {
    active: tone === "good",
    fill: tone === "good" ? colors.greenSoft : tone === "bad" ? colors.redSoft : colors.chip,
    textFill: tone === "good" ? colors.greenDark : tone === "bad" ? colors.red : colors.chipText,
  }),
]);

const infoTile = (label, value, fill = colors.cardWarm) => frame("Info Tile", {
  width: "fill_container",
  fill,
  cornerRadius: 22,
  padding: [16, 16, 16, 16],
  layout: "vertical",
  gap: 4,
}, [
  text(label, { size: 12, weight: "700", fill: colors.textSoft }),
  text(value, { size: 18, weight: "700" }),
]);

const ratingStars = (activeCount = 5) => frame("Stars", {
  width: "fill_container",
  layout: "horizontal",
  gap: 8,
  alignItems: "center",
}, Array.from({ length: 5 }, (_, i) => circle("Star", 28, i < activeCount ? colors.green : colors.line)));

const splitPair = (left, right) => frame("Split", {
  width: "fill_container",
  layout: "horizontal",
  gap: 10,
}, [left, right]);

const buildScreen = (name, contentChildren, {
  background = colors.page,
  wrapperFill = "#00000000",
  wrapperPadding = [16, 20, 24, 20],
  wrapperGap = 20,
  bottomTab,
  contentJustify = "start",
  overlay = false,
} = {}) => {
  const index = screenIndex++;
  const content = frame("Content", {
    width: "fill_container",
    height: "fill_container",
    fill: wrapperFill,
    layout: "vertical",
    gap: wrapperGap,
    justifyContent: contentJustify,
    padding: wrapperPadding,
  }, contentChildren);

  return frame(name, {
    id: nextId("screen"),
    x: (index % COLS) * COL_GAP,
    y: Math.floor(index / COLS) * ROW_GAP,
    width: WIDTH,
    height: HEIGHT,
    fill: background,
    layout: "vertical",
  }, [
    statusBar(background === colors.bg ? "warm" : background === colors.pageMuted ? "muted" : "light"),
    content,
    ...(bottomTab ? [tabBar(bottomTab)] : []),
  ]);
};

const buildOverlayScreen = (name, sheetChildren, {
  background = colors.overlay,
  sheetHeight = 420,
  sheetGap = 16,
} = {}) => {
  const index = screenIndex++;
  return frame(name, {
  id: nextId("screen"),
  x: (index % COLS) * COL_GAP,
  y: Math.floor(index / COLS) * ROW_GAP,
  width: WIDTH,
  height: HEIGHT,
  fill: background,
  layout: "vertical",
  justifyContent: "end",
}, [
  frame("Backdrop", {
    width: "fill_container",
    height: "fill_container",
    fill: "#00000000",
  }, []),
  frame("Sheet", {
    width: "fill_container",
    height: sheetHeight,
    fill: colors.page,
    cornerRadius: [28, 28, 0, 0],
    padding: [12, 20, 24, 20],
    layout: "vertical",
    gap: sheetGap,
  }, [
    frame("Handle", {
      width: "fill_container",
      height: 16,
      alignItems: "center",
      fill: "#00000000",
    }, [
      frame("Handle Pill", {
        width: 44,
        height: 5,
        fill: colors.line,
        cornerRadius: 3,
      }, []),
    ]),
    ...sheetChildren,
  ]),
]);
};

const browseSearchHeader = (placeholder, query) => frame("Browse Header", {
  width: "fill_container",
  layout: "vertical",
  gap: 14,
}, [
  frame("Search", {
    width: "fill_container",
    height: 52,
    fill: colors.card,
    cornerRadius: 20,
    padding: [0, 16, 0, 16],
    justifyContent: "center",
  }, [
    text(query || placeholder, {
      size: 15,
      weight: query ? "700" : "500",
      fill: query ? colors.text : colors.textMuted,
    }),
  ]),
  frame("Categories", {
    width: "fill_container",
    layout: "horizontal",
    gap: 8,
  }, [
    pill("All", { active: !query }),
    pill("Tools"),
    pill("Kitchen"),
    pill("Garden"),
  ]),
]);

const welcome = () => buildScreen("Welcome", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    photo("Welcome Hero", "img_welcome_hero", 272, "warm editorial mobile app hero showing neighbors sharing a ladder and drill on a sunny porch", [
      pill("Guest browsing", { active: true, fill: colors.card, textFill: colors.text }),
      frame("Overlay Copy", { width: "fill_container", layout: "vertical", gap: 8 }, [
        text("Borrow before you commit.", { size: 31, weight: "700", fill: "#ffffff", lineHeight: 37 }),
        text("See what your block already has, then sign in only when you want to lend or borrow.", { size: 15, weight: "600", fill: "#f5f5f5", lineHeight: 22 }),
      ]),
    ]),
    headerBlock("Neighborhood lending", "Useful things are closer than you think.", "Start with the feed. Join when you are ready to ask, lend, or build your trust profile.", { titleSize: 34 }),
    frame("Stats", { width: "fill_container", layout: "horizontal", gap: 10 }, [
      statPill("Neighbors nearby", "148"),
      statPill("Active loans this week", "23", "good"),
    ]),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Sign Up"),
    outlineButton("Log In"),
  ]),
], {
  background: colors.bg,
  wrapperPadding: [16, 20, 24, 20],
});

const phoneEntry = (mode) => {
  const signup = mode === "signup";
  return buildScreen(signup ? "Phone Entry – Sign Up" : "Phone Entry – Log In", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 22 }, [
      frame("Back Row", { width: "fill_container", height: 28, fill: "#00000000" }, [
        text("Back", { size: 14, weight: "700", fill: colors.textSoft, width: null }),
      ]),
      headerBlock(signup ? "Create account" : "Welcome back", signup ? "Start with your phone number." : "Pick up where you left off.", signup
        ? "We’ll text a six-digit code. No passwords, no extra setup."
        : "Use the same number you used before and we’ll send a quick code."),
      field("Phone number", signup ? "(555) 219-1028" : "(555) 219-1028"),
      text(signup ? "We only use your number for verification and request updates." : "We’ll send a fresh code to verify this is really you.", { size: 13, weight: "600", fill: colors.textMuted }),
    ]),
    frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
      button("Send Code"),
      text(signup ? "Already have an account? Log in instead." : "Need a new account? Start with Sign Up.", { size: 13, weight: "600", fill: colors.textMuted, align: "center" }),
    ]),
  ], {
    background: colors.page,
  });
};

const otpScreen = (state) => {
  if (state === "verified") {
    return buildScreen("OTP Verification – Verified", [
      frame("Fill", {
        width: "fill_container",
        layout: "vertical",
        gap: 16,
        padding: [56, 0, 0, 0],
      }, [
        frame("Illustration Wrap", {
          width: "fill_container",
          layout: "vertical",
          alignItems: "center",
          gap: 20,
          padding: [40, 0, 0, 0],
        }, [
          photo("Verified Illustration", "img_otp_verified", 216, "friendly editorial illustration of a person holding a phone with a green verification check on soft blue background"),
        ]),
      ]),
      card("Verified Sheet", [
        headerBlock("Verified", "You’re in.", "Your number is confirmed. Next we’ll set your display name and your home block."),
        button("Continue"),
      ], { fill: colors.page, gap: 18, padding: [20, 20, 20, 20] }),
    ], {
      background: colors.pageMuted,
      wrapperPadding: [0, 20, 20, 20],
      wrapperGap: 0,
      contentJustify: "space_between",
    });
  }
  const error = state === "error";
  return buildScreen(error ? "OTP Verification – Error" : "OTP Verification – Default", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 20 }, [
      frame("Back Row", { width: "fill_container", height: 28, fill: "#00000000" }, [
        text("Back", { size: 14, weight: "700", fill: colors.textSoft, width: null }),
      ]),
      headerBlock("SMS code", "Enter the six-digit code.", "We sent it to (555) 219-1028. Edit number if this is the wrong phone.", { titleSize: 31 }),
      text("Edit number", { size: 14, weight: "700", fill: colors.greenDark }),
      otpRow(error ? "error" : "default"),
      ...(error ? [
        text("That code didn’t match — try again.", { size: 13, weight: "700", fill: colors.red }),
        text("2 attempts remaining", { size: 12, weight: "600", fill: colors.textMuted }),
      ] : []),
      frame("Resend", { width: "fill_container", layout: "horizontal", gap: 8 }, [
        text("Resend code in 24s", { size: 13, weight: "600", fill: colors.textMuted, width: null }),
      ]),
    ]),
    frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
      button("Continue", { primary: false, fill: error ? colors.black : colors.black, textFill: "#ffffff" }),
      text("Codes auto-fill when available.", { size: 13, weight: "600", fill: colors.textMuted, align: "center" }),
    ]),
  ], { background: colors.page });
};

const displayNamePhoto = () => buildScreen("Display Name & Photo", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
    headerBlock("Profile setup", "Make yourself recognizable.", "Neighbors only need your first name and a clear photo to trust a request."),
    frame("Avatar Stage", {
      width: "fill_container",
      alignItems: "center",
      layout: "vertical",
      gap: 12,
      padding: [8, 0, 0, 0],
    }, [
      circle("Avatar", 112, colors.sand),
      outlineButton("Add Photo"),
    ]),
    field("First name", "Maya"),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Continue"),
    text("You can change this later from Profile.", { size: 13, weight: "600", fill: colors.textMuted, align: "center" }),
  ]),
], { background: colors.page });

const neighborhoodSetup = () => buildScreen("Neighborhood Setup", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
    headerBlock("Location", "Set your home block.", "We use this to keep discovery close and neighborly. Your full address never shows on public screens."),
    field("Home address", "1143 W Palmer St"),
    photo("Map Preview", "img_map_preview", 220, "minimal mobile map preview of a residential neighborhood with a highlighted home radius"),
    text("Your neighborhood radius: about 1 mile", { size: 13, weight: "700", fill: colors.greenDark }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Confirm Neighborhood"),
    text("We couldn’t find that address — try adding a city or zip code.", { size: 13, weight: "600", fill: colors.textMuted }),
  ]),
], { background: colors.page });

const cameraViewfinder = () => buildScreen("Camera – Viewfinder", [
  photo("Camera View", "img_camera_view", 520, "photo-real mobile camera viewfinder aimed at a cordless drill on a wooden workbench in daylight", [
    frame("Top Labels", { width: "fill_container", layout: "horizontal", justifyContent: "space_between", alignItems: "center" }, [
      pill("AI item capture", { active: true, fill: colors.card, textFill: colors.text }),
      pill("Flash off"),
    ]),
    frame("Bottom Labels", { width: "fill_container", layout: "vertical", gap: 12 }, [
      headerBlock(null, "Center the item in frame.", "Include the whole object and any accessories you plan to lend.", { titleSize: 28 }),
    ]),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 14 }, [
    splitPair(
      infoTile("Tip", "Avoid cluttered backgrounds", colors.cardWarm),
      infoTile("Best light", "Bright window or daylight", colors.blueSoft),
    ),
    button("Capture Photo"),
  ]),
], { background: colors.black, wrapperFill: colors.black, wrapperPadding: [12, 20, 24, 20], bottomTab: undefined });

const aiIdentifying = () => buildScreen("AI – Identifying", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 22,
    padding: [84, 0, 0, 0],
  }, [
    photo("AI Preview", "img_ai_identifying", 220, "isolated cordless drill photo on clean neutral background, catalog style"),
    headerBlock("AI assist", "Identifying your item…", "We’re pulling category, condition cues, and a first-pass borrowability score.", { titleSize: 31 }),
    frame("Progress", {
      width: "fill_container",
      height: 10,
      fill: colors.line,
      cornerRadius: 8,
      padding: [0, 0, 0, 0],
    }, [
      frame("Progress Fill", {
        width: 250,
        height: "fill_container",
        fill: colors.green,
        cornerRadius: 8,
      }, []),
    ]),
  ]),
], {
  background: colors.page,
  wrapperPadding: [16, 20, 24, 20],
  wrapperGap: 0,
  contentJustify: "center",
});

const lowConfidencePrompt = () => buildScreen("Low Confidence Prompt", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
    photo("Candidate Photo", "img_low_confidence", 144, "photo of a compact pressure washer on a porch with hose and wand"),
    headerBlock("Needs a quick check", "We’re not fully certain what this is.", "Choose the closest match so the listing starts with the right category and safety notes."),
    card("Choices", [
      listRow("Pressure washer", "Likely match · includes wand + hose", "Best match", "good"),
      listRow("Leaf blower", "Similar form, missing hose", "Possible"),
      listRow("Something else", "Write the name yourself", "Manual"),
    ], { gap: 10, padding: [0, 0, 0, 0], fill: "#00000000" }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Use Selected Match"),
    outlineButton("Edit Manually"),
  ]),
], { background: colors.page });

const aiDraftListing = () => buildScreen("AI Draft Listing", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
    photo("Draft Item", "img_ai_draft", 160, "clean product photo of a pressure washer on neutral plaster wall, editorial marketplace style"),
    headerBlock("AI draft", "Pressure washer, ready to review.", "We filled the basics from the photo. Tune anything that feels off before you publish."),
    card("Draft Fields", [
      field("Title", "Ryobi pressure washer"),
      field("Category", "Tools"),
      field("Condition", "Good — normal wear"),
    ], { fill: "#00000000", padding: [0, 0, 0, 0], gap: 14 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Review Details"),
  ]),
], { background: colors.page });

const borrowabilityScore = () => buildScreen("Borrowability Score", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
    headerBlock("Listing quality", "Borrowability score: 92", "A stronger listing gets faster requests and fewer clarifying messages."),
    frame("Hero Score", {
      width: "fill_container",
      height: 180,
      fill: colors.greenSoft,
      cornerRadius: 30,
      alignItems: "center",
      justifyContent: "center",
      layout: "vertical",
      gap: 10,
    }, [
      text("92", { size: 56, weight: "700", align: "center", width: null, fill: colors.greenDark }),
      text("Excellent readiness", { size: 16, weight: "700", align: "center", width: null, fill: colors.greenDark }),
    ]),
    splitPair(statPill("Photos", "Clear and complete", "good"), statPill("Condition notes", "Specific", "good")),
    splitPair(statPill("Pickup details", "Visible", "good"), statPill("Trust signals", "1 more review helps")),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Continue to Publish"),
    outlineButton("Improve Listing"),
  ]),
], { background: colors.page });

const reviewEditListing = () => buildScreen("Review & Edit Listing", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
    headerBlock("Review listing", "Give neighbors the useful details.", "Good listings answer the first three questions: what is it, what shape is it in, and how easy is pickup."),
    photo("Listing Photo", "img_review_edit", 160, "pressure washer product photo against a warm neutral backdrop"),
    card("Fields", [
      field("Title", "Ryobi pressure washer"),
      field("Description", "Compact electric washer with hose, wand, and two spray tips."),
      field("Pickup notes", "Porch pickup after 6 pm"),
    ], { fill: "#00000000", padding: [0, 0, 0, 0], gap: 14 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Publish Item"),
    outlineButton("Save Draft"),
  ]),
], { background: colors.page });

const publishSuccess = () => buildScreen("Publish Success", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Success Illustration", "img_publish_success", 220, "minimal editorial illustration of a listed household item card with green confirmation check and neighbor avatars"),
    headerBlock("Live now", "Your item is ready for the block.", "Neighbors can browse it immediately. You’ll only get interrupted when a real request comes in.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("View My Items"),
    text("You’re all set — the listing is live.", { size: 14, weight: "700", fill: colors.greenDark, align: "center" }),
  ]),
], { background: colors.page });

const myItemsPopulated = () => buildScreen("My Items – Populated", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
    headerBlock("My items", "What your neighbors can borrow.", "Keep listings current, pause anything that is already in use, and watch quality before requests arrive.", { titleSize: 31 }),
    splitPair(statPill("Live items", "8", "good"), statPill("Avg score", "89")),
  ]),
  frame("List", { width: "fill_container", layout: "vertical", gap: 10 }, [
    listRow("Pressure washer", "Borrowability 92 · Tool", "Live", "good"),
    listRow("Extendable ladder", "Borrowability 88 · Outdoor", "On loan"),
    listRow("Fondue set", "Borrowability 79 · Kitchen", "Paused"),
  ]),
], { background: colors.pageMuted, bottomTab: "items", contentJustify: "start" });

const myItemsEmpty = () => buildScreen("My Items – Empty", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
    headerBlock("My items", "Nothing listed yet.", "Start with one useful thing you are comfortable lending and the app will help shape the details.", { titleSize: 31 }),
    photo("Empty Items Illustration", "img_items_empty", 220, "simple editorial illustration of empty shelf with one green add button, friendly and minimal"),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("List Your First Item"),
    text("Good first listings are specific, tidy, and easy to pick up.", { size: 13, weight: "600", fill: colors.textMuted, align: "center" }),
  ]),
], { background: colors.pageMuted, bottomTab: "items" });

const editItem = () => buildScreen("Edit Item", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
    headerBlock("Edit item", "Tune the listing, not the trust.", "Keep condition, pickup notes, and availability current so neighbors know what to expect."),
    photo("Edit Photo", "img_edit_item", 156, "folding ladder product photo leaning against a garage wall"),
    field("Title", "Extendable ladder"),
    field("Condition", "Very good — a few paint marks"),
    field("Availability", "Weeknights after 5 pm"),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Save Changes"),
    outlineButton("Delete Item"),
  ]),
], { background: colors.page });

const deleteConfirmation = () => buildOverlayScreen("Delete Confirmation", [
  headerBlock("Delete item", "Remove this listing?", "Existing loan history stays in activity, but neighbors won’t be able to request this item anymore.", { titleSize: 28 }),
  requestSummaryCard("Extendable ladder", "Used for small roof jobs", "Last borrowed by Jalen", "Returned in good condition"),
  button("Delete Item", { primary: true, fill: colors.red, textFill: "#ffffff" }),
  outlineButton("Cancel"),
], { sheetHeight: 500, sheetGap: 14 });

const browseFeed = (variant = "default") => {
  if (variant === "empty") {
    return buildScreen("Browse Feed – Empty", [
      browseSearchHeader("Search your neighborhood", ""),
      frame("Center", {
        width: "fill_container",
        layout: "vertical",
        alignItems: "center",
        gap: 18,
        padding: [40, 0, 0, 0],
      }, [
        photo("Empty Browse Illustration", "img_browse_empty", 180, "simple editorial illustration of a quiet neighborhood street with empty item cards and a subtle add button"),
        headerBlock("No nearby items", "Nothing listed nearby yet.", "You can still search again later, or be the first neighbor to list something useful.", { titleSize: 29 }),
      ]),
      frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
        button("List Your First Item"),
      ]),
    ], { background: colors.bg, bottomTab: "browse" });
  }
  if (variant === "filtered") {
    return buildScreen("Browse Feed – Category Filtered", [
      frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
        frame("Search", {
          width: "fill_container",
          height: 52,
          fill: colors.card,
          cornerRadius: 20,
          padding: [0, 16, 0, 16],
          justifyContent: "center",
        }, [text("Search your neighborhood", { size: 15, weight: "500", fill: colors.textMuted })]),
        frame("Categories", { width: "fill_container", layout: "horizontal", gap: 8 }, [
          pill("All"),
          pill("Tools", { active: true }),
          pill("Kitchen"),
          pill("Garden"),
        ]),
      ]),
      frame("List", { width: "fill_container", layout: "vertical", gap: 12 }, [
        itemCard({
          imageId: "img_filtered_1",
          prompt: "editorial photo of a cordless drill with battery and bit set on oak table",
          title: "Cordless drill kit",
          owner: "Sam",
          meta: "2 batteries · case included",
          distance: "0.4 mi",
          score: "94",
        }),
        itemCard({
          imageId: "img_filtered_2",
          prompt: "editorial photo of a compact pressure washer with hose on patio tiles",
          title: "Pressure washer",
          owner: "Mina",
          meta: "Compact electric washer",
          distance: "0.8 mi",
          score: "90",
        }),
      ]),
    ], { background: colors.bg, bottomTab: "browse", contentJustify: "start" });
  }
  return buildScreen("Browse Feed – With Items", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
      headerBlock("Neighborhood feed", "Borrow what is already nearby.", "Browse freely, save mental energy, and only sign in when you are ready to request.", { titleSize: 32 }),
      browseSearchHeader("Search your neighborhood", ""),
    ]),
    frame("List", { width: "fill_container", layout: "vertical", gap: 12 }, [
      itemCard({
        imageId: "img_browse_1",
        prompt: "warm editorial product photo of a red cordless drill and accessories on linen backdrop",
        title: "Cordless drill kit",
        owner: "Ari",
        meta: "Great for quick home projects",
        distance: "2 streets away",
        score: "96",
      }),
      itemCard({
        imageId: "img_browse_2",
        prompt: "warm editorial photo of a yellow garden hose neatly coiled beside terracotta pot",
        title: "Garden hose + sprayer",
        owner: "Lena",
        meta: "50 ft with adjustable nozzle",
        distance: "0.3 mi",
        score: "89",
      }),
    ]),
  ], { background: colors.bg, bottomTab: "browse", contentJustify: "start" });
};

const searchResults = (empty = false) => {
  if (empty) {
    return buildScreen("Search – No Results", [
      frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
        frame("Search", {
          width: "fill_container",
          height: 52,
          fill: colors.card,
          cornerRadius: 20,
          padding: [0, 16, 0, 16],
          justifyContent: "center",
        }, [text("pizza oven", { size: 15, weight: "700" })]),
      ]),
      frame("Center", {
        width: "fill_container",
        layout: "vertical",
        alignItems: "center",
        gap: 18,
        padding: [40, 0, 0, 0],
      }, [
        photo("No Results Illustration", "img_search_empty", 220, "minimal editorial illustration of magnifying glass over empty marketplace cards"),
        headerBlock("Search", "No matches nearby.", "Try a broader term, check spelling, or browse nearby categories instead.", { titleSize: 29 }),
        metaRow(["Try “oven”", "Kitchen", "Outdoor"]),
      ]),
    ], { background: colors.bg, bottomTab: "browse" });
  }
  return buildScreen("Search Results", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 14 }, [
      frame("Search", {
        width: "fill_container",
        height: 52,
        fill: colors.card,
        cornerRadius: 20,
        padding: [0, 16, 0, 16],
        justifyContent: "center",
      }, [text("ladder", { size: 15, weight: "700" })]),
      frame("Recent", { width: "fill_container", layout: "horizontal", gap: 8 }, [
        pill("Recent: step stool"),
        pill("Near you"),
      ]),
    ]),
    frame("List", { width: "fill_container", layout: "vertical", gap: 12 }, [
      itemCard({
        imageId: "img_search_1",
        prompt: "editorial product photo of an aluminum ladder near a white garage",
        title: "Extendable ladder",
        owner: "Noah",
        meta: "12 ft reach · indoor or outdoor",
        distance: "0.5 mi",
        score: "91",
      }),
      itemCard({
        imageId: "img_search_2",
        prompt: "editorial product photo of a folding step ladder in a clean kitchen",
        title: "Step ladder",
        owner: "Tessa",
        meta: "Lightweight 3-step",
        distance: "0.7 mi",
        score: "87",
      }),
    ]),
  ], { background: colors.bg, bottomTab: "browse", contentJustify: "start" });
};

const itemDetail = (unavailable = false) => buildScreen(unavailable ? "Item Detail – Unavailable" : "Item Detail", [
  photo("Hero Image", unavailable ? "img_item_detail_unavailable" : "img_item_detail", 270, unavailable
    ? "editorial product photo of a folding ladder leaning on shiplap wall"
    : "editorial product photo of a cordless drill kit on a warm wood workbench", [
    frame("Top Meta", { width: "fill_container", layout: "horizontal", justifyContent: "space_between", alignItems: "center" }, [
      pill(unavailable ? "Unavailable" : "Available now", {
        active: true,
        fill: unavailable ? colors.redSoft : colors.card,
        textFill: unavailable ? colors.red : colors.text,
      }),
      pill("0.4 mi away"),
    ]),
    text(unavailable ? "Extendable ladder" : "Cordless drill kit", { size: 31, weight: "700", fill: "#ffffff", lineHeight: 36 }),
  ]),
  frame("Body", { width: "fill_container", layout: "vertical", gap: 14 }, [
    text(unavailable ? "Stable ladder for gutter and garage jobs." : "Battery drill with charger, bits, and carrying case. Great for shelves, curtain rods, and quick fixes.", { size: 15, weight: "500", fill: colors.textSoft, lineHeight: 22 }),
    splitPair(infoTile("Condition", unavailable ? "Very good" : "Excellent"), infoTile("Borrowability", unavailable ? "88" : "96", colors.greenSoft)),
    card("Lender", [
      frame("Owner", { width: "fill_container", layout: "horizontal", gap: 12, alignItems: "center" }, [
        circle("Avatar", 52, colors.sand),
        frame("Copy", { width: "fill_container", layout: "vertical", gap: 4 }, [
          text(unavailable ? "Noah from Roscoe Village" : "Ari from Logan Square", { size: 17, weight: "700" }),
          text(unavailable ? "23 completed loans · Member since 2023" : "31 completed loans · Member since 2022", { size: 13, weight: "600", fill: colors.textSoft }),
          text(unavailable ? "4.8 stars from neighbors" : "4.9 stars from neighbors", { size: 13, weight: "700", fill: colors.greenDark }),
        ]),
      ]),
    ]),
    splitPair(statPill("What helps", unavailable ? "Clear condition notes" : "Full accessory set", "good"), statPill("Pickup", unavailable ? "Porch, evenings" : "Front porch, weekends")),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button(unavailable ? "Currently Unavailable" : "Request to Borrow", {
      primary: !unavailable,
      fill: unavailable ? colors.line : colors.green,
      textFill: unavailable ? colors.textSoft : "#ffffff",
    }),
    ...(unavailable ? [text("This item is on loan right now. You can still review the details and come back later.", { size: 13, weight: "600", fill: colors.textMuted, align: "center" })] : []),
  ]),
], {
  background: colors.page,
  wrapperPadding: [0, 20, 24, 20],
  wrapperGap: 18,
  contentJustify: "start",
});

const authGate = () => buildOverlayScreen("Auth Gate – Bottom Sheet", [
  headerBlock("Sign in when you’re ready", "Requests need a real neighbor behind them.", "Browse stays open to guests. Borrowing, lending, and ratings ask you to verify who you are.", { titleSize: 28 }),
  splitPair(infoTile("Still public", "Browse", colors.cardWarm), infoTile("Needs sign-in", "Requests", colors.blueSoft)),
  button("Continue with Phone"),
  outlineButton("Not now"),
], { sheetHeight: 454 });

const borrowRequestModal = () => buildOverlayScreen("Borrow Request Modal", [
  requestSummaryCard("Borrow request", "Cordless drill kit", "Ari · 0.4 mi away", "Requested pickup: Sat after 11 am"),
  field("Message to Ari", "Hi — I need this for a few curtain rods this weekend."),
  splitPair(infoTile("Pickup", "Sat, Mar 8"), infoTile("Return", "Sun evening")),
  button("Send Request"),
  outlineButton("Cancel"),
], { sheetHeight: 562 });

const requestSent = () => buildScreen("Request Sent", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Request Sent Illustration", "img_request_sent", 220, "editorial illustration of a borrow request card flying to a neighbor with green confirmation"),
    headerBlock("Sent", "You’re all set.", "Ari will reply when they have a moment. We’ll keep the tone calm and clear on both sides.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("View Requests"),
    text("You’re all set — pick it up whenever works for you.", { size: 14, weight: "700", fill: colors.greenDark, align: "center" }),
  ]),
], { background: colors.page });

const incomingRequest = () => buildScreen("Incoming Request", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Requests", "A neighbor wants to borrow this.", "Review the timing, trust signals, and pickup fit before you decide.", { titleSize: 31 }),
    requestSummaryCard("Cordless drill kit", "Borrow request from Maya", "Maya from Logan Square", "Pickup requested Sat after 11 am"),
    splitPair(statPill("Borrower rating", "4.8 / 5", "good"), statPill("Completed borrows", "12")),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("View Borrower Profile", { primary: false, fill: colors.cardWarm }),
    splitPair(button("Approve"), button("Decline", { fill: colors.red, textFill: "#ffffff" })),
  ]),
], { background: colors.page, contentJustify: "space_between" });

const borrowerProfile = (empty = false) => buildScreen(empty ? "Borrower Profile – No Ratings" : "Borrower Profile", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    profileCard({
      name: "Maya Rhodes",
      subtitle: "Logan Square · usually picks up by bike",
      trust: empty ? "New borrower — first request pending" : "4.8 stars from 12 completed borrows",
      since: "2024",
      loans: empty ? "0" : "12",
    }),
    splitPair(infoTile("On-time returns", empty ? "—" : "100%"), infoTile("Typical use", "Home projects", colors.blueSoft)),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    ...(empty ? [card("No Reviews", [
      text("No ratings yet", { size: 18, weight: "700" }),
      text("This would be Maya’s first completed borrow on Focker.", { size: 14, weight: "500", fill: colors.textSoft }),
    ], { fill: colors.cardWarm })] : [
      reviewCard("Super communicative and returned it wiped down.", "Ari · lent a shop vac"),
      reviewCard("Picked up exactly on time and brought it back with the battery charged.", "Lena · lent a drill"),
    ]),
    outlineButton("Return to Request"),
  ]),
], { background: colors.pageMuted, contentJustify: "start" });

const declineReason = () => buildOverlayScreen("Decline with Reason", [
  headerBlock("Decline request", "Help them understand why.", "A short reason keeps the interaction neighborly and reduces awkward follow-up messages.", { titleSize: 28 }),
  field("Reason", "I’m using it this weekend and can’t do pickup before Monday."),
  button("Send Decline", { primary: true, fill: colors.red, textFill: "#ffffff" }),
  outlineButton("Cancel"),
], { sheetHeight: 448 });

const approvalConfirmation = () => buildScreen("Approval Confirmation", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Approval Illustration", "img_approval", 220, "editorial illustration of two neighbors confirming a borrow handoff with green checkmark"),
    headerBlock("Approved", "They’re all set to borrow it.", "Now the flow shifts to a simple, photo-backed handoff so both sides feel protected.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Start Checkout Plan"),
    text("Request approved — the next step is a quick handoff check.", { size: 14, weight: "700", fill: colors.greenDark, align: "center" }),
  ]),
], { background: colors.page });

const completeCheckoutPrompt = () => buildScreen("Complete Checkout Prompt", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Checkout", "Capture the item at handoff.", "One clear photo protects both neighbors and automatically marks the item as out on loan.", { titleSize: 31 }),
    requestSummaryCard("Cordless drill kit", "Borrower: Maya", "Pickup today", "Take the photo together if possible"),
    splitPair(infoTile("What to include", "Item + accessories"), infoTile("What happens next", "Loan becomes active", colors.blueSoft)),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Open Camera"),
    outlineButton("Maybe Later"),
  ]),
], { background: colors.page });

const photoCheckout = () => buildScreen("Photo – Checkout", [
  photo("Checkout Camera", "img_checkout_camera", 500, "photo-real mobile camera view of a cordless drill and case on a porch ready for borrower pickup", [
    frame("Top Labels", { width: "fill_container", layout: "horizontal", justifyContent: "space_between", alignItems: "center" }, [
      pill("Checkout proof", { active: true, fill: colors.card, textFill: colors.text }),
      pill("Good light"),
    ]),
    frame("Bottom Copy", { width: "fill_container", layout: "vertical", gap: 8 }, [
      text("Capture the item and accessories together.", { size: 28, weight: "700", fill: "#ffffff", lineHeight: 34 }),
      text("This photo will attach to the active loan.", { size: 15, weight: "600", fill: "#f4f4f4" }),
    ]),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    splitPair(infoTile("Borrower", "Maya"), infoTile("Pickup", "Today, 11:30 am", colors.blueSoft)),
    button("Use This Photo"),
  ]),
], { background: colors.black, wrapperFill: colors.black, wrapperPadding: [12, 20, 24, 20] });

const checkoutConfirmation = () => buildScreen("Checkout Confirmation", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Checkout Illustration", "img_checkout_confirmation", 220, "editorial illustration of active loan card with item photo, borrower avatar, and green status marker"),
    headerBlock("Checked out", "The loan is now active.", "You can track it from Requests and lending activity without any extra admin work.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("View Loan"),
    text("Photo saved — this item now shows as out on loan.", { size: 14, weight: "700", fill: colors.greenDark, align: "center" }),
  ]),
], { background: colors.page });

const completeReturnPrompt = () => buildScreen("Complete Return Prompt", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Return", "Capture the item when it comes back.", "A quick return photo closes the loop and makes any issues easier to document respectfully.", { titleSize: 31 }),
    requestSummaryCard("Cordless drill kit", "Borrower: Maya", "Due tonight", "Return photo takes under 20 seconds"),
    splitPair(infoTile("Needed", "Item + accessories"), infoTile("After photo", "Assess condition", colors.blueSoft)),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Open Return Camera"),
    outlineButton("Maybe Later"),
  ]),
], { background: colors.page });

const photoReturn = () => buildScreen("Photo – Return", [
  photo("Return Camera", "img_return_camera", 500, "photo-real mobile camera view of returned cordless drill kit on porch after use", [
    frame("Top Labels", { width: "fill_container", layout: "horizontal", justifyContent: "space_between", alignItems: "center" }, [
      pill("Return proof", { active: true, fill: colors.card, textFill: colors.text }),
      pill("Include all pieces"),
    ]),
    frame("Bottom Copy", { width: "fill_container", layout: "vertical", gap: 8 }, [
      text("Get the item and any accessories in one frame.", { size: 28, weight: "700", fill: "#ffffff", lineHeight: 34 }),
      text("You’ll assess condition right after this step.", { size: 15, weight: "600", fill: "#f4f4f4" }),
    ]),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    splitPair(infoTile("Borrower", "Maya"), infoTile("Due", "Tonight", colors.blueSoft)),
    button("Use This Photo"),
  ]),
], { background: colors.black, wrapperFill: colors.black, wrapperPadding: [12, 20, 24, 20] });

const conditionAssessment = () => buildScreen("Condition Assessment", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Condition", "How did it come back?", "Choose the closest match and add notes only if something needs follow-up.", { titleSize: 31 }),
    listRow("Everything looks good", "Normal wear, all accessories returned", "Recommended", "good"),
    listRow("Minor issue to note", "Scuff, missing bit, or cleanup needed", "Review"),
    listRow("Damage or missing part", "Needs follow-up with the borrower", "Flag", "bad"),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Continue"),
    outlineButton("Back to Photo"),
  ]),
], { background: colors.page });

const returnGood = () => buildScreen("Return – Good Condition", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Return Good Illustration", "img_return_good", 220, "editorial illustration of returned tool card with green check and happy neighbor handoff"),
    headerBlock("Returned", "Everything came back in good shape.", "The loan is closed. If you want, you can leave a quick rating while the interaction is fresh.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Rate Borrower"),
    outlineButton("Skip for Now"),
  ]),
], { background: colors.page });

const returnIssue = () => buildScreen("Return – Issue Flagged", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Issue flagged", "Document what needs attention.", "Stay factual. The goal is a clear record, not a dramatic one.", { titleSize: 31 }),
    photo("Issue Photo", "img_return_issue", 220, "editorial close-up photo of borrowed ladder with small dent and scuffed rung"),
    field("What happened?", "One spray tip is missing and the hose has a new scuff."),
    field("Suggested next step", "Ask borrower about the missing piece"),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Save Issue Report", { fill: colors.red, textFill: "#ffffff" }),
    outlineButton("Actually, Everything Is Fine"),
  ]),
], { background: colors.page });

const myBorrowsActive = (empty = false) => {
  if (empty) {
    return buildScreen("My Borrows – Empty", [
      frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
        headerBlock("Requests", "No active borrows yet.", "Your current and upcoming loans will land here once a neighbor approves them.", { titleSize: 31 }),
        photo("Borrows Empty Illustration", "img_borrows_empty", 220, "simple editorial illustration of empty request inbox with one neighborhood browse card"),
      ]),
      frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
        button("Browse Nearby Items"),
      ]),
    ], { background: colors.pageMuted, bottomTab: "requests" });
  }
  return buildScreen("My Borrows – Active", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
      headerBlock("Requests", "Your active borrows.", "Track pickups, returns, and the small details that keep handoffs smooth.", { titleSize: 31 }),
      splitPair(statPill("Active", "2", "good"), statPill("Due this week", "1")),
    ]),
    frame("List", { width: "fill_container", layout: "vertical", gap: 10 }, [
      listRow("Cordless drill kit", "Borrowed from Ari · due Sunday", "Active", "good"),
      listRow("Fondue set", "Borrowed from Lena · pickup tomorrow", "Upcoming"),
    ]),
  ], { background: colors.pageMuted, bottomTab: "requests", contentJustify: "start" });
};

const borrowDetail = () => buildScreen("Borrow Detail", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Borrow detail", "Cordless drill kit", "Everything you need for this loan without digging through messages.", { titleSize: 31 }),
    splitPair(infoTile("Lender", "Ari"), infoTile("Return by", "Sun evening", colors.blueSoft)),
    card("Status", [
      text("Active loan", { size: 18, weight: "700" }),
      text("Checked out with photo on Sat, Mar 8 at 11:31 am.", { size: 14, weight: "500", fill: colors.textSoft }),
    ]),
    card("Pickup notes", [
      text("Front porch bin by the stairs. Charger is inside the case.", { size: 15, weight: "500", lineHeight: 22 }),
    ], { fill: colors.cardWarm }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Start Return"),
    outlineButton("Message Lender"),
  ]),
], { background: colors.pageMuted, bottomTab: "requests", contentJustify: "space_between" });

const lendingActivity = (empty = false) => {
  if (empty) {
    return buildScreen("Lending Activity – Empty", [
      frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
        headerBlock("Requests", "No lending activity yet.", "Once neighbors start borrowing your items, handoffs and returns will appear here.", { titleSize: 31 }),
        photo("Lending Empty Illustration", "img_lending_empty", 220, "simple editorial illustration of quiet inbox with listed item card and add listing cue"),
      ]),
      frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
        button("List an Item"),
      ]),
    ], { background: colors.pageMuted, bottomTab: "requests" });
  }
  return buildScreen("Lending Activity – Active", [
    frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
      headerBlock("Requests", "Items currently out on loan.", "Stay on top of approvals, active loans, and upcoming returns without message sprawl.", { titleSize: 31 }),
      splitPair(statPill("Out now", "1", "good"), statPill("Pending", "2")),
    ]),
    frame("List", { width: "fill_container", layout: "vertical", gap: 10 }, [
      listRow("Extendable ladder", "Borrowed by Maya · due Tuesday", "Out on loan", "good"),
      listRow("Cordless drill kit", "Request from Jonah · waiting on you", "Pending"),
    ]),
  ], { background: colors.pageMuted, bottomTab: "requests", contentJustify: "start" });
};

const loanDetail = () => buildScreen("Loan Detail", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 16 }, [
    headerBlock("Loan detail", "Extendable ladder", "The full story of this loan, from approval to return.", { titleSize: 31 }),
    splitPair(infoTile("Borrower", "Maya"), infoTile("Due back", "Tue, Mar 11", colors.blueSoft)),
    card("Timeline", [
      listRow("Approved", "Fri at 6:10 pm", "Done", "good"),
      listRow("Checked out with photo", "Sat at 11:31 am", "Done", "good"),
      listRow("Awaiting return", "Borrower reminded yesterday", "Active"),
    ], { fill: "#00000000", padding: [0, 0, 0, 0], gap: 10 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Mark Return Flow"),
    outlineButton("View Borrower"),
  ]),
], { background: colors.pageMuted, bottomTab: "requests", contentJustify: "space_between" });

const rateNeighbor = (type) => buildScreen(type === "borrower" ? "Rate Borrower" : "Rate Lender", [
  frame("Top", { width: "fill_container", layout: "vertical", gap: 18 }, [
    headerBlock(type === "borrower" ? "Trust" : "Trust", type === "borrower" ? "How was Maya as a borrower?" : "How was Ari as a lender?", "A quick rating helps the next neighbor decide with more confidence."),
    profileCard({
      name: type === "borrower" ? "Maya Rhodes" : "Ari Greene",
      subtitle: type === "borrower" ? "Borrowed your cordless drill kit" : "Lent you the cordless drill kit",
      trust: type === "borrower" ? "12 completed borrows" : "31 completed loans",
      since: type === "borrower" ? "2024" : "2022",
      loans: type === "borrower" ? "12" : "31",
    }),
    ratingStars(5),
    field("Quick note", type === "borrower"
      ? "Communicative, on time, and returned it wiped down."
      : "Pickup was easy and the item matched the listing exactly."),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Submit Rating"),
    outlineButton("Skip"),
  ]),
], { background: colors.page });

const ratingConfirmation = () => buildScreen("Rating Confirmation", [
  frame("Center", {
    width: "fill_container",
    layout: "vertical",
    alignItems: "center",
    gap: 18,
    padding: [56, 0, 0, 0],
  }, [
    photo("Rating Illustration", "img_rating_confirmation", 220, "editorial illustration of rating stars, neighbor avatar, and subtle green confirmation marker"),
    headerBlock("Thanks", "Your rating is live.", "That small bit of context makes the next borrow feel less like a gamble and more like a neighbor exchange.", { titleSize: 30 }),
  ]),
  frame("Bottom", { width: "fill_container", layout: "vertical", gap: 12 }, [
    button("Return to Browse"),
    text("Rating saved — trust looks better when it stays specific.", { size: 14, weight: "700", fill: colors.greenDark, align: "center" }),
  ]),
], { background: colors.page });

[
  welcome(),
  phoneEntry("signup"),
  phoneEntry("login"),
  otpScreen("default"),
  otpScreen("error"),
  otpScreen("verified"),
  displayNamePhoto(),
  neighborhoodSetup(),
  cameraViewfinder(),
  aiIdentifying(),
  lowConfidencePrompt(),
  aiDraftListing(),
  borrowabilityScore(),
  reviewEditListing(),
  publishSuccess(),
  myItemsPopulated(),
  myItemsEmpty(),
  editItem(),
  deleteConfirmation(),
  browseFeed("default"),
  browseFeed("empty"),
  browseFeed("filtered"),
  searchResults(false),
  searchResults(true),
  itemDetail(false),
  itemDetail(true),
  authGate(),
  borrowRequestModal(),
  requestSent(),
  incomingRequest(),
  borrowerProfile(false),
  borrowerProfile(true),
  declineReason(),
  approvalConfirmation(),
  completeCheckoutPrompt(),
  photoCheckout(),
  checkoutConfirmation(),
  completeReturnPrompt(),
  photoReturn(),
  conditionAssessment(),
  returnGood(),
  returnIssue(),
  myBorrowsActive(false),
  myBorrowsActive(true),
  borrowDetail(),
  lendingActivity(false),
  lendingActivity(true),
  loanDetail(),
  rateNeighbor("borrower"),
  rateNeighbor("lender"),
  ratingConfirmation(),
].forEach((screen) => topLevel.push(screen));

const document = {
  version: "2.8",
  children: topLevel,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(document, null, 2)}\n`);

console.log(`Wrote ${OUT}`);
console.log(`Top-level screens: ${topLevel.length}`);
console.log("Image targets:");
for (const target of imageTargets) {
  console.log(`${target.id}\t${target.name}\t${target.prompt}`);
}
