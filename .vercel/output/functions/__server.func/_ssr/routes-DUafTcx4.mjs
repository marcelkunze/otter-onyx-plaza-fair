import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { u as Slot } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as Download, i as RotateCcw, n as SlidersHorizontal, r as Shuffle } from "../_libs/lucide-react.mjs";
import { r as signOut, t as authClient } from "./client-CeD36AX4.mjs";
import { t as Drawer } from "../_libs/vaul.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DUafTcx4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled (default) -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
function AuthSlot() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "size-8 shrink-0 animate-pulse rounded-full bg-surface-2",
		"aria-hidden": "true"
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/login",
		className: "inline-flex h-8 items-center rounded-md border border-border bg-surface px-3 text-sm font-medium text-fg hover:bg-surface-2",
		children: "Sign in"
	});
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "size-7 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-7 place-items-center rounded-full bg-surface-2 text-xs font-medium text-fg",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden max-w-28 truncate text-sm font-medium text-fg sm:inline",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void signOut(),
				className: "text-xs text-muted underline-offset-4 hover:text-fg hover:underline",
				children: "Sign out"
			})
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,opacity,transform,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:bg-accent/90",
			secondary: "border border-border bg-surface text-fg hover:bg-surface-2",
			ghost: "text-fg hover:bg-surface-2",
			outline: "border border-border bg-transparent text-fg hover:bg-surface"
		},
		size: {
			default: "h-10 px-4",
			sm: "h-9 px-3 text-sm",
			lg: "h-11 px-5",
			icon: "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
		className: cn("text-xs font-medium tracking-wide text-muted", className),
		...props
	});
}
function Slider({ className, value, onValueChange, min = 0, max = 100, step = 1, ...props }) {
	const minN = Number(min);
	const maxN = Number(max);
	const pct = maxN === minN ? 0 : (value - minN) / (maxN - minN) * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "range",
		min,
		max,
		step,
		value,
		onChange: (e) => onValueChange(Number(e.target.value)),
		className: cn("tree-slider", className),
		style: { "--pct": `${pct}%` },
		...props
	});
}
var c = (r, g, b) => [
	r,
	g,
	b
];
var PALETTES = {
	moss: {
		id: "moss",
		name: "Moss",
		skyTop: c(12, 18, 16),
		skyBottom: c(58, 78, 64),
		haze: c(90, 120, 96),
		ground: c(18, 24, 18),
		groundTop: c(36, 48, 34),
		hill: c(28, 40, 32),
		barkDark: c(38, 28, 20),
		barkLight: c(92, 70, 46),
		leafA: c(42, 92, 52),
		leafB: c(122, 164, 78),
		blossomA: c(210, 186, 110),
		blossomB: c(164, 196, 120),
		blossomCenter: c(236, 220, 150),
		celestial: c(232, 228, 196),
		celestialGlow: c(186, 198, 140),
		grass: c(54, 86, 50),
		particle: c(176, 198, 140)
	},
	cherry: {
		id: "cherry",
		name: "Cherry",
		skyTop: c(28, 16, 26),
		skyBottom: c(112, 68, 86),
		haze: c(186, 120, 140),
		ground: c(24, 16, 18),
		groundTop: c(52, 32, 36),
		hill: c(46, 28, 34),
		barkDark: c(28, 20, 16),
		barkLight: c(78, 56, 44),
		leafA: c(68, 96, 58),
		leafB: c(120, 148, 80),
		blossomA: c(244, 176, 196),
		blossomB: c(232, 128, 158),
		blossomCenter: c(255, 232, 220),
		celestial: c(255, 214, 186),
		celestialGlow: c(232, 140, 150),
		grass: c(64, 48, 48),
		particle: c(255, 198, 210)
	},
	autumn: {
		id: "autumn",
		name: "Autumn",
		skyTop: c(28, 14, 10),
		skyBottom: c(186, 98, 42),
		haze: c(220, 150, 70),
		ground: c(24, 14, 10),
		groundTop: c(62, 34, 18),
		hill: c(54, 28, 14),
		barkDark: c(32, 20, 12),
		barkLight: c(96, 62, 32),
		leafA: c(176, 52, 24),
		leafB: c(228, 168, 52),
		blossomA: c(236, 120, 36),
		blossomB: c(196, 44, 28),
		blossomCenter: c(255, 214, 120),
		celestial: c(255, 196, 110),
		celestialGlow: c(232, 120, 40),
		grass: c(86, 52, 22),
		particle: c(240, 176, 80)
	},
	moon: {
		id: "moon",
		name: "Moon",
		skyTop: c(8, 10, 22),
		skyBottom: c(32, 46, 78),
		haze: c(90, 110, 150),
		ground: c(10, 12, 20),
		groundTop: c(24, 30, 46),
		hill: c(18, 24, 40),
		barkDark: c(48, 54, 72),
		barkLight: c(168, 176, 196),
		leafA: c(90, 118, 122),
		leafB: c(186, 206, 198),
		blossomA: c(214, 222, 236),
		blossomB: c(160, 176, 210),
		blossomCenter: c(248, 248, 252),
		celestial: c(236, 238, 244),
		celestialGlow: c(150, 170, 220),
		grass: c(48, 62, 70),
		particle: c(200, 214, 232)
	},
	ember: {
		id: "ember",
		name: "Ember",
		skyTop: c(16, 8, 6),
		skyBottom: c(72, 28, 16),
		haze: c(180, 70, 28),
		ground: c(14, 8, 6),
		groundTop: c(42, 18, 10),
		hill: c(36, 14, 8),
		barkDark: c(18, 10, 8),
		barkLight: c(64, 36, 24),
		leafA: c(196, 58, 16),
		leafB: c(255, 150, 48),
		blossomA: c(255, 110, 40),
		blossomB: c(220, 40, 16),
		blossomCenter: c(255, 210, 120),
		celestial: c(255, 168, 72),
		celestialGlow: c(220, 64, 20),
		grass: c(72, 28, 12),
		particle: c(255, 140, 60)
	},
	frost: {
		id: "frost",
		name: "Frost",
		skyTop: c(16, 20, 26),
		skyBottom: c(92, 112, 128),
		haze: c(180, 198, 210),
		ground: c(20, 24, 28),
		groundTop: c(48, 58, 64),
		hill: c(40, 50, 56),
		barkDark: c(52, 58, 64),
		barkLight: c(164, 176, 184),
		leafA: c(176, 198, 196),
		leafB: c(232, 240, 242),
		blossomA: c(214, 228, 236),
		blossomB: c(186, 210, 224),
		blossomCenter: c(255, 255, 255),
		celestial: c(244, 248, 252),
		celestialGlow: c(170, 198, 214),
		grass: c(90, 108, 112),
		particle: c(220, 232, 238)
	}
};
var PALETTE_LIST = [
	PALETTES.moss,
	PALETTES.cherry,
	PALETTES.autumn,
	PALETTES.moon,
	PALETTES.ember,
	PALETTES.frost
];
function rgba(rgb, a = 1) {
	return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
}
function lerpRgb(a, b, t) {
	const k = t < 0 ? 0 : t > 1 ? 1 : t;
	return [
		a[0] + (b[0] - a[0]) * k | 0,
		a[1] + (b[1] - a[1]) * k | 0,
		a[2] + (b[2] - a[2]) * k | 0
	];
}
var OVERLAYS = [
	{
		id: "bare",
		label: "Bare"
	},
	{
		id: "leaves",
		label: "Leaves"
	},
	{
		id: "blossoms",
		label: "Blossoms"
	},
	{
		id: "orchard",
		label: "Orchard"
	}
];
function ControlPanel({ params, onChange, onRegenerate, onGrow, onDownload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						onClick: onRegenerate,
						className: "min-h-11 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, {}), "Regenerate"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "secondary",
						onClick: onGrow,
						className: "min-h-11",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Grow"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						size: "icon",
						onClick: onDownload,
						"aria-label": "Download image",
						className: "min-h-11 min-w-11",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Branching angle",
				value: `${Math.round(params.angle)}°`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					min: 14,
					max: 44,
					step: 1,
					value: params.angle,
					onValueChange: (angle) => onChange({ angle }),
					"aria-label": "Branching angle"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Depth",
				value: String(params.depth),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					min: 6,
					max: 12,
					step: 1,
					value: params.depth,
					onValueChange: (depth) => onChange({ depth }),
					"aria-label": "Recursion depth"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Length",
				value: `${Math.round(params.length * 100)}%`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					min: .7,
					max: 1.4,
					step: .01,
					value: params.length,
					onValueChange: (length) => onChange({ length }),
					"aria-label": "Branch length"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Wind",
				value: `${Math.round(params.wind * 100)}%`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
					min: 0,
					max: 1,
					step: .01,
					value: params.wind,
					onValueChange: (wind) => onChange({ wind }),
					"aria-label": "Wind strength"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Palette" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: PALETTE_LIST.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaletteChip, {
						id: p.id,
						name: p.name,
						swatches: [
							p.skyBottom,
							p.barkLight,
							p.leafB,
							p.blossomA
						],
						active: params.palette === p.id,
						onSelect: () => onChange({ palette: p.id })
					}, p.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Canopy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: OVERLAYS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onChange({ overlay: o.id }),
						className: cn("min-h-11 rounded-md border px-3 text-sm font-medium transition-colors duration-150", params.overlay === o.id ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface text-fg hover:bg-surface-2"),
						children: o.label
					}, o.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs leading-relaxed text-subtle",
				children: [
					"Seed ",
					params.seed,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mx-1.5 text-border",
						children: "·"
					}),
					"Tap the grove to send a breeze"
				]
			})
		]
	});
}
function Field({ label, value, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-sans text-xs tabular-nums text-fg",
				children: value
			})]
		}), children]
	});
}
function PaletteChip({ id, name, swatches, active, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onSelect,
		"aria-pressed": active,
		"aria-label": name,
		className: cn("flex min-h-11 flex-col items-stretch gap-1.5 rounded-md border px-2 py-2 text-left transition-colors duration-150", active ? "border-accent bg-surface-2" : "border-border bg-surface hover:bg-surface-2"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-3 overflow-hidden rounded-sm",
			children: swatches.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-full flex-1",
				style: { backgroundColor: `rgb(${s[0]} ${s[1]} ${s[2]})` }
			}, `${id}-${i}`))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium text-fg",
			children: name
		})]
	});
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function randRange(rng, min, max) {
	return min + rng() * (max - min);
}
function randInt(rng, min, max) {
	return Math.floor(randRange(rng, min, max + 1));
}
function randomSeed() {
	const buf = /* @__PURE__ */ new Uint32Array(1);
	if (typeof crypto !== "undefined" && crypto.getRandomValues) {
		crypto.getRandomValues(buf);
		return buf[0] === 0 ? 1 : buf[0];
	}
	return (Math.floor(Math.random() * 4294967295) || 1) >>> 0;
}
var TAU$1 = Math.PI * 2;
function generateTree(params, canvasW, canvasH) {
	const rng = mulberry32(params.seed);
	const trunkLength = (canvasW < 720 ? Math.min(canvasW * 1.35, canvasH * .56) : Math.min(canvasW, canvasH)) * (.17 + params.length * .075);
	const trunkWidth = trunkLength * .11;
	const spread = params.angle * Math.PI / 180;
	const maxDepth = params.depth;
	const root = buildBranch({
		depth: 0,
		maxDepth,
		length: trunkLength,
		width: trunkWidth,
		angle: randRange(rng, -.05, .05),
		spread,
		rng
	});
	const particles = [];
	const count = 28;
	for (let i = 0; i < count; i++) particles.push({
		x: rng(),
		y: .08 + rng() * .7,
		size: randRange(rng, 1.2, 3.4),
		speed: randRange(rng, .012, .04),
		wobble: randRange(rng, .4, 1.4),
		phase: rng() * TAU$1,
		spin: randRange(rng, -1.2, 1.2)
	});
	return {
		root,
		trunkLength,
		particles
	};
}
function buildBranch(opts) {
	const { depth, maxDepth, length, width, angle, spread, rng } = opts;
	const start = depth / (maxDepth + .4) * .58;
	const dur = .42 + rng() * .08;
	const node = {
		length,
		width,
		angle,
		depth,
		phase: rng() * TAU$1,
		sway: .1 + depth * .085,
		start,
		dur,
		children: [],
		foliage: []
	};
	if (depth >= maxDepth) {
		node.foliage = makeFoliage(rng, maxDepth, true);
		return node;
	}
	if (depth >= Math.max(2, maxDepth - 2)) node.foliage = makeFoliage(rng, maxDepth, false);
	const forks = depth === 0 ? 2 : depth < 3 ? rng() < .22 ? 3 : 2 : rng() < .16 ? 3 : 2;
	for (let i = 0; i < forks; i++) {
		const signed = (i / (forks - 1) - .5) * 2;
		const jitter = randRange(rng, -.28, .28) * spread;
		const childAngle = signed * spread * (.82 + rng() * .38) + jitter;
		const childLen = length * randRange(rng, .68, .82) * (.92 + Math.abs(signed) * .04);
		const childWidth = Math.max(.55, width * randRange(rng, .55, .7));
		node.children.push(buildBranch({
			depth: depth + 1,
			maxDepth,
			length: childLen,
			width: childWidth,
			angle: childAngle,
			spread: spread * (.92 + rng() * .12),
			rng
		}));
	}
	if (depth > 1 && depth < maxDepth - 1 && rng() < .18) {
		const twigSide = rng() < .5 ? -1 : 1;
		node.children.push(buildBranch({
			depth: depth + 2,
			maxDepth,
			length: length * randRange(rng, .32, .48),
			width: Math.max(.5, width * .4),
			angle: twigSide * spread * randRange(rng, .7, 1.25),
			spread: spread * .8,
			rng
		}));
	}
	return node;
}
function makeFoliage(rng, maxDepth, tip) {
	const detailed = maxDepth <= 8;
	const count = tip ? detailed ? randInt(rng, 4, 7) : randInt(rng, 2, 4) : detailed ? randInt(rng, 1, 3) : rng() < .55 ? 1 : 0;
	const out = [];
	for (let i = 0; i < count; i++) out.push({
		along: tip ? randRange(rng, .72, 1) : randRange(rng, .45, .95),
		angle: randRange(rng, -1.1, 1.1),
		size: randRange(rng, tip ? .7 : .45, tip ? 1.35 : .9),
		mix: rng(),
		kind: rng() < .55 ? 0 : 1
	});
	return out;
}
var TAU = Math.PI * 2;
function easeOutCubic(t) {
	return 1 - (1 - (t < 0 ? 0 : t > 1 ? 1 : t)) ** 3;
}
function buildState(params, width, height) {
	return generateTree(params, width, height);
}
function paint(ctx, state) {
	const { width: w, height: h, params, growth, time, gust } = state;
	const pal = PALETTES[params.palette];
	const groundY = w < 768 ? h * .8 : h * .86;
	const panel = w >= 768 ? 400 : 0;
	const originX = panel + (w - panel) * .5;
	drawSky(ctx, w, h, pal, time);
	drawCelestial(ctx, w, h, pal, time);
	drawHills(ctx, w, groundY, pal);
	drawHaze(ctx, w, h, pal);
	ctx.save();
	ctx.translate(originX, groundY + 6);
	drawTree(ctx, state.tree.root, {
		growth,
		time,
		wind: params.wind * .22 + gust * .55,
		pal,
		overlay: params.overlay,
		reduced: state.reducedMotion
	});
	ctx.restore();
	drawGround(ctx, w, h, groundY, pal, originX);
	drawGrass(ctx, w, groundY, pal, params.seed);
	drawParticles(ctx, state, pal, groundY);
	drawVignette(ctx, w, h);
}
function drawSky(ctx, w, h, pal, time) {
	const g = ctx.createLinearGradient(0, 0, 0, h);
	g.addColorStop(0, rgba(pal.skyTop));
	g.addColorStop(.62, rgba(lerpRgb(pal.skyTop, pal.skyBottom, .55)));
	g.addColorStop(1, rgba(pal.skyBottom));
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
	if (pal.id === "moon" || pal.id === "frost") {
		ctx.fillStyle = rgba(pal.celestial, .55);
		const n = pal.id === "moon" ? 28 : 12;
		for (let i = 0; i < n; i++) {
			const x = (i * 97 + 13) % 200 / 200;
			const y = (i * 53 + 29) % 160 / 220;
			ctx.globalAlpha = .25 + (.45 + .55 * (.5 + .5 * Math.sin(time * 1.3 + i))) * .5;
			ctx.beginPath();
			ctx.arc(x * w, y * h * .55, i % 5 === 0 ? 1.4 : .8, 0, TAU);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
	}
}
function drawCelestial(ctx, w, h, pal, time) {
	const cx = w * .72;
	const cy = h * .18;
	const r = Math.min(w, h) * .055;
	const pulse = .92 + Math.sin(time * .35) * .08;
	const glow = ctx.createRadialGradient(cx, cy, r * .2, cx, cy, r * 7);
	glow.addColorStop(0, rgba(pal.celestial, .55 * pulse));
	glow.addColorStop(.18, rgba(pal.celestialGlow, .22));
	glow.addColorStop(1, rgba(pal.celestialGlow, 0));
	ctx.fillStyle = glow;
	ctx.beginPath();
	ctx.arc(cx, cy, r * 7, 0, TAU);
	ctx.fill();
	const disc = ctx.createRadialGradient(cx - r * .25, cy - r * .25, r * .1, cx, cy, r);
	disc.addColorStop(0, rgba(pal.celestial, 1));
	disc.addColorStop(1, rgba(lerpRgb(pal.celestial, pal.celestialGlow, .45), 1));
	ctx.fillStyle = disc;
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, TAU);
	ctx.fill();
}
function drawHills(ctx, w, groundY, pal) {
	ctx.fillStyle = rgba(pal.hill, .55);
	ctx.beginPath();
	ctx.moveTo(0, groundY + 40);
	ctx.quadraticCurveTo(w * .22, groundY - 48, w * .48, groundY + 18);
	ctx.quadraticCurveTo(w * .72, groundY + 56, w, groundY - 10);
	ctx.lineTo(w, groundY + 80);
	ctx.lineTo(0, groundY + 80);
	ctx.fill();
	ctx.fillStyle = rgba(pal.hill, .85);
	ctx.beginPath();
	ctx.moveTo(0, groundY + 28);
	ctx.quadraticCurveTo(w * .3, groundY + 8, w * .55, groundY + 32);
	ctx.quadraticCurveTo(w * .8, groundY + 52, w, groundY + 22);
	ctx.lineTo(w, groundY + 90);
	ctx.lineTo(0, groundY + 90);
	ctx.fill();
}
function drawHaze(ctx, w, h, pal) {
	const g = ctx.createLinearGradient(0, h * .45, 0, h * .86);
	g.addColorStop(0, rgba(pal.haze, 0));
	g.addColorStop(1, rgba(pal.haze, .12));
	ctx.fillStyle = g;
	ctx.fillRect(0, h * .45, w, h * .45);
}
function drawGround(ctx, w, h, groundY, pal, originX) {
	const g = ctx.createLinearGradient(0, groundY - 16, 0, h);
	g.addColorStop(0, rgba(pal.groundTop, 1));
	g.addColorStop(.35, rgba(pal.ground, 1));
	g.addColorStop(1, rgba(pal.skyTop, 1));
	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(0, h);
	ctx.lineTo(0, groundY + 10);
	ctx.quadraticCurveTo(w * .5, groundY - 18, w, groundY + 16);
	ctx.lineTo(w, h);
	ctx.fill();
	const shade = ctx.createRadialGradient(originX, groundY, 8, originX, groundY, w * .28);
	shade.addColorStop(0, "rgba(0,0,0,0.28)");
	shade.addColorStop(1, "rgba(0,0,0,0)");
	ctx.fillStyle = shade;
	ctx.fillRect(originX - w * .3, groundY - 24, w * .6, 50);
}
function drawGrass(ctx, w, groundY, pal, seed) {
	ctx.strokeStyle = rgba(pal.grass, .85);
	ctx.lineCap = "round";
	const n = Math.floor(w / 14);
	for (let i = 0; i < n; i++) {
		const u = (i + .5) / n;
		const x = u * w;
		const y = groundY + 10 + Math.sin(u * Math.PI) * -16 + (Math.sin(seed * .01 + i * 1.7) + 1) * 3;
		const hgt = 6 + (i * 17 + seed) % 11;
		ctx.lineWidth = 1.1;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.quadraticCurveTo(x + (i % 2 * 2 - 1) * 3, y - hgt * .5, x + (i % 3 - 1) * 2, y - hgt);
		ctx.stroke();
	}
}
function drawTree(ctx, node, env) {
	const local = easeOutCubic(Math.min(1, Math.max(0, (env.growth - node.start) / node.dur)));
	if (local <= .001) return;
	const sway = env.reduced ? 0 : (Math.sin(env.time * .85 + node.phase) * .62 + Math.sin(env.time * 1.65 + node.phase * 1.7) * .38) * env.wind * node.sway;
	ctx.save();
	ctx.rotate(node.angle + sway);
	const drawn = node.length * local;
	const tDepth = Math.min(1, node.depth / 10);
	const faded = lerpRgb(lerpRgb(env.pal.barkDark, env.pal.barkLight, tDepth * .85), env.pal.skyBottom, tDepth * .12);
	const curve = Math.sin(node.phase * 3.1) * node.length * .09 * local;
	ctx.strokeStyle = rgba(faded, .25 + local * .75);
	ctx.lineWidth = Math.max(.6, node.width * (1 - tDepth * .15));
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.quadraticCurveTo(curve, -drawn * .48, 0, -drawn);
	ctx.stroke();
	if (node.depth === 0 && local > .2) {
		ctx.fillStyle = rgba(env.pal.barkDark, .95);
		ctx.beginPath();
		const flare = node.width * 1.35;
		ctx.moveTo(-flare, 8);
		ctx.quadraticCurveTo(-node.width * .2, 2, -node.width * .45, -drawn * .12);
		ctx.lineTo(node.width * .45, -drawn * .12);
		ctx.quadraticCurveTo(node.width * .2, 2, flare, 8);
		ctx.closePath();
		ctx.fill();
	}
	ctx.translate(0, -drawn);
	if (local > .52) for (let i = 0; i < node.children.length; i++) drawTree(ctx, node.children[i], env);
	if (env.overlay !== "bare" && local > .78 && node.foliage.length) drawFoliage(ctx, node, env, local);
	ctx.restore();
}
function drawFoliage(ctx, node, env, local) {
	const fade = easeOutCubic((local - .78) / .22);
	const detailed = node.width > 2.2;
	for (let i = 0; i < node.foliage.length; i++) {
		const f = node.foliage[i];
		const useBlossom = env.overlay === "blossoms" || env.overlay === "orchard" && f.kind === 1;
		const size = (5.4 + node.width * 1.45) * f.size * fade;
		ctx.save();
		ctx.rotate(f.angle + (env.reduced ? 0 : Math.sin(env.time * 1.4 + f.mix * 8) * .08));
		ctx.translate(0, size * (f.along - 1) * .4);
		if (useBlossom) {
			const col = lerpRgb(env.pal.blossomA, env.pal.blossomB, f.mix);
			if (detailed) {
				ctx.fillStyle = rgba(col, .82 * fade);
				for (let p = 0; p < 5; p++) {
					ctx.save();
					ctx.rotate(p / 5 * TAU);
					ctx.beginPath();
					ctx.ellipse(0, -size * .42, size * .22, size * .42, 0, 0, TAU);
					ctx.fill();
					ctx.restore();
				}
				ctx.fillStyle = rgba(env.pal.blossomCenter, .95 * fade);
				ctx.beginPath();
				ctx.arc(0, 0, size * .16, 0, TAU);
				ctx.fill();
			} else {
				ctx.fillStyle = rgba(col, .78 * fade);
				ctx.beginPath();
				ctx.arc(0, 0, size * .55, 0, TAU);
				ctx.fill();
			}
		} else {
			ctx.fillStyle = rgba(lerpRgb(env.pal.leafA, env.pal.leafB, f.mix), .88 * fade);
			if (detailed) {
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.quadraticCurveTo(size * .55, -size * .28, 0, -size);
				ctx.quadraticCurveTo(-size * .55, -size * .28, 0, 0);
				ctx.fill();
			} else {
				ctx.beginPath();
				ctx.ellipse(0, -size * .15, size * .42, size * .62, f.angle * .2, 0, TAU);
				ctx.fill();
			}
		}
		ctx.restore();
	}
}
function drawParticles(ctx, state, pal, groundY) {
	if (state.params.overlay === "bare") return;
	const appear = easeOutCubic(Math.min(1, Math.max(0, (state.growth - .45) / .4)));
	if (appear <= 0) return;
	const { width: w, time, params, gust } = state;
	const drift = (.15 + params.wind * .7 + gust) * appear;
	ctx.fillStyle = rgba(pal.particle, .55 * appear);
	for (let i = 0; i < state.tree.particles.length; i++) {
		const p = state.tree.particles[i];
		const x = (p.x + time * p.speed * drift) % 1 * w;
		const y = p.y * groundY + Math.sin(time * p.wobble + p.phase) * 14;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(time * p.spin);
		if (params.overlay === "blossoms" || params.overlay === "orchard" && i % 2 === 0) {
			ctx.beginPath();
			ctx.ellipse(0, 0, p.size * 1.1, p.size * .7, .4, 0, TAU);
			ctx.fill();
		} else {
			ctx.beginPath();
			ctx.ellipse(0, 0, p.size * .7, p.size * 1.4, .6, 0, TAU);
			ctx.fill();
		}
		ctx.restore();
	}
}
function drawVignette(ctx, w, h) {
	const g = ctx.createRadialGradient(w * .5, h * .42, h * .2, w * .5, h * .5, h * .82);
	g.addColorStop(0, "rgba(0,0,0,0)");
	g.addColorStop(1, "rgba(0,0,0,0.38)");
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, w, h);
}
var GROW_MS = 2800;
function TreeCanvas({ params, growKey, className, onReady }) {
	const canvasRef = (0, import_react.useRef)(null);
	const treeRef = (0, import_react.useRef)(null);
	const paramsRef = (0, import_react.useRef)(params);
	const growKeyRef = (0, import_react.useRef)(growKey);
	const growthRef = (0, import_react.useRef)(0);
	const growStartRef = (0, import_react.useRef)(0);
	const gustRef = (0, import_react.useRef)(0);
	const timeRef = (0, import_react.useRef)(0);
	const reducedRef = (0, import_react.useRef)(false);
	const onReadyRef = (0, import_react.useRef)(onReady);
	onReadyRef.current = onReady;
	paramsRef.current = params;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const syncMotion = () => {
			reducedRef.current = mq.matches;
		};
		syncMotion();
		mq.addEventListener("change", syncMotion);
		let raf = 0;
		let last = performance.now();
		let cssW = 0;
		let cssH = 0;
		const rebuild = (w, h) => {
			treeRef.current = buildState(paramsRef.current, w, h);
		};
		const resize = () => {
			const parent = canvas.parentElement;
			if (!parent) return;
			cssW = parent.clientWidth;
			cssH = parent.clientHeight;
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			canvas.width = Math.max(1, Math.floor(cssW * dpr));
			canvas.height = Math.max(1, Math.floor(cssH * dpr));
			canvas.style.width = `${cssW}px`;
			canvas.style.height = `${cssH}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			rebuild(cssW, cssH);
		};
		const ro = new ResizeObserver(resize);
		if (canvas.parentElement) ro.observe(canvas.parentElement);
		resize();
		onReadyRef.current?.(canvas);
		growStartRef.current = performance.now();
		growthRef.current = reducedRef.current ? 1 : 0;
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			timeRef.current += dt;
			gustRef.current *= Math.exp(-dt * 2.6);
			if (growKeyRef.current !== growKey) {
				growKeyRef.current = growKey;
				growStartRef.current = now;
				growthRef.current = reducedRef.current ? 1 : 0;
			}
			const p = paramsRef.current;
			if (!treeRef.current) rebuild(cssW, cssH);
			if (!reducedRef.current && growthRef.current < 1) growthRef.current = Math.min(1, (now - growStartRef.current) / GROW_MS);
			else if (reducedRef.current) growthRef.current = 1;
			if (treeRef.current) paint(ctx, {
				tree: treeRef.current,
				params: p,
				growth: growthRef.current,
				time: timeRef.current,
				gust: gustRef.current,
				width: cssW,
				height: cssH,
				reducedMotion: reducedRef.current
			});
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		const breeze = () => {
			gustRef.current = Math.min(1.4, gustRef.current + .85);
		};
		canvas.addEventListener("pointerdown", breeze);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			mq.removeEventListener("change", syncMotion);
			canvas.removeEventListener("pointerdown", breeze);
		};
	}, [growKey]);
	(0, import_react.useEffect)(() => {
		const parent = canvasRef.current?.parentElement;
		if (!parent) return;
		treeRef.current = buildState(params, parent.clientWidth, parent.clientHeight);
	}, [
		params.seed,
		params.angle,
		params.depth,
		params.length
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: cn("block size-full cursor-pointer touch-manipulation", className),
		"aria-label": "Generative fractal tree. Click to send a breeze."
	});
}
var DEFAULT_PARAMS = {
	seed: 74091,
	angle: 26,
	depth: 10,
	length: 1,
	wind: .38,
	overlay: "leaves",
	palette: "moss"
};
function TreeStudio() {
	const [params, setParams] = (0, import_react.useState)(DEFAULT_PARAMS);
	const [growKey, setGrowKey] = (0, import_react.useState)(0);
	const canvasRef = (0, import_react.useRef)(null);
	const patch = (0, import_react.useCallback)((next) => {
		setParams((p) => ({
			...p,
			...next
		}));
	}, []);
	const regenerate = (0, import_react.useCallback)(() => {
		setParams((p) => ({
			...p,
			seed: randomSeed()
		}));
		setGrowKey((k) => k + 1);
	}, []);
	const grow = (0, import_react.useCallback)(() => {
		setGrowKey((k) => k + 1);
	}, []);
	const download = (0, import_react.useCallback)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const a = document.createElement("a");
		a.download = `arbor-${params.seed}.png`;
		a.href = canvas.toDataURL("image/png");
		a.click();
	}, [params.seed]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.metaKey || e.ctrlKey || e.altKey) return;
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (e.key === "r" || e.key === "R") {
				e.preventDefault();
				regenerate();
			} else if (e.key === "g" || e.key === "G") {
				e.preventDefault();
				grow();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [regenerate, grow]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative isolate h-dvh w-full overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeCanvas, {
					params,
					growKey,
					onReady: (c) => {
						canvasRef.current = c;
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-4 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "title-shadow font-display text-2xl font-medium tracking-tight text-balance text-fg md:text-3xl",
						children: "Arbor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "title-shadow mt-0.5 text-sm text-muted",
						children: "Living fractal trees"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthSlot, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "pointer-events-none absolute bottom-6 left-6 top-24 z-10 hidden w-96 md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel pointer-events-auto flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-0 flex-1 overflow-y-auto pr-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlPanel, {
							params,
							onChange: patch,
							onRegenerate: regenerate,
							onGrow: grow,
							onDownload: download
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-0 bottom-0 z-10 p-3 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Root, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel flex items-center gap-2 rounded-xl border border-border bg-surface p-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: regenerate,
							className: "min-h-11 flex-1",
							children: "Regenerate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: grow,
							className: "min-h-11",
							children: "Grow"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drawer.Trigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "secondary",
								className: "min-h-11 min-w-11",
								"aria-label": "Open controls",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {})
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Portal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drawer.Overlay, { className: "fixed inset-0 z-40 bg-bg/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Content, {
					className: "fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-xl border border-border bg-surface outline-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-3 h-1 w-10 rounded-full bg-border" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-y-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-4 font-display text-lg text-fg",
							children: "Shape the tree"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlPanel, {
							params,
							onChange: patch,
							onRegenerate: regenerate,
							onGrow: grow,
							onDownload: download
						})]
					})]
				})] })] })
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeStudio, {});
}
//#endregion
export { Home as component };
