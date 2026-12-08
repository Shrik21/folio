import { parse, parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5";

/**
 * Active-content checks for uploaded HTML and SVG.
 * parse5 walks the tree the browser will build, including slash-separated
 * attributes (`<svg/onload=…>`) and decoded entities (`javascript&colon;`).
 */

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;
type ParentNode = DefaultTreeAdapterTypes.ParentNode;

const DROP_TAGS = new Set(["script", "iframe", "object", "embed", "base", "foreignobject"]);
const URL_ATTRS = new Set(["href", "src", "action", "formaction", "poster", "cite", "background", "data", "ping", "srcset"]);

const isElement = (node: Node): node is Element => "tagName" in node && "attrs" in node;

function eachElement(node: Node, visit: (element: Element) => void) {
  if (isElement(node)) {
    visit(node);
    if (node.tagName === "template" && "content" in node) eachElement(node.content, visit);
  }
  if ("childNodes" in node) for (const child of node.childNodes) eachElement(child, visit);
}

function attrValue(element: Element, name: string) {
  return element.attrs.find((attr) => attr.name.toLowerCase() === name && !("prefix" in attr && attr.prefix))?.value;
}

/** Removes whitespace and control characters so `java&#9;script:` cannot hide a scheme. */
export function compactUrl(value: string) {
  return value.replace(/[\u0000-\u0020\u007F\u2028\u2029]+/g, "");
}

/** HTML entities that can still be sitting in a CSS file (attributes are decoded by the parser). */
function decodeCssEntities(value: string) {
  return value
    .replace(/&colon;/gi, ":")
    .replace(/&#x([0-9a-f]+);?/gi, (raw, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : raw;
    })
    .replace(/&#(\d+);?/g, (raw, dec: string) => {
      const code = Number(dec);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : raw;
    });
}

/** The scheme, or null when the value is empty, a fragment, or a relative URL. */
export function urlScheme(value: string) {
  const compact = compactUrl(decodeCssEntities(value));
  if (!compact || compact.startsWith("#") || compact.startsWith("?") || compact.startsWith("/") || compact.startsWith(".")) return null;
  const match = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(compact);
  return match ? match[1].toLowerCase() : null;
}

function isSafeData(value: string, kind: "image" | "asset") {
  const compact = compactUrl(decodeCssEntities(value));
  if (kind === "image") return /^data:image\//i.test(compact);
  return /^data:(?:image|font)\//i.test(compact);
}

function urlProblem(value: string, data: "none" | "image" | "asset" = "none") {
  const scheme = urlScheme(value);
  if (!scheme || scheme === "http" || scheme === "https" || scheme === "mailto" || scheme === "tel") return null;
  if (scheme === "data" && data !== "none" && isSafeData(value, data)) return null;
  if (scheme === "javascript") return "a javascript: URL";
  if (scheme === "vbscript") return "a vbscript: URL";
  if (scheme === "data") return "a data: URL";
  return `a ${scheme}: URL`;
}

/** Keeps a data URI's comma intact. Base64 payloads do not contain commas. */
function srcsetUrls(value: string) {
  return [...value.matchAll(/(?:^|,)\s*((?:data:[^,\s]+,[^\s,]+)|[^\s,]+)/g)].map((match) => match[1]);
}

function urlsInCss(css: string) {
  return [...css.matchAll(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi)].map((match) => match[2]);
}

function embeddedHandler(value: string) {
  return /\/on[a-z]+\s*=/i.test(value);
}

function textOf(element: Element) {
  let text = "";
  const walk = (node: Node) => {
    if (node.nodeName === "#text" && "value" in node) text += node.value;
    if ("childNodes" in node) for (const child of node.childNodes) walk(child);
  };
  walk(element);
  return text;
}

function problemsInElement(element: Element) {
  const problems: string[] = [];
  const tag = element.tagName.toLowerCase();
  if (tag === "script") problems.push("a <script> tag");
  else if (tag === "iframe" || tag === "object" || tag === "embed") problems.push(`a <${tag}> tag`);
  else if (tag === "base") problems.push("a <base> tag");
  else if (tag === "foreignobject") problems.push("a <foreignObject> tag");
  else if (tag === "meta" && /^refresh$/i.test((attrValue(element, "http-equiv") || "").trim())) problems.push("a meta refresh");

  for (const attr of element.attrs) {
    const name = attr.name.toLowerCase();
    if (name.startsWith("on")) problems.push(`an inline event handler (${name})`);
    if (embeddedHandler(attr.value)) problems.push("an inline event handler");
    if (name === "srcdoc") problems.push("a srcdoc attribute");
    if (URL_ATTRS.has(name)) {
      const data = tag === "img" && (name === "src" || name === "srcset") ? "image" : "none";
      const parts = name === "srcset" ? srcsetUrls(attr.value) : [attr.value];
      for (const url of parts) {
        const problem = urlProblem(url, data);
        if (problem) problems.push(problem);
      }
    }
    if (name === "style") {
      if (/expression\s*\(/i.test(attr.value)) problems.push("a CSS expression()");
      for (const url of urlsInCss(attr.value)) {
        const problem = urlProblem(url, "asset");
        if (problem) problems.push(problem);
      }
    }
  }
  if (tag === "style") {
    const css = textOf(element);
    if (/expression\s*\(/i.test(css)) problems.push("a CSS expression()");
    for (const url of urlsInCss(css)) {
      const problem = urlProblem(url, "asset");
      if (problem) problems.push(problem);
    }
  }
  return problems;
}

function parseMarkup(text: string, kind: "html" | "svg") {
  return kind === "svg" ? parseFragment(text) : parse(text);
}

/** Plain-language problems in HTML or SVG. Empty when the file is inert. */
export function activeContentProblems(text: string, kind: "html" | "svg") {
  const found = new Set<string>();
  eachElement(parseMarkup(text, kind), (element) => {
    for (const problem of problemsInElement(element)) found.add(problem);
  });
  return [...found];
}

/** javascript:, vbscript:, and data:text URLs inside a stylesheet. */
export function activeContentInCss(css: string) {
  const found = new Set<string>();
  if (/expression\s*\(/i.test(css)) found.add("a CSS expression()");
  for (const url of urlsInCss(css)) {
    const problem = urlProblem(url, "asset");
    if (problem) found.add(problem);
  }
  return [...found];
}

function cleanCss(css: string) {
  return css
    .replace(/expression\s*\([^)]*\)/gi, "none")
    .replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi, (match, _quote, url: string) => (urlProblem(url, "asset") ? 'url("")' : match));
}

function setAttr(element: Element, name: string, value: string) {
  const existing = element.attrs.find((attr) => attr.name.toLowerCase() === name && !("prefix" in attr && attr.prefix));
  if (existing) existing.value = value;
  else element.attrs.push({ name, value });
}

function shouldDrop(element: Element) {
  const tag = element.tagName.toLowerCase();
  if (DROP_TAGS.has(tag)) return true;
  if (tag === "link" && /^script$/i.test((attrValue(element, "as") || "").trim())) return true;
  if (tag !== "meta") return false;
  const equiv = (attrValue(element, "http-equiv") || "").trim().toLowerCase();
  return equiv === "refresh" || equiv === "content-security-policy" || element.attrs.some((attr) => attr.name.toLowerCase() === "charset");
}

function cleanElement(element: Element) {
  element.attrs = element.attrs.filter((attr) => {
    const name = attr.name.toLowerCase();
    if (name.startsWith("on") || name === "srcdoc" || embeddedHandler(attr.value)) return false;
    return true;
  });
  const tag = element.tagName.toLowerCase();
  for (const attr of element.attrs) {
    const name = attr.name.toLowerCase();
    if (URL_ATTRS.has(name)) {
      const data = tag === "img" && (name === "src" || name === "srcset") ? "image" : "none";
      if (name === "srcset") {
        const urls = srcsetUrls(attr.value);
        if (urls.some((url) => urlProblem(url, data))) attr.value = urls.filter((url) => !urlProblem(url, data)).join(", ");
      } else if (urlProblem(attr.value, data)) attr.value = "#";
    }
    if (name === "style") attr.value = cleanCss(attr.value);
  }
  if (tag === "style") {
    for (const child of element.childNodes) {
      if (child.nodeName === "#text" && "value" in child) child.value = cleanCss(child.value);
    }
  }
  if (tag === "a") {
    const href = attrValue(element, "href") || "";
    const scheme = urlScheme(href);
    if (scheme === "http" || scheme === "https") {
      if (!attrValue(element, "target")) setAttr(element, "target", "_blank");
      if (!attrValue(element, "rel")) setAttr(element, "rel", "noopener noreferrer");
    }
  }
}

function cleanTree(root: ParentNode) {
  const drop: Element[] = [];
  eachElement(root, (element) => {
    if (shouldDrop(element)) drop.push(element);
    else cleanElement(element);
  });
  for (const element of drop) {
    const parent = element.parentNode;
    if (parent && "childNodes" in parent) parent.childNodes = parent.childNodes.filter((child) => child !== element);
  }
}

/** Drops active content and unsafe URLs. Safe http(s) links open in a new tab. */
export function neutralizeActiveContent(html: string, kind: "html" | "svg" = "html") {
  const root = parseMarkup(html, kind);
  cleanTree(root);
  return serialize(root);
}
