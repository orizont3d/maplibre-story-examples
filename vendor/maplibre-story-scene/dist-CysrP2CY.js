var e = {
	$version: 8,
	$root: {
		version: {
			required: !0,
			type: "enum",
			values: [8]
		},
		name: { type: "string" },
		metadata: { type: "*" },
		center: {
			type: "array",
			value: "number",
			length: 2
		},
		centerAltitude: { type: "number" },
		zoom: { type: "number" },
		bearing: {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees"
		},
		pitch: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		roll: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		state: {
			type: "state",
			default: {}
		},
		light: { type: "light" },
		sky: { type: "sky" },
		projection: { type: "projection" },
		terrain: { type: "terrain" },
		sources: {
			required: !0,
			type: "sources"
		},
		sprite: { type: "sprite" },
		glyphs: { type: "string" },
		"font-faces": { type: "fontFaces" },
		transition: { type: "transition" },
		layers: {
			required: !0,
			type: "array",
			value: "layer"
		}
	},
	sources: { "*": { type: "source" } },
	source: [
		"source_vector",
		"source_raster",
		"source_raster_dem",
		"source_geojson",
		"source_video",
		"source_image"
	],
	source_vector: {
		type: {
			required: !0,
			type: "enum",
			values: { vector: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		attribution: { type: "string" },
		promoteId: { type: "promoteId" },
		volatile: {
			type: "boolean",
			default: !1
		},
		encoding: {
			type: "enum",
			values: {
				mvt: {},
				mlt: {}
			},
			default: "mvt"
		},
		"*": { type: "*" }
	},
	source_raster: {
		type: {
			required: !0,
			type: "enum",
			values: { raster: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		attribution: { type: "string" },
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_raster_dem: {
		type: {
			required: !0,
			type: "enum",
			values: { "raster-dem": {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		attribution: { type: "string" },
		encoding: {
			type: "enum",
			values: {
				terrarium: {},
				mapbox: {},
				custom: {}
			},
			default: "mapbox"
		},
		redFactor: {
			type: "number",
			default: 1
		},
		blueFactor: {
			type: "number",
			default: 1
		},
		greenFactor: {
			type: "number",
			default: 1
		},
		baseShift: {
			type: "number",
			default: 0
		},
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_geojson: {
		type: {
			required: !0,
			type: "enum",
			values: { geojson: {} }
		},
		data: {
			required: !0,
			type: "*"
		},
		maxzoom: {
			type: "number",
			default: 18
		},
		attribution: { type: "string" },
		buffer: {
			type: "number",
			default: 128,
			maximum: 512,
			minimum: 0
		},
		filter: { type: "filter" },
		tolerance: {
			type: "number",
			default: .375
		},
		cluster: {
			type: "boolean",
			default: !1
		},
		clusterRadius: {
			type: "number",
			default: 50,
			minimum: 0
		},
		clusterMaxZoom: { type: "number" },
		clusterMinPoints: { type: "number" },
		clusterProperties: { type: "*" },
		lineMetrics: {
			type: "boolean",
			default: !1
		},
		generateId: {
			type: "boolean",
			default: !1
		},
		promoteId: { type: "promoteId" }
	},
	source_video: {
		type: {
			required: !0,
			type: "enum",
			values: { video: {} }
		},
		urls: {
			required: !0,
			type: "array",
			value: "string"
		},
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	source_image: {
		type: {
			required: !0,
			type: "enum",
			values: { image: {} }
		},
		url: { type: "string" },
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	layer: {
		id: {
			type: "string",
			required: !0
		},
		type: {
			type: "enum",
			values: {
				fill: {},
				line: {},
				symbol: {},
				circle: {},
				heatmap: {},
				"fill-extrusion": {},
				raster: {},
				hillshade: {},
				"color-relief": {},
				background: {}
			},
			required: !0
		},
		metadata: { type: "*" },
		source: { type: "string" },
		"source-layer": { type: "string" },
		minzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		maxzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		filter: { type: "filter" },
		layout: { type: "layout" },
		paint: { type: "paint" }
	},
	layout: [
		"layout_fill",
		"layout_line",
		"layout_circle",
		"layout_heatmap",
		"layout_fill-extrusion",
		"layout_symbol",
		"layout_raster",
		"layout_hillshade",
		"layout_color-relief",
		"layout_background"
	],
	layout_background: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_fill: {
		"fill-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_circle: {
		"circle-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_heatmap: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_fill-extrusion": {
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-rounded-corner-distance": {
			type: "number",
			default: 0,
			minimum: 0,
			units: "meters",
			"property-type": "constant"
		}
	},
	layout_line: {
		"line-cap": {
			type: "enum",
			values: {
				butt: {},
				round: {},
				square: {}
			},
			default: "butt",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-join": {
			type: "enum",
			values: {
				bevel: {},
				round: {},
				miter: {}
			},
			default: "miter",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-miter-limit": {
			type: "number",
			default: 2,
			requires: [{ "line-join": "miter" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-round-limit": {
			type: "number",
			default: 1.05,
			requires: [{ "line-join": "round" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_symbol: {
		"symbol-placement": {
			type: "enum",
			values: {
				point: {},
				line: {},
				"line-center": {}
			},
			default: "point",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-spacing": {
			type: "number",
			default: 250,
			minimum: 1,
			units: "pixels",
			requires: [{ "symbol-placement": "line" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-avoid-edges": {
			type: "boolean",
			default: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-z-order": {
			type: "enum",
			values: {
				auto: {},
				"viewport-y": {},
				source: {}
			},
			default: "auto",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", { "!": "icon-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-optional": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-size": {
			type: "number",
			default: 1,
			minimum: 0,
			units: "factor of the original icon size",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-text-fit": {
			type: "enum",
			values: {
				none: {},
				width: {},
				height: {},
				both: {}
			},
			default: "none",
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-text-fit-padding": {
			type: "array",
			value: "number",
			length: 4,
			default: [
				0,
				0,
				0,
				0
			],
			units: "pixels",
			requires: [
				"icon-image",
				"text-field",
				{ "icon-text-fit": [
					"both",
					"width",
					"height"
				] }
			],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-image": {
			type: "resolvedImage",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-padding": {
			type: "padding",
			default: [2],
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-keep-upright": {
			type: "boolean",
			default: !1,
			requires: [
				"icon-image",
				{ "icon-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-offset": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				"viewport-glyph": {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-field": {
			type: "formatted",
			default: "",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-font": {
			type: "array",
			value: "string",
			default: ["Open Sans Regular", "Arial Unicode MS Regular"],
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-size": {
			type: "number",
			default: 16,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-width": {
			type: "number",
			default: 10,
			minimum: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-line-height": {
			type: "number",
			default: 1.2,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-letter-spacing": {
			type: "number",
			default: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-justify": {
			type: "enum",
			values: {
				auto: {},
				left: {},
				center: {},
				right: {}
			},
			default: "center",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-radial-offset": {
			type: "number",
			units: "ems",
			default: 0,
			requires: ["text-field"],
			"property-type": "data-driven",
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			}
		},
		"text-variable-anchor": {
			type: "array",
			value: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-variable-anchor-offset": {
			type: "variableAnchorOffsetCollection",
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["text-field", { "!": "text-variable-anchor" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-angle": {
			type: "number",
			default: 45,
			units: "degrees",
			requires: ["text-field", { "symbol-placement": ["line", "line-center"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-writing-mode": {
			type: "array",
			value: "enum",
			values: {
				horizontal: {},
				vertical: {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-padding": {
			type: "number",
			default: 2,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-keep-upright": {
			type: "boolean",
			default: !0,
			requires: [
				"text-field",
				{ "text-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-transform": {
			type: "enum",
			values: {
				none: {},
				uppercase: {},
				lowercase: {}
			},
			default: "none",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-offset": {
			type: "array",
			value: "number",
			units: "ems",
			length: 2,
			default: [0, 0],
			requires: ["text-field", { "!": "text-radial-offset" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["text-field", { "!": "text-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-optional": {
			type: "boolean",
			default: !1,
			requires: ["text-field", "icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-height-offset": {
			type: "number",
			default: 0,
			units: "meters",
			requires: [{ "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-height-anchor": {
			type: "enum",
			values: {
				ground: {},
				absolute: {}
			},
			default: "ground",
			requires: ["symbol-height-offset"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_raster: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_hillshade: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_color-relief": { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	filter: {
		type: "boolean",
		expression: {
			interpolated: !1,
			parameters: ["zoom", "feature"]
		},
		"property-type": "data-driven"
	},
	filter_operator: {
		type: "enum",
		values: {
			"==": {},
			"!=": {},
			">": {},
			">=": {},
			"<": {},
			"<=": {},
			in: {},
			"!in": {},
			all: {},
			any: {},
			none: {},
			has: {},
			"!has": {}
		}
	},
	geometry_type: {
		type: "enum",
		values: {
			Point: {},
			LineString: {},
			Polygon: {}
		}
	},
	function: {
		expression: { type: "expression" },
		stops: {
			type: "array",
			value: "function_stop"
		},
		base: {
			type: "number",
			default: 1,
			minimum: 0
		},
		property: {
			type: "string",
			default: "$zoom"
		},
		type: {
			type: "enum",
			values: {
				identity: {},
				exponential: {},
				interval: {},
				categorical: {}
			},
			default: "exponential"
		},
		colorSpace: {
			type: "enum",
			values: {
				rgb: {},
				lab: {},
				hcl: {}
			},
			default: "rgb"
		},
		default: {
			type: "*",
			required: !1
		}
	},
	function_stop: {
		type: "array",
		minimum: 0,
		maximum: 24,
		value: ["number", "color"],
		length: 2
	},
	expression: {
		type: "array",
		value: "expression_name",
		minimum: 1
	},
	light: {
		anchor: {
			type: "enum",
			default: "viewport",
			values: {
				map: {},
				viewport: {}
			},
			"property-type": "data-constant",
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			}
		},
		position: {
			type: "array",
			default: [
				1.15,
				210,
				30
			],
			length: 3,
			value: "number",
			"property-type": "data-constant",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			}
		},
		color: {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		intensity: {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	sky: {
		"sky-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#88C6FC",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-ground-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-fog-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"sky-horizon-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"atmosphere-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	terrain: {
		source: {
			type: "string",
			required: !0
		},
		exaggeration: {
			type: "number",
			minimum: 0,
			default: 1
		}
	},
	projection: { type: {
		type: "projectionDefinition",
		default: "mercator",
		"property-type": "data-constant",
		transition: !1,
		expression: {
			interpolated: !0,
			parameters: ["zoom"]
		}
	} },
	paint: [
		"paint_fill",
		"paint_line",
		"paint_circle",
		"paint_heatmap",
		"paint_fill-extrusion",
		"paint_symbol",
		"paint_raster",
		"paint_hillshade",
		"paint_color-relief",
		"paint_background"
	],
	paint_fill: {
		"fill-antialias": {
			type: "boolean",
			default: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-outline-color": {
			type: "color",
			transition: !0,
			requires: [{ "!": "fill-pattern" }, { "fill-antialias": !0 }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		}
	},
	"paint_fill-extrusion": {
		"fill-extrusion-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "fill-extrusion-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-extrusion-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"fill-extrusion-height": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-base": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			requires: ["fill-extrusion-height"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-vertical-gradient": {
			type: "boolean",
			default: !0,
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_line: {
		"line-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"line-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["line-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-width": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-gap-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-offset": {
			type: "number",
			default: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-dasharray": {
			type: "array",
			value: "number",
			minimum: 0,
			transition: !0,
			units: "line widths",
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-gradient": {
			type: "color",
			transition: !1,
			requires: [
				{ "!": "line-dasharray" },
				{ "!": "line-pattern" },
				{
					source: "geojson",
					has: { lineMetrics: !0 }
				}
			],
			expression: {
				interpolated: !0,
				parameters: ["line-progress"]
			},
			"property-type": "color-ramp"
		}
	},
	paint_circle: {
		"circle-radius": {
			type: "number",
			default: 5,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-blur": {
			type: "number",
			default: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["circle-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-scale": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-stroke-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		}
	},
	paint_heatmap: {
		"heatmap-radius": {
			type: "number",
			default: 30,
			minimum: 1,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-weight": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-intensity": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"heatmap-color": {
			type: "color",
			default: [
				"interpolate",
				["linear"],
				["heatmap-density"],
				0,
				"rgba(0, 0, 255, 0)",
				.1,
				"royalblue",
				.3,
				"cyan",
				.5,
				"lime",
				.7,
				"yellow",
				1,
				"red"
			],
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["heatmap-density"]
			},
			"property-type": "color-ramp"
		},
		"heatmap-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_symbol: {
		"icon-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["icon-image", "icon-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			overridable: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["text-field", "text-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_raster: {
		"raster-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-hue-rotate": {
			type: "number",
			default: 0,
			period: 360,
			transition: !0,
			units: "degrees",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-min": {
			type: "number",
			default: 0,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-max": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-saturation": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-contrast": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-resampling": {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-fade-duration": {
			type: "number",
			default: 300,
			minimum: 0,
			transition: !1,
			units: "milliseconds",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_hillshade: {
		"hillshade-illumination-direction": {
			type: "numberArray",
			default: 335,
			minimum: 0,
			maximum: 359,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-altitude": {
			type: "numberArray",
			default: 45,
			minimum: 0,
			maximum: 90,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-exaggeration": {
			type: "number",
			default: .5,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-shadow-color": {
			type: "colorArray",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-highlight-color": {
			type: "colorArray",
			default: "#FFFFFF",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-accent-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-method": {
			type: "enum",
			values: {
				standard: {},
				basic: {},
				combined: {},
				igor: {},
				multidirectional: {}
			},
			default: "standard",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	"paint_color-relief": {
		"color-relief-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"color-relief-color": {
			type: "color",
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["elevation"]
			},
			"property-type": "color-ramp"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_background: {
		"background-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "background-pattern" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"background-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "cross-faded"
		},
		"background-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	transition: {
		duration: {
			type: "number",
			default: 300,
			minimum: 0,
			units: "milliseconds"
		},
		delay: {
			type: "number",
			default: 0,
			minimum: 0,
			units: "milliseconds"
		}
	},
	"property-type": {
		"data-driven": { type: "property-type" },
		"cross-faded": { type: "property-type" },
		"cross-faded-data-driven": { type: "property-type" },
		"color-ramp": { type: "property-type" },
		"data-constant": { type: "property-type" },
		constant: { type: "property-type" }
	},
	promoteId: { "*": { type: "string" } },
	interpolation: {
		type: "array",
		value: "interpolation_name",
		minimum: 1
	},
	interpolation_name: {
		type: "enum",
		values: {
			linear: { syntax: {
				overloads: [{
					parameters: [],
					"output-type": "interpolation"
				}],
				parameters: []
			} },
			exponential: { syntax: {
				overloads: [{
					parameters: ["base"],
					"output-type": "interpolation"
				}],
				parameters: [{
					name: "base",
					type: "number literal"
				}]
			} },
			"cubic-bezier": { syntax: {
				overloads: [{
					parameters: [
						"x1",
						"y1",
						"x2",
						"y2"
					],
					"output-type": "interpolation"
				}],
				parameters: [
					{
						name: "x1",
						type: "number literal"
					},
					{
						name: "y1",
						type: "number literal"
					},
					{
						name: "x2",
						type: "number literal"
					},
					{
						name: "y2",
						type: "number literal"
					}
				]
			} }
		}
	}
}, t = e, n = [
	"type",
	"source",
	"source-layer",
	"minzoom",
	"maxzoom",
	"filter",
	"layout"
];
function r(e, t) {
	let r = {};
	for (let t in e) t !== "ref" && (r[t] = e[t]);
	return n.forEach((e) => {
		e in t && (r[e] = t[e]);
	}), r;
}
function i(e) {
	e = e.slice();
	let t = Object.create(null);
	for (let n = 0; n < e.length; n++) t[e[n].id] = e[n];
	for (let n = 0; n < e.length; n++) "ref" in e[n] && (e[n] = r(e[n], t[e[n].ref]));
	return e;
}
function a(e, t) {
	if (Array.isArray(e)) {
		if (!Array.isArray(t) || e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!a(e[n], t[n])) return !1;
		return !0;
	}
	if (typeof e == "object" && e && t !== null) {
		if (typeof t != "object" || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) if (!a(e[n], t[n])) return !1;
		return !0;
	}
	return e === t;
}
function o(e, t) {
	e.push(t);
}
function s(e, t, n) {
	o(n, {
		command: "addSource",
		args: [e, t[e]]
	});
}
function c(e, t, n) {
	o(t, {
		command: "removeSource",
		args: [e]
	}), n[e] = !0;
}
function l(e, t, n, r) {
	c(e, n, r), s(e, t, n);
}
function u(e, t, n) {
	let r;
	for (r in e[n]) if (Object.prototype.hasOwnProperty.call(e[n], r) && r !== "data" && !a(e[n][r], t[n][r])) return !1;
	for (r in t[n]) if (Object.prototype.hasOwnProperty.call(t[n], r) && r !== "data" && !a(e[n][r], t[n][r])) return !1;
	return !0;
}
function d(e, t, n, r) {
	e ||= {}, t ||= {};
	let i;
	for (i in e) Object.prototype.hasOwnProperty.call(e, i) && (Object.prototype.hasOwnProperty.call(t, i) || c(i, n, r));
	for (i in t) Object.prototype.hasOwnProperty.call(t, i) && (Object.prototype.hasOwnProperty.call(e, i) ? a(e[i], t[i]) || (e[i].type === "geojson" && t[i].type === "geojson" && u(e, t, i) ? o(n, {
		command: "setGeoJSONSourceData",
		args: [i, t[i].data]
	}) : l(i, t, n, r)) : s(i, t, n));
}
function f(e, t, n, r, i) {
	o(t, {
		command: i,
		args: [
			n,
			r,
			e[r]
		]
	});
}
function p(e, t, n, r, i) {
	e ||= {}, t ||= {};
	for (let o in e) Object.prototype.hasOwnProperty.call(e, o) && (a(e[o], t[o]) || f(t, n, r, o, i));
	for (let o in t) Object.prototype.hasOwnProperty.call(t, o) && !Object.prototype.hasOwnProperty.call(e, o) && (a(e[o], t[o]) || f(t, n, r, o, i));
}
function ee(e) {
	return e.id;
}
function te(e, t) {
	return e[t.id] = t, e;
}
function m(e, t, n) {
	e ||= [], t ||= [];
	let r = e.map(ee), i = t.map(ee), s = e.reduce(te, {}), c = t.reduce(te, {}), l = r.slice(), u = Object.create(null), d, f, m, ne, h;
	for (let e = 0, t = 0; e < r.length; e++) d = r[e], Object.prototype.hasOwnProperty.call(c, d) ? t++ : (o(n, {
		command: "removeLayer",
		args: [d]
	}), l.splice(l.indexOf(d, t), 1));
	for (let e = 0, t = 0; e < i.length; e++) d = i[i.length - 1 - e], l[l.length - 1 - e] !== d && (Object.prototype.hasOwnProperty.call(s, d) ? (o(n, {
		command: "removeLayer",
		args: [d]
	}), l.splice(l.lastIndexOf(d, l.length - t), 1)) : t++, ne = l[l.length - e], o(n, {
		command: "addLayer",
		args: [c[d], ne]
	}), l.splice(l.length - e, 0, d), u[d] = !0);
	for (let e = 0; e < i.length; e++) if (d = i[e], f = s[d], m = c[d], !(u[d] || a(f, m))) {
		if (!a(f.source, m.source) || !a(f["source-layer"], m["source-layer"]) || !a(f.type, m.type)) o(n, {
			command: "removeLayer",
			args: [d]
		}), ne = l[l.lastIndexOf(d) + 1], o(n, {
			command: "addLayer",
			args: [m, ne]
		});
		else {
			for (h in p(f.layout, m.layout, n, d, "setLayoutProperty"), p(f.paint, m.paint, n, d, "setPaintProperty"), a(f.filter, m.filter) || o(n, {
				command: "setFilter",
				args: [d, m.filter]
			}), (!a(f.minzoom, m.minzoom) || !a(f.maxzoom, m.maxzoom)) && o(n, {
				command: "setLayerZoomRange",
				args: [
					d,
					m.minzoom,
					m.maxzoom
				]
			}), f) Object.prototype.hasOwnProperty.call(f, h) && h !== "layout" && h !== "paint" && h !== "filter" && h !== "metadata" && h !== "minzoom" && h !== "maxzoom" && (h.indexOf("paint.") === 0 ? p(f[h], m[h], n, d, "setPaintProperty") : a(f[h], m[h]) || o(n, {
				command: "setLayerProperty",
				args: [
					d,
					h,
					m[h]
				]
			}));
			for (h in m) Object.prototype.hasOwnProperty.call(m, h) && !Object.prototype.hasOwnProperty.call(f, h) && h !== "layout" && h !== "paint" && h !== "filter" && h !== "metadata" && h !== "minzoom" && h !== "maxzoom" && (h.indexOf("paint.") === 0 ? p(f[h], m[h], n, d, "setPaintProperty") : a(f[h], m[h]) || o(n, {
				command: "setLayerProperty",
				args: [
					d,
					h,
					m[h]
				]
			}));
		}
	}
}
function ne(e, t) {
	if (!e) return [{
		command: "setStyle",
		args: [t]
	}];
	let n = [];
	try {
		if (!a(e.version, t.version)) return [{
			command: "setStyle",
			args: [t]
		}];
		a(e.center, t.center) || n.push({
			command: "setCenter",
			args: [t.center]
		}), a(e.state, t.state) || n.push({
			command: "setGlobalState",
			args: [t.state]
		}), a(e.centerAltitude, t.centerAltitude) || n.push({
			command: "setCenterAltitude",
			args: [t.centerAltitude]
		}), a(e.zoom, t.zoom) || n.push({
			command: "setZoom",
			args: [t.zoom]
		}), a(e.bearing, t.bearing) || n.push({
			command: "setBearing",
			args: [t.bearing]
		}), a(e.pitch, t.pitch) || n.push({
			command: "setPitch",
			args: [t.pitch]
		}), a(e.roll, t.roll) || n.push({
			command: "setRoll",
			args: [t.roll]
		}), a(e.sprite, t.sprite) || n.push({
			command: "setSprite",
			args: [t.sprite]
		}), a(e.glyphs, t.glyphs) || n.push({
			command: "setGlyphs",
			args: [t.glyphs]
		}), a(e["font-faces"], t["font-faces"]) || n.push({
			command: "setFontFaces",
			args: [t["font-faces"]]
		}), a(e.transition, t.transition) || n.push({
			command: "setTransition",
			args: [t.transition]
		}), a(e.light, t.light) || n.push({
			command: "setLight",
			args: [t.light]
		});
		let r = !a(e.terrain, t.terrain);
		r && !t.terrain && n.push({
			command: "setTerrain",
			args: [void 0]
		}), a(e.sky, t.sky) || n.push({
			command: "setSky",
			args: [t.sky]
		}), a(e.projection, t.projection) || n.push({
			command: "setProjection",
			args: [t.projection]
		});
		let i = {}, o = [];
		d(e.sources, t.sources, o, i);
		let s = [];
		e.layers && e.layers.forEach((e) => {
			"source" in e && i[e.source] ? n.push({
				command: "removeLayer",
				args: [e.id]
			}) : s.push(e);
		}), n = n.concat(o), m(s, t.layers, n), r && t.terrain && n.push({
			command: "setTerrain",
			args: [t.terrain]
		});
	} catch (e) {
		console.warn("Unable to compute style diff:", e), n = [{
			command: "setStyle",
			args: [t]
		}];
	}
	return n;
}
var h = class {
	constructor(e, t, n, r, i = "error") {
		this.message = (e ? `${e}: ` : "") + n, r && (this.identifier = r), this.severity = i, t != null && t.__line__ && (this.line = t.__line__);
	}
}, re = class {
	constructor(e) {
		this.error = e, this.message = e.message;
		let t = e.message.match(/line (\d+)/);
		this.line = t ? parseInt(t[1], 10) : 0;
	}
}, ie = { kind: "null" }, g = { kind: "number" }, _ = { kind: "string" }, v = { kind: "boolean" }, y = { kind: "color" }, ae = { kind: "projectionDefinition" }, b = { kind: "object" }, x = { kind: "value" }, oe = { kind: "error" }, se = { kind: "collator" }, ce = { kind: "formatted" }, le = { kind: "padding" }, ue = { kind: "colorArray" }, de = { kind: "numberArray" }, fe = { kind: "resolvedImage" }, pe = { kind: "variableAnchorOffsetCollection" };
function S(e, t) {
	return {
		kind: "array",
		itemType: e,
		N: t
	};
}
function C(e) {
	if (e.kind === "array") {
		let t = C(e.itemType);
		return typeof e.N == "number" ? `array<${t}, ${e.N}>` : e.itemType.kind === "value" ? "array" : `array<${t}>`;
	}
	return e.kind;
}
var me = [
	ie,
	g,
	_,
	v,
	y,
	ae,
	ce,
	b,
	S(x),
	le,
	de,
	ue,
	fe,
	pe
];
function he(e, t) {
	if (t.kind === "error") return null;
	if (e.kind === "array") {
		if (t.kind === "array" && (t.N === 0 && t.itemType.kind === "value" || !he(e.itemType, t.itemType)) && (typeof e.N != "number" || e.N === t.N)) return null;
	} else if (e.kind === t.kind) return null;
	else if (e.kind === "value") {
		for (let e of me) if (!he(e, t)) return null;
	}
	return `Expected ${C(e)} but found ${C(t)} instead.`;
}
function ge(e, t) {
	return t.some((t) => t.kind === e.kind);
}
function w(e, t) {
	return t.some((t) => t === "null" ? e === null : t === "array" ? Array.isArray(e) : t === "object" ? e && !Array.isArray(e) && typeof e == "object" : t === typeof e);
}
function T(e, t) {
	return e.kind === "array" && t.kind === "array" ? e.itemType.kind === t.itemType.kind && typeof e.N == "number" : e.kind === t.kind;
}
var _e = .96422, ve = 1, ye = .82521, be = 4 / 29, xe = 6 / 29, Se = 3 * xe * xe, Ce = xe * xe * xe, we = Math.PI / 180, Te = 180 / Math.PI;
function Ee(e) {
	return e %= 360, e < 0 && (e += 360), e;
}
function De([e, t, n, r]) {
	e = Oe(e), t = Oe(t), n = Oe(n);
	let i, a, o = ke((.2225045 * e + .7168786 * t + .0606169 * n) / ve);
	e === t && t === n ? i = a = o : (i = ke((.4360747 * e + .3850649 * t + .1430804 * n) / _e), a = ke((.0139322 * e + .0971045 * t + .7141733 * n) / ye));
	let s = 116 * o - 16;
	return [
		s < 0 ? 0 : s,
		500 * (i - o),
		200 * (o - a),
		r
	];
}
function Oe(e) {
	return e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function ke(e) {
	return e > Ce ? e ** (1 / 3) : e / Se + be;
}
function Ae([e, t, n, r]) {
	let i = (e + 16) / 116, a = isNaN(t) ? i : i + t / 500, o = isNaN(n) ? i : i - n / 200;
	return i = ve * Me(i), a = _e * Me(a), o = ye * Me(o), [
		je(3.1338561 * a - 1.6168667 * i - .4906146 * o),
		je(-.9787684 * a + 1.9161415 * i + .033454 * o),
		je(.0719453 * a - .2289914 * i + 1.4052427 * o),
		r
	];
}
function je(e) {
	return e = e <= .00304 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055, e < 0 ? 0 : e > 1 ? 1 : e;
}
function Me(e) {
	return e > xe ? e * e * e : Se * (e - be);
}
function Ne(e) {
	let [t, n, r, i] = De(e), a = Math.sqrt(n * n + r * r);
	return [
		Math.round(a * 1e4) ? Ee(Math.atan2(r, n) * Te) : NaN,
		a,
		t,
		i
	];
}
function Pe([e, t, n, r]) {
	return e = isNaN(e) ? 0 : e * we, Ae([
		n,
		Math.cos(e) * t,
		Math.sin(e) * t,
		r
	]);
}
function Fe([e, t, n, r]) {
	e = Ee(e), t /= 100, n /= 100;
	function i(r) {
		let i = (r + e / 30) % 12, a = t * Math.min(n, 1 - n);
		return n - a * Math.max(-1, Math.min(i - 3, 9 - i, 1));
	}
	return [
		i(0),
		i(8),
		i(4),
		r
	];
}
var Ie = Object.hasOwn || function(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
};
function Le(e, t) {
	return Ie(e, t) ? e[t] : void 0;
}
function Re(e) {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t = Le(Ue, e);
	if (t) {
		let [e, n, r] = t;
		return [
			e / 255,
			n / 255,
			r / 255,
			1
		];
	}
	if (e.startsWith("#") && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e)) {
		let t = e.length < 6 ? 1 : 2, n = 1;
		return [
			ze(e.slice(n, n += t)),
			ze(e.slice(n, n += t)),
			ze(e.slice(n, n += t)),
			ze(e.slice(n, n + t) || "ff")
		];
	}
	if (e.startsWith("rgb")) {
		let t = e.match(/^rgba?\(\s*([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
		if (t) {
			let [e, n, r, i, a, o, s, c, l, u, d, f] = t, p = [
				i || " ",
				s || " ",
				u
			].join("");
			if (p === "  " || p === "  /" || p === ",," || p === ",,,") {
				let e = [
					r,
					o,
					l
				].join(""), t = e === "%%%" ? 100 : e === "" ? 255 : 0;
				if (t) {
					let e = [
						Ve(+n / t, 0, 1),
						Ve(+a / t, 0, 1),
						Ve(+c / t, 0, 1),
						d ? Be(+d, f) : 1
					];
					if (He(e)) return e;
				}
			}
			return;
		}
	}
	let n = e.match(/^hsla?\(\s*([\de.+-]+)(?:deg)?(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
	if (n) {
		let [e, t, r, i, a, o, s, c, l] = n, u = [
			r || " ",
			a || " ",
			s
		].join("");
		if (u === "  " || u === "  /" || u === ",," || u === ",,,") {
			let e = [
				+t,
				Ve(+i, 0, 100),
				Ve(+o, 0, 100),
				c ? Be(+c, l) : 1
			];
			if (He(e)) return Fe(e);
		}
	}
}
function ze(e) {
	return parseInt(e.padEnd(2, e), 16) / 255;
}
function Be(e, t) {
	return Ve(t ? e / 100 : e, 0, 1);
}
function Ve(e, t, n) {
	return Math.min(Math.max(t, e), n);
}
function He(e) {
	return !e.some(Number.isNaN);
}
var Ue = {
	aliceblue: [
		240,
		248,
		255
	],
	antiquewhite: [
		250,
		235,
		215
	],
	aqua: [
		0,
		255,
		255
	],
	aquamarine: [
		127,
		255,
		212
	],
	azure: [
		240,
		255,
		255
	],
	beige: [
		245,
		245,
		220
	],
	bisque: [
		255,
		228,
		196
	],
	black: [
		0,
		0,
		0
	],
	blanchedalmond: [
		255,
		235,
		205
	],
	blue: [
		0,
		0,
		255
	],
	blueviolet: [
		138,
		43,
		226
	],
	brown: [
		165,
		42,
		42
	],
	burlywood: [
		222,
		184,
		135
	],
	cadetblue: [
		95,
		158,
		160
	],
	chartreuse: [
		127,
		255,
		0
	],
	chocolate: [
		210,
		105,
		30
	],
	coral: [
		255,
		127,
		80
	],
	cornflowerblue: [
		100,
		149,
		237
	],
	cornsilk: [
		255,
		248,
		220
	],
	crimson: [
		220,
		20,
		60
	],
	cyan: [
		0,
		255,
		255
	],
	darkblue: [
		0,
		0,
		139
	],
	darkcyan: [
		0,
		139,
		139
	],
	darkgoldenrod: [
		184,
		134,
		11
	],
	darkgray: [
		169,
		169,
		169
	],
	darkgreen: [
		0,
		100,
		0
	],
	darkgrey: [
		169,
		169,
		169
	],
	darkkhaki: [
		189,
		183,
		107
	],
	darkmagenta: [
		139,
		0,
		139
	],
	darkolivegreen: [
		85,
		107,
		47
	],
	darkorange: [
		255,
		140,
		0
	],
	darkorchid: [
		153,
		50,
		204
	],
	darkred: [
		139,
		0,
		0
	],
	darksalmon: [
		233,
		150,
		122
	],
	darkseagreen: [
		143,
		188,
		143
	],
	darkslateblue: [
		72,
		61,
		139
	],
	darkslategray: [
		47,
		79,
		79
	],
	darkslategrey: [
		47,
		79,
		79
	],
	darkturquoise: [
		0,
		206,
		209
	],
	darkviolet: [
		148,
		0,
		211
	],
	deeppink: [
		255,
		20,
		147
	],
	deepskyblue: [
		0,
		191,
		255
	],
	dimgray: [
		105,
		105,
		105
	],
	dimgrey: [
		105,
		105,
		105
	],
	dodgerblue: [
		30,
		144,
		255
	],
	firebrick: [
		178,
		34,
		34
	],
	floralwhite: [
		255,
		250,
		240
	],
	forestgreen: [
		34,
		139,
		34
	],
	fuchsia: [
		255,
		0,
		255
	],
	gainsboro: [
		220,
		220,
		220
	],
	ghostwhite: [
		248,
		248,
		255
	],
	gold: [
		255,
		215,
		0
	],
	goldenrod: [
		218,
		165,
		32
	],
	gray: [
		128,
		128,
		128
	],
	green: [
		0,
		128,
		0
	],
	greenyellow: [
		173,
		255,
		47
	],
	grey: [
		128,
		128,
		128
	],
	honeydew: [
		240,
		255,
		240
	],
	hotpink: [
		255,
		105,
		180
	],
	indianred: [
		205,
		92,
		92
	],
	indigo: [
		75,
		0,
		130
	],
	ivory: [
		255,
		255,
		240
	],
	khaki: [
		240,
		230,
		140
	],
	lavender: [
		230,
		230,
		250
	],
	lavenderblush: [
		255,
		240,
		245
	],
	lawngreen: [
		124,
		252,
		0
	],
	lemonchiffon: [
		255,
		250,
		205
	],
	lightblue: [
		173,
		216,
		230
	],
	lightcoral: [
		240,
		128,
		128
	],
	lightcyan: [
		224,
		255,
		255
	],
	lightgoldenrodyellow: [
		250,
		250,
		210
	],
	lightgray: [
		211,
		211,
		211
	],
	lightgreen: [
		144,
		238,
		144
	],
	lightgrey: [
		211,
		211,
		211
	],
	lightpink: [
		255,
		182,
		193
	],
	lightsalmon: [
		255,
		160,
		122
	],
	lightseagreen: [
		32,
		178,
		170
	],
	lightskyblue: [
		135,
		206,
		250
	],
	lightslategray: [
		119,
		136,
		153
	],
	lightslategrey: [
		119,
		136,
		153
	],
	lightsteelblue: [
		176,
		196,
		222
	],
	lightyellow: [
		255,
		255,
		224
	],
	lime: [
		0,
		255,
		0
	],
	limegreen: [
		50,
		205,
		50
	],
	linen: [
		250,
		240,
		230
	],
	magenta: [
		255,
		0,
		255
	],
	maroon: [
		128,
		0,
		0
	],
	mediumaquamarine: [
		102,
		205,
		170
	],
	mediumblue: [
		0,
		0,
		205
	],
	mediumorchid: [
		186,
		85,
		211
	],
	mediumpurple: [
		147,
		112,
		219
	],
	mediumseagreen: [
		60,
		179,
		113
	],
	mediumslateblue: [
		123,
		104,
		238
	],
	mediumspringgreen: [
		0,
		250,
		154
	],
	mediumturquoise: [
		72,
		209,
		204
	],
	mediumvioletred: [
		199,
		21,
		133
	],
	midnightblue: [
		25,
		25,
		112
	],
	mintcream: [
		245,
		255,
		250
	],
	mistyrose: [
		255,
		228,
		225
	],
	moccasin: [
		255,
		228,
		181
	],
	navajowhite: [
		255,
		222,
		173
	],
	navy: [
		0,
		0,
		128
	],
	oldlace: [
		253,
		245,
		230
	],
	olive: [
		128,
		128,
		0
	],
	olivedrab: [
		107,
		142,
		35
	],
	orange: [
		255,
		165,
		0
	],
	orangered: [
		255,
		69,
		0
	],
	orchid: [
		218,
		112,
		214
	],
	palegoldenrod: [
		238,
		232,
		170
	],
	palegreen: [
		152,
		251,
		152
	],
	paleturquoise: [
		175,
		238,
		238
	],
	palevioletred: [
		219,
		112,
		147
	],
	papayawhip: [
		255,
		239,
		213
	],
	peachpuff: [
		255,
		218,
		185
	],
	peru: [
		205,
		133,
		63
	],
	pink: [
		255,
		192,
		203
	],
	plum: [
		221,
		160,
		221
	],
	powderblue: [
		176,
		224,
		230
	],
	purple: [
		128,
		0,
		128
	],
	rebeccapurple: [
		102,
		51,
		153
	],
	red: [
		255,
		0,
		0
	],
	rosybrown: [
		188,
		143,
		143
	],
	royalblue: [
		65,
		105,
		225
	],
	saddlebrown: [
		139,
		69,
		19
	],
	salmon: [
		250,
		128,
		114
	],
	sandybrown: [
		244,
		164,
		96
	],
	seagreen: [
		46,
		139,
		87
	],
	seashell: [
		255,
		245,
		238
	],
	sienna: [
		160,
		82,
		45
	],
	silver: [
		192,
		192,
		192
	],
	skyblue: [
		135,
		206,
		235
	],
	slateblue: [
		106,
		90,
		205
	],
	slategray: [
		112,
		128,
		144
	],
	slategrey: [
		112,
		128,
		144
	],
	snow: [
		255,
		250,
		250
	],
	springgreen: [
		0,
		255,
		127
	],
	steelblue: [
		70,
		130,
		180
	],
	tan: [
		210,
		180,
		140
	],
	teal: [
		0,
		128,
		128
	],
	thistle: [
		216,
		191,
		216
	],
	tomato: [
		255,
		99,
		71
	],
	turquoise: [
		64,
		224,
		208
	],
	violet: [
		238,
		130,
		238
	],
	wheat: [
		245,
		222,
		179
	],
	white: [
		255,
		255,
		255
	],
	whitesmoke: [
		245,
		245,
		245
	],
	yellow: [
		255,
		255,
		0
	],
	yellowgreen: [
		154,
		205,
		50
	]
};
function E(e, t, n) {
	return e + n * (t - e);
}
function We(e, t, n) {
	return e.map((e, r) => E(e, t[r], n));
}
function Ge(e) {
	return e === "rgb" || e === "hcl" || e === "lab";
}
var D = class e {
	constructor(e, t, n, r = 1, i = !0) {
		this.r = e, this.g = t, this.b = n, this.a = r, i || (this.r *= r, this.g *= r, this.b *= r, r || this.overwriteGetter("rgb", [
			e,
			t,
			n,
			r
		]));
	}
	static {
		this.black = new e(0, 0, 0, 1);
	}
	static {
		this.white = new e(1, 1, 1, 1);
	}
	static {
		this.transparent = new e(0, 0, 0, 0);
	}
	static {
		this.red = new e(1, 0, 0, 1);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t != "string") return;
		let n = Re(t);
		if (n) return new e(...n, !1);
	}
	get rgb() {
		let { r: e, g: t, b: n, a: r } = this, i = r || Infinity;
		return this.overwriteGetter("rgb", [
			e / i,
			t / i,
			n / i,
			r
		]);
	}
	get hcl() {
		return this.overwriteGetter("hcl", Ne(this.rgb));
	}
	get lab() {
		return this.overwriteGetter("lab", De(this.rgb));
	}
	overwriteGetter(e, t) {
		return Object.defineProperty(this, e, { value: t }), t;
	}
	toString() {
		let [e, t, n, r] = this.rgb;
		return `rgba(${[
			e,
			t,
			n
		].map((e) => Math.round(e * 255)).join(",")},${r})`;
	}
	static interpolate(t, n, r, i = "rgb") {
		switch (i) {
			case "rgb": {
				let [i, a, o, s] = We(t.rgb, n.rgb, r);
				return new e(i, a, o, s, !1);
			}
			case "hcl": {
				let [i, a, o, s] = t.hcl, [c, l, u, d] = n.hcl, f, p;
				if (!isNaN(i) && !isNaN(c)) {
					let e = c - i;
					c > i && e > 180 ? e -= 360 : c < i && i - c > 180 && (e += 360), f = i + r * e;
				} else isNaN(i) ? isNaN(c) ? f = NaN : (f = c, (o === 1 || o === 0) && (p = l)) : (f = i, (u === 1 || u === 0) && (p = a));
				let [ee, te, m, ne] = Pe([
					f,
					p ?? E(a, l, r),
					E(o, u, r),
					E(s, d, r)
				]);
				return new e(ee, te, m, ne, !1);
			}
			case "lab": {
				let [i, a, o, s] = Ae(We(t.lab, n.lab, r));
				return new e(i, a, o, s, !1);
			}
		}
	}
}, Ke = [
	"bottom",
	"center",
	"top"
], qe = class {
	constructor(e, t, n, r, i, a) {
		this.text = e, this.image = t, this.scale = n, this.fontStack = r, this.textColor = i, this.verticalAlign = a;
	}
}, O = class e {
	constructor(e) {
		this.sections = e;
	}
	static fromString(t) {
		return new e([new qe(t, null, null, null, null, null)]);
	}
	isEmpty() {
		return this.sections.length === 0 || !this.sections.some((e) => e.text.length !== 0 || e.image && e.image.name.length !== 0);
	}
	static factory(t) {
		return t instanceof e ? t : e.fromString(t);
	}
	toString() {
		return this.sections.length === 0 ? "" : this.sections.map((e) => e.text).join("");
	}
}, k = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([
			t,
			t,
			t,
			t
		]);
		if (Array.isArray(t) && !(t.length < 1 || t.length > 4)) {
			for (let e of t) if (typeof e != "number") return;
			switch (t.length) {
				case 1:
					t = [
						t[0],
						t[0],
						t[0],
						t[0]
					];
					break;
				case 2:
					t = [
						t[0],
						t[1],
						t[0],
						t[1]
					];
					break;
				case 3: t = [
					t[0],
					t[1],
					t[2],
					t[1]
				];
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(We(t.values, n.values, r));
	}
}, A = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([t]);
		if (Array.isArray(t)) {
			for (let e of t) if (typeof e != "number") return;
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(We(t.values, n.values, r));
	}
}, j = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "string") {
			let n = D.parse(t);
			return n ? new e([n]) : void 0;
		}
		if (!Array.isArray(t)) return;
		let n = [];
		for (let e of t) {
			if (typeof e != "string") return;
			let t = D.parse(e);
			if (!t) return;
			n.push(t);
		}
		return new e(n);
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i = "rgb") {
		let a = [];
		if (t.values.length != n.values.length) throw Error(`colorArray: Arrays have mismatched length (${t.values.length} vs. ${n.values.length}), cannot interpolate.`);
		for (let e = 0; e < t.values.length; e++) a.push(D.interpolate(t.values[e], n.values[e], r, i));
		return new e(a);
	}
}, M = class extends Error {
	constructor(e, t) {
		super(e), this.name = "RuntimeError", this.path = t;
	}
	toJSON() {
		return this.message;
	}
}, Je = /* @__PURE__ */ new Set([
	"center",
	"left",
	"right",
	"top",
	"bottom",
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
]), N = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (!(!Array.isArray(t) || t.length < 1 || t.length % 2 != 0)) {
			for (let e = 0; e < t.length; e += 2) {
				let n = t[e], r = t[e + 1];
				if (typeof n != "string" || !Je.has(n) || !Array.isArray(r) || r.length !== 2 || typeof r[0] != "number" || typeof r[1] != "number") return;
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i) {
		let a = t.values, o = n.values;
		if (a.length !== o.length) throw new M(`Cannot interpolate values of different length. from: ${t.toString()}, to: ${n.toString()}`, i);
		let s = [];
		for (let e = 0; e < a.length; e += 2) {
			if (a[e] !== o[e]) throw new M(`Cannot interpolate values containing mismatched anchors. from[${e}]: ${a[e]}, to[${e}]: ${o[e]}`, i);
			s.push(a[e]);
			let [t, n] = a[e + 1], [c, l] = o[e + 1];
			s.push([E(t, c, r), E(n, l, r)]);
		}
		return new e(s);
	}
}, P = class e {
	constructor(e) {
		this.name = e.name, this.available = e.available;
	}
	toString() {
		return this.name;
	}
	static fromString(t) {
		return t ? new e({
			name: t,
			available: !1
		}) : null;
	}
}, F = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.transition = n;
	}
	toString() {
		return this.from === this.to && this.transition === 1 ? this.from : JSON.stringify([
			this.from,
			this.to,
			this.transition
		]);
	}
	static interpolate(t, n, r) {
		return new e(t, n, r);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (Array.isArray(t) && t.length === 3 && typeof t[0] == "string" && typeof t[1] == "string" && typeof t[2] == "number") return new e(t[0], t[1], t[2]);
		if (typeof t == "object" && typeof t.from == "string" && typeof t.to == "string" && typeof t.transition == "number") return new e(t.from, t.to, t.transition);
		if (typeof t == "string") return new e(t, t, 1);
	}
}, Ye = class {
	constructor(e, t, n) {
		this.sensitivity = e ? t ? "variant" : "case" : t ? "accent" : "base", this.locale = n, this.collator = new Intl.Collator(this.locale ? this.locale : [], {
			sensitivity: this.sensitivity,
			usage: "search"
		});
	}
	compare(e, t) {
		return this.collator.compare(e, t);
	}
	resolvedLocale() {
		return new Intl.Collator(this.locale ? this.locale : []).resolvedOptions().locale;
	}
};
function Xe(e, t, n, r) {
	return typeof e == "number" && e >= 0 && e <= 255 && typeof t == "number" && t >= 0 && t <= 255 && typeof n == "number" && n >= 0 && n <= 255 ? r === void 0 || typeof r == "number" && r >= 0 && r <= 1 ? null : `Invalid rgba value [${[
		e,
		t,
		n,
		r
	].join(", ")}]: 'a' must be between 0 and 1.` : `Invalid rgba value [${(typeof r == "number" ? [
		e,
		t,
		n,
		r
	] : [
		e,
		t,
		n
	]).join(", ")}]: 'r', 'g', and 'b' must be between 0 and 255.`;
}
function Ze(e) {
	if (e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e instanceof F || e instanceof D || e instanceof Ye || e instanceof O || e instanceof k || e instanceof A || e instanceof j || e instanceof N || e instanceof P) return !0;
	if (Array.isArray(e)) {
		for (let t of e) if (!Ze(t)) return !1;
		return !0;
	}
	if (typeof e == "object") {
		for (let t in e) if (!Ze(e[t])) return !1;
		return !0;
	}
	return !1;
}
function I(e) {
	if (e === null) return ie;
	if (typeof e == "string") return _;
	if (typeof e == "boolean") return v;
	if (typeof e == "number") return g;
	if (e instanceof D) return y;
	if (e instanceof F) return ae;
	if (e instanceof Ye) return se;
	if (e instanceof O) return ce;
	if (e instanceof k) return le;
	if (e instanceof A) return de;
	if (e instanceof j) return ue;
	if (e instanceof N) return pe;
	if (e instanceof P) return fe;
	if (Array.isArray(e)) {
		let t = e.length, n;
		for (let t of e) {
			let e = I(t);
			if (!n) n = e;
			else if (n === e) continue;
			else {
				n = x;
				break;
			}
		}
		return S(n || x, t);
	}
	return b;
}
function Qe(e) {
	let t = typeof e;
	return e === null ? "" : t === "string" || t === "number" || t === "boolean" ? String(e) : e instanceof D || e instanceof F || e instanceof O || e instanceof k || e instanceof A || e instanceof j || e instanceof N || e instanceof P ? e.toString() : JSON.stringify(e);
}
var $e = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'literal' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!Ze(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = I(r), a = n.expectedType;
		return i.kind === "array" && i.N === 0 && a && a.kind === "array" && (typeof a.N != "number" || a.N === 0) && (i = a), new e(i, r);
	}
	evaluate() {
		return this.value;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, et = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
], tt = class {
	constructor() {
		this.globals = null, this.feature = null, this.featureState = null, this.formattedSection = null, this._parseColorCache = /* @__PURE__ */ new Map(), this.availableImages = null, this.canonical = null;
	}
	id() {
		return this.feature && "id" in this.feature ? this.feature.id : null;
	}
	geometryType() {
		return this.feature ? typeof this.feature.type == "number" ? et[this.feature.type] : this.feature.type : null;
	}
	geometry() {
		return this.feature && "geometry" in this.feature ? this.feature.geometry : null;
	}
	canonicalID() {
		return this.canonical;
	}
	properties() {
		return this.feature && this.feature.properties || {};
	}
	parseColor(e) {
		let t = this._parseColorCache.get(e);
		return t || (t = D.parse(e), this._parseColorCache.set(e, t)), t;
	}
};
function nt(e, t, n) {
	let r = e.length - 1, i = 0, a = r, o = 0, s, c;
	for (; i <= a;) if (o = Math.floor((i + a) / 2), s = e[o], c = e[o + 1], s <= t) {
		if (o === r || t < c) return o;
		i = o + 1;
	} else if (s > t) a = o - 1;
	else throw new M("Input is not a number.", n);
	return 0;
}
var rt = class e {
	constructor(e, t, n, r) {
		this.type = e, this.input = t, this.key = r, this.labels = [], this.outputs = [];
		for (let [e, t] of n) this.labels.push(e), this.outputs.push(t);
	}
	static parse(t, n) {
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		let r = n.parse(t[1], 1, g);
		if (!r) return null;
		let i = [], a = null;
		n.expectedType && n.expectedType.kind !== "value" && (a = n.expectedType);
		for (let e = 1; e < t.length; e += 2) {
			let r = e === 1 ? -Infinity : t[e], o = t[e + 1], s = e, c = e + 1;
			if (typeof r != "number") return n.error("Input/output pairs for \"step\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", s);
			if (i.length && i[i.length - 1][0] >= r) return n.error("Input/output pairs for \"step\" expressions must be arranged with input values in strictly ascending order.", s);
			let l = n.parse(o, c, a);
			if (!l) return null;
			a ||= l.type, i.push([r, l]);
		}
		return new e(a, r, i, n.key);
	}
	evaluate(e) {
		let t = this.labels, n = this.outputs;
		if (t.length === 1) return n[0].evaluate(e);
		let r = this.input.evaluate(e);
		if (r <= t[0]) return n[0].evaluate(e);
		let i = t.length;
		return r >= t[i - 1] ? n[i - 1].evaluate(e) : n[nt(t, r, this.key)].evaluate(e);
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
function it(e, t, n, r) {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c;
	return function(e, t = 1e-6) {
		if (e <= 0) return 0;
		if (e >= 1) return 1;
		let n = e;
		for (let r = 0; r < 8; r++) {
			let r = ((o * n + a) * n + i) * n - e;
			if (Math.abs(r) < t) return ((l * n + c) * n + s) * n;
			let u = (3 * o * n + 2 * a) * n + i;
			if (Math.abs(u) < 1e-6) break;
			n -= r / u;
		}
		let r = 0, u = 1;
		n = e;
		for (let s = 0; s < 20; s++) {
			let s = ((o * n + a) * n + i) * n;
			if (Math.abs(s - e) < t) break;
			e > s ? r = n : u = n, n = (r + u) * .5;
		}
		return ((l * n + c) * n + s) * n;
	};
}
var L = class e {
	constructor(e, t, n, r, i, a) {
		this.type = e, this.operator = t, this.interpolation = n, this.input = r, this.key = a, this.labels = [], this.outputs = [];
		for (let [e, t] of i) this.labels.push(e), this.outputs.push(t);
	}
	static interpolationFactor(e, t, n, r) {
		let i = 0;
		if (e.name === "exponential") i = at(t, e.base, n, r);
		else if (e.name === "linear") i = at(t, 1, n, r);
		else if (e.name === "cubic-bezier") {
			let a = e.controlPoints;
			i = it(a[0], a[1], a[2], a[3])(at(t, 1, n, r));
		}
		return i;
	}
	static parse(t, n) {
		let [r, i, a, ...o] = t;
		if (!Array.isArray(i) || i.length === 0) return n.error("Expected an interpolation type expression.", 1);
		if (i[0] === "linear") i = { name: "linear" };
		else if (i[0] === "exponential") {
			let e = i[1];
			if (typeof e != "number") return n.error("Exponential interpolation requires a numeric base.", 1, 1);
			i = {
				name: "exponential",
				base: e
			};
		} else if (i[0] === "cubic-bezier") {
			let e = i.slice(1);
			if (e.length !== 4 || e.some((e) => typeof e != "number" || e < 0 || e > 1)) return n.error("Cubic bezier interpolation requires four numeric arguments with values between 0 and 1.", 1);
			i = {
				name: "cubic-bezier",
				controlPoints: e
			};
		} else return n.error(`Unknown interpolation type ${String(i[0])}`, 1, 0);
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		if (a = n.parse(a, 2, g), !a) return null;
		let s = [], c = null;
		(r === "interpolate-hcl" || r === "interpolate-lab") && n.expectedType != ue ? c = y : n.expectedType && n.expectedType.kind !== "value" && (c = n.expectedType);
		for (let e = 0; e < o.length; e += 2) {
			let t = o[e], r = o[e + 1], i = e + 3, a = e + 4;
			if (typeof t != "number") return n.error("Input/output pairs for \"interpolate\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", i);
			if (s.length && s[s.length - 1][0] >= t) return n.error("Input/output pairs for \"interpolate\" expressions must be arranged with input values in strictly ascending order.", i);
			let l = n.parse(r, a, c);
			if (!l) return null;
			c ||= l.type, s.push([t, l]);
		}
		return !T(c, g) && !T(c, ae) && !T(c, y) && !T(c, le) && !T(c, de) && !T(c, ue) && !T(c, pe) && !T(c, S(g)) ? n.error(`Type ${C(c)} is not interpolatable.`) : new e(c, r, i, a, s, n.key);
	}
	evaluate(t) {
		let n = this.labels, r = this.outputs;
		if (n.length === 1) return r[0].evaluate(t);
		let i = this.input.evaluate(t);
		if (i <= n[0]) return r[0].evaluate(t);
		let a = n.length;
		if (i >= n[a - 1]) return r[a - 1].evaluate(t);
		let o = nt(n, i, this.key), s = n[o], c = n[o + 1], l = e.interpolationFactor(this.interpolation, i, s, c), u = r[o].evaluate(t), d = r[o + 1].evaluate(t);
		switch (this.operator) {
			case "interpolate": switch (this.type.kind) {
				case "number": return E(u, d, l);
				case "color": return D.interpolate(u, d, l);
				case "padding": return k.interpolate(u, d, l);
				case "colorArray": return j.interpolate(u, d, l);
				case "numberArray": return A.interpolate(u, d, l);
				case "variableAnchorOffsetCollection": return N.interpolate(u, d, l, this.key);
				case "array": return We(u, d, l);
				case "projectionDefinition": return F.interpolate(u, d, l);
			}
			case "interpolate-hcl": switch (this.type.kind) {
				case "color": return D.interpolate(u, d, l, "hcl");
				case "colorArray": return j.interpolate(u, d, l, "hcl");
			}
			case "interpolate-lab": switch (this.type.kind) {
				case "color": return D.interpolate(u, d, l, "lab");
				case "colorArray": return j.interpolate(u, d, l, "lab");
			}
		}
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
function at(e, t, n, r) {
	let i = r - n, a = e - n;
	return i === 0 ? 0 : t === 1 ? a / i : (t ** +a - 1) / (t ** +i - 1);
}
var ot = {
	color: D.interpolate,
	number: E,
	padding: k.interpolate,
	numberArray: A.interpolate,
	colorArray: j.interpolate,
	variableAnchorOffsetCollection: N.interpolate,
	array: We
}, st = class e {
	constructor(e) {
		this.type = ce, this.sections = e;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[1];
		if (!Array.isArray(r) && typeof r == "object") return n.error("First argument must be an image or text section.");
		let i = [], a = !1;
		for (let e = 1; e <= t.length - 1; ++e) {
			let r = t[e];
			if (a && typeof r == "object" && !Array.isArray(r)) {
				a = !1;
				let e = null;
				if (r["font-scale"] && (e = n.parse(r["font-scale"], 1, g), !e)) return null;
				let t = null;
				if (r["text-font"] && (t = n.parse(r["text-font"], 1, S(_)), !t)) return null;
				let o = null;
				if (r["text-color"] && (o = n.parse(r["text-color"], 1, y), !o)) return null;
				let s = null;
				if (r["vertical-align"]) {
					if (typeof r["vertical-align"] == "string" && !Ke.includes(r["vertical-align"])) return n.error(`'vertical-align' must be one of: 'bottom', 'center', 'top' but found '${r["vertical-align"]}' instead.`);
					if (s = n.parse(r["vertical-align"], 1, _), !s) return null;
				}
				let c = i[i.length - 1];
				c.scale = e, c.font = t, c.textColor = o, c.verticalAlign = s;
			} else {
				let r = n.parse(t[e], 1, x);
				if (!r) return null;
				let o = r.type.kind;
				if (o !== "string" && o !== "value" && o !== "null" && o !== "resolvedImage") return n.error("Formatted text type must be 'string', 'value', 'image' or 'null'.");
				a = !0, i.push({
					content: r,
					scale: null,
					font: null,
					textColor: null,
					verticalAlign: null
				});
			}
		}
		return new e(i);
	}
	evaluate(e) {
		return new O(this.sections.map((t) => {
			let n = t.content.evaluate(e);
			return I(n) === fe ? new qe("", n, null, null, null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null) : new qe(Qe(n), null, t.scale ? t.scale.evaluate(e) : null, t.font ? t.font.evaluate(e).join(",") : null, t.textColor ? t.textColor.evaluate(e) : null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null);
		}));
	}
	eachChild(e) {
		for (let t of this.sections) e(t.content), t.scale && e(t.scale), t.font && e(t.font), t.textColor && e(t.textColor), t.verticalAlign && e(t.verticalAlign);
	}
	outputDefined() {
		return !1;
	}
};
function ct(e, t, n = 0, r = e.length - 1, i = ut) {
	for (; r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
			ct(e, t, Math.max(n, Math.floor(t - o * c / a + l)), Math.min(r, Math.floor(t + (a - o) * c / a + l)), i);
		}
		let a = e[t], o = n, s = r;
		for (lt(e, n, t), i(e[r], a) > 0 && lt(e, n, r); o < s;) {
			for (lt(e, o, s), o++, s--; i(e[o], a) < 0;) o++;
			for (; i(e[s], a) > 0;) s--;
		}
		i(e[n], a) === 0 ? lt(e, n, s) : (s++, lt(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
}
function lt(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
function ut(e, t) {
	return e < t ? -1 : +(e > t);
}
function dt(e, t) {
	if (e.length <= 1) return [e];
	let n = [], r, i;
	for (let t of e) {
		let e = pt(t);
		e !== 0 && (t.area = Math.abs(e), i === void 0 && (i = e < 0), i === e < 0 ? (r && n.push(r), r = [t]) : r.push(t));
	}
	if (r && n.push(r), t > 1) for (let e = 0; e < n.length; e++) n[e].length <= t || (ct(n[e], t, 1, n[e].length - 1, ft), n[e] = n[e].slice(0, t));
	return n;
}
function ft(e, t) {
	return t.area - e.area;
}
function pt(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
var mt = {
	string: _,
	number: g,
	boolean: v,
	object: b
}, R = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = 1, i, a = t[0];
		if (a === "array") {
			let e;
			if (t.length > 2) {
				let i = t[1];
				if (typeof i != "string" || !(i in mt) || i === "object") return n.error("The item type argument of \"array\" must be one of string, number, boolean", 1);
				e = mt[i], r++;
			} else e = x;
			let a;
			if (t.length > 3) {
				if (t[2] !== null && (typeof t[2] != "number" || t[2] < 0 || t[2] !== Math.floor(t[2]))) return n.error("The length argument to \"array\" must be a positive integer literal", 2);
				a = t[2], r++;
			}
			i = S(e, a);
		} else {
			if (!mt[a]) throw Error(`Types doesn't contain name = ${a}`);
			i = mt[a];
		}
		let o = [];
		for (; r < t.length; r++) {
			let e = n.parse(t[r], r, x);
			if (!e) return null;
			o.push(e);
		}
		return new e(i, o, n.key);
	}
	evaluate(e) {
		for (let t = 0; t < this.args.length; t++) {
			let n = this.args[t].evaluate(e);
			if (!he(this.type, I(n))) return n;
			if (t === this.args.length - 1) throw new M(`Expected value to be of type ${C(this.type)}, but found ${C(I(n))} instead.`, this.key);
		}
		throw Error();
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, ht = {
	"to-boolean": v,
	"to-color": y,
	"to-number": g,
	"to-string": _
}, gt = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[0];
		if (!ht[r]) throw Error(`Can't parse ${r} as it is not part of the known types`);
		if ((r === "to-boolean" || r === "to-string") && t.length !== 2) return n.error("Expected one argument.");
		let i = ht[r], a = [];
		for (let e = 1; e < t.length; e++) {
			let r = n.parse(t[e], e, x);
			if (!r) return null;
			a.push(r);
		}
		return new e(i, a, n.key);
	}
	evaluate(e) {
		switch (this.type.kind) {
			case "boolean": return !!this.args[0].evaluate(e);
			case "color": {
				let t, n;
				for (let r of this.args) {
					if (t = r.evaluate(e), n = null, t instanceof D) return t;
					if (typeof t == "string") {
						let n = e.parseColor(t);
						if (n) return n;
					} else if (Array.isArray(t) && (n = t.length < 3 || t.length > 4 ? `Invalid rgba value ${JSON.stringify(t)}: expected an array containing either three or four numeric values.` : Xe(t[0], t[1], t[2], t[3]), !n)) return new D(t[0] / 255, t[1] / 255, t[2] / 255, t[3]);
				}
				throw new M(n || `Could not parse color from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "padding": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = k.parse(t);
					if (r) return r;
				}
				throw new M(`Could not parse padding from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "numberArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = A.parse(t);
					if (r) return r;
				}
				throw new M(`Could not parse numberArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "colorArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = j.parse(t);
					if (r) return r;
				}
				throw new M(`Could not parse colorArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "variableAnchorOffsetCollection": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = N.parse(t);
					if (r) return r;
				}
				throw new M(`Could not parse variableAnchorOffsetCollection from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "number": {
				let t = null;
				for (let n of this.args) {
					if (t = n.evaluate(e), t === null) return 0;
					let r = Number(t);
					if (!isNaN(r)) return r;
				}
				throw new M(`Could not convert ${JSON.stringify(t)} to number.`, this.key);
			}
			case "formatted": return O.fromString(Qe(this.args[0].evaluate(e)));
			case "resolvedImage": return P.fromString(Qe(this.args[0].evaluate(e)));
			case "projectionDefinition": {
				let t = this.args[0].evaluate(e);
				if (F.parse(t)) return t;
				throw new M(`Could not parse projectionDefinition from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			default: return Qe(this.args[0].evaluate(e));
		}
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, _t = class e {
	constructor(e, t) {
		this.type = t.type, this.bindings = [].concat(e), this.result = t;
	}
	evaluate(e) {
		return this.result.evaluate(e);
	}
	eachChild(e) {
		for (let t of this.bindings) e(t[1]);
		e(this.result);
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found ${t.length - 1} instead.`);
		let r = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let i = t[e];
			if (typeof i != "string") return n.error(`Expected string, but found ${typeof i} instead.`, e);
			if (/[^a-zA-Z0-9_]/.test(i)) return n.error("Variable names must contain only alphanumeric characters or '_'.", e);
			let a = n.parse(t[e + 1], e + 1);
			if (!a) return null;
			r.push([i, a]);
		}
		let i = n.parse(t[t.length - 1], t.length - 1, n.expectedType, r);
		return i ? new e(r, i) : null;
	}
	outputDefined() {
		return this.result.outputDefined();
	}
}, vt = class e {
	constructor(e, t) {
		this.type = t.type, this.name = e, this.boundExpression = t;
	}
	static parse(t, n) {
		if (t.length !== 2 || typeof t[1] != "string") return n.error("'var' expression requires exactly one string literal argument.");
		let r = t[1];
		return n.scope.has(r) ? new e(r, n.scope.get(r)) : n.error(`Unknown variable "${r}". Make sure "${r}" has been bound in an enclosing "let" expression before using it.`, 1);
	}
	evaluate(e) {
		return this.boundExpression.evaluate(e);
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, yt = class e {
	constructor(e, t, n, r) {
		this.type = e, this.index = t, this.input = n, this.key = r;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, g), i = n.parse(t[2], 2, S(n.expectedType || x));
		if (!r || !i) return null;
		let a = i.type;
		return new e(a.itemType, r, i, n.key);
	}
	evaluate(e) {
		let t = this.index.evaluate(e), n = this.input.evaluate(e);
		if (t < 0) throw new M(`Array index out of bounds: ${t} < 0.`, this.key);
		if (t >= n.length) throw new M(`Array index out of bounds: ${t} > ${n.length - 1}.`, this.key);
		if (t !== Math.floor(t)) throw new M(`Array index must be an integer, but found ${t} instead.`, this.key);
		return n[t];
	}
	eachChild(e) {
		e(this.index), e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, bt = class e {
	constructor(e, t, n) {
		this.needle = e, this.haystack = t, this.key = n, this.type = v;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, x), i = n.parse(t[2], 2, x);
		return !r || !i ? null : ge(r.type, [
			v,
			_,
			g,
			ie,
			x
		]) ? new e(r, i, n.key) : n.error(`Expected first argument to be of type boolean, string, number or null, but found ${C(r.type)} instead`);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!n) return !1;
		if (!w(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new M(`Expected first argument to be of type boolean, string, number or null, but found ${C(I(t))} instead.`, this.key);
		if (!w(n, ["string", "array"])) throw new M(`Expected second argument to be of type array or string, but found ${C(I(n))} instead.`, this.key);
		return n.indexOf(t) >= 0;
	}
	eachChild(e) {
		e(this.needle), e(this.haystack);
	}
	outputDefined() {
		return !0;
	}
}, xt = class e {
	constructor(e, t, n, r) {
		this.needle = e, this.haystack = t, this.key = n, this.fromIndex = r, this.type = g;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, x), i = n.parse(t[2], 2, x);
		if (!r || !i) return null;
		if (!ge(r.type, [
			v,
			_,
			g,
			ie,
			x
		])) return n.error(`Expected first argument to be of type boolean, string, number or null, but found ${C(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, g);
			return a ? new e(r, i, n.key, a) : null;
		}
		return new e(r, i, n.key);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!w(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new M(`Expected first argument to be of type boolean, string, number or null, but found ${C(I(t))} instead.`, this.key);
		let r;
		if (this.fromIndex && (r = this.fromIndex.evaluate(e)), w(n, ["string"])) {
			let e = n.indexOf(t, r);
			return e === -1 ? -1 : [...n.slice(0, e)].length;
		}
		if (w(n, ["array"])) return n.indexOf(t, r);
		throw new M(`Expected second argument to be of type array or string, but found ${C(I(n))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.needle), e(this.haystack), this.fromIndex && e(this.fromIndex);
	}
	outputDefined() {
		return !1;
	}
}, St = class e {
	constructor(e, t, n, r, i, a) {
		this.inputType = e, this.type = t, this.input = n, this.cases = r, this.outputs = i, this.otherwise = a;
	}
	static parse(t, n) {
		if (t.length < 5) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 1) return n.error("Expected an even number of arguments.");
		let r, i;
		n.expectedType && n.expectedType.kind !== "value" && (i = n.expectedType);
		let a = {}, o = [];
		for (let e = 2; e < t.length - 1; e += 2) {
			let s = t[e], c = t[e + 1];
			Array.isArray(s) || (s = [s]);
			let l = n.concat(e);
			if (s.length === 0) return l.error("Expected at least one branch label.");
			for (let e of s) {
				if (typeof e != "number" && typeof e != "string") return l.error("Branch labels must be numbers or strings.");
				if (typeof e == "number" && Math.abs(e) > 2 ** 53 - 1) return l.error(`Branch labels must be integers no larger than ${2 ** 53 - 1}.`);
				if (typeof e == "number" && Math.floor(e) !== e) return l.error("Numeric branch labels must be integer values.");
				if (!r) r = I(e);
				else if (l.checkSubtype(r, I(e))) return null;
				if (a[String(e)] !== void 0) return l.error("Branch labels must be unique.");
				a[String(e)] = o.length;
			}
			let u = n.parse(c, e, i);
			if (!u) return null;
			i ||= u.type, o.push(u);
		}
		let s = n.parse(t[1], 1, x);
		if (!s) return null;
		let c = n.parse(t[t.length - 1], t.length - 1, i);
		return !c || s.type.kind !== "value" && n.concat(1).checkSubtype(r, s.type) ? null : new e(r, i, s, a, o, c);
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		return (I(t) === this.inputType && this.outputs[this.cases[t]] || this.otherwise).evaluate(e);
	}
	eachChild(e) {
		e(this.input), this.outputs.forEach(e), e(this.otherwise);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined()) && this.otherwise.outputDefined();
	}
}, Ct = class e {
	constructor(e, t, n) {
		this.type = e, this.branches = t, this.otherwise = n;
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 0) return n.error("Expected an odd number of arguments.");
		let r;
		n.expectedType && n.expectedType.kind !== "value" && (r = n.expectedType);
		let i = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let a = n.parse(t[e], e, v);
			if (!a) return null;
			let o = n.parse(t[e + 1], e + 1, r);
			if (!o) return null;
			i.push([a, o]), r ||= o.type;
		}
		let a = n.parse(t[t.length - 1], t.length - 1, r);
		if (!a) return null;
		if (!r) throw Error("Can't infer output type");
		return new e(r, i, a);
	}
	evaluate(e) {
		for (let [t, n] of this.branches) if (t.evaluate(e)) return n.evaluate(e);
		return this.otherwise.evaluate(e);
	}
	eachChild(e) {
		for (let [t, n] of this.branches) e(t), e(n);
		e(this.otherwise);
	}
	outputDefined() {
		return this.branches.every(([e, t]) => t.outputDefined()) && this.otherwise.outputDefined();
	}
}, wt = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.input = t, this.beginIndex = n, this.key = r, this.endIndex = i;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, x), i = n.parse(t[2], 2, g);
		if (!r || !i) return null;
		if (!ge(r.type, [
			S(x),
			_,
			x
		])) return n.error(`Expected first argument to be of type array or string, but found ${C(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, g);
			return a ? new e(r.type, r, i, n.key, a) : null;
		}
		return new e(r.type, r, i, n.key);
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = this.beginIndex.evaluate(e), r;
		if (this.endIndex && (r = this.endIndex.evaluate(e)), w(t, ["string"])) return [...t].slice(n, r).join("");
		if (w(t, ["array"])) return t.slice(n, r);
		throw new M(`Expected first argument to be of type array or string, but found ${C(I(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input), e(this.beginIndex), this.endIndex && e(this.endIndex);
	}
	outputDefined() {
		return !1;
	}
}, Tt = class e {
	constructor(e, t) {
		this.type = e, this.args = t;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = null, i = n.expectedType;
		i && i.kind !== "value" && (r = i);
		let a = [];
		for (let e of t.slice(1)) {
			let t = n.parse(e, 1 + a.length, r, void 0, { typeAnnotation: "omit" });
			if (!t) return null;
			r ||= t.type, a.push(t);
		}
		if (!r) throw Error("No output type");
		return i && a.some((e) => he(i, e.type)) ? new e(x, a) : new e(r, a);
	}
	evaluate(e) {
		let t = null, n = 0, r;
		for (let i of this.args) if (n++, t = i.evaluate(e), t && t instanceof P && !t.available && (r ||= t.name, t = null, n === this.args.length && (t = r)), t !== null) break;
		return t;
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
};
function Et(e, t) {
	return e === "==" || e === "!=" ? t.kind === "boolean" || t.kind === "string" || t.kind === "number" || t.kind === "null" || t.kind === "value" : t.kind === "string" || t.kind === "number" || t.kind === "value";
}
function Dt(e, t, n) {
	return t === n;
}
function Ot(e, t, n) {
	return t !== n;
}
function kt(e, t, n) {
	return t < n;
}
function At(e, t, n) {
	return t > n;
}
function jt(e, t, n) {
	return t <= n;
}
function Mt(e, t, n) {
	return t >= n;
}
function Nt(e, t, n, r) {
	return r.compare(t, n) === 0;
}
function Pt(e, t, n, r) {
	return !Nt(e, t, n, r);
}
function Ft(e, t, n, r) {
	return r.compare(t, n) < 0;
}
function It(e, t, n, r) {
	return r.compare(t, n) > 0;
}
function Lt(e, t, n, r) {
	return r.compare(t, n) <= 0;
}
function Rt(e, t, n, r) {
	return r.compare(t, n) >= 0;
}
function zt(e, t, n) {
	let r = e !== "==" && e !== "!=";
	return class i {
		constructor(e, t, n, r) {
			this.lhs = e, this.rhs = t, this.key = n, this.collator = r, this.type = v, this.hasUntypedArgument = e.type.kind === "value" || t.type.kind === "value";
		}
		static parse(e, t) {
			if (e.length !== 3 && e.length !== 4) return t.error("Expected two or three arguments.");
			let n = e[0], a = t.parse(e[1], 1, x);
			if (!a) return null;
			if (!Et(n, a.type)) return t.concat(1).error(`"${n}" comparisons are not supported for type '${C(a.type)}'.`);
			let o = t.parse(e[2], 2, x);
			if (!o) return null;
			if (!Et(n, o.type)) return t.concat(2).error(`"${n}" comparisons are not supported for type '${C(o.type)}'.`);
			if (a.type.kind !== o.type.kind && a.type.kind !== "value" && o.type.kind !== "value") return t.error(`Cannot compare types '${C(a.type)}' and '${C(o.type)}'.`);
			r && (a.type.kind === "value" && o.type.kind !== "value" ? a = new R(o.type, [a], t.key) : a.type.kind !== "value" && o.type.kind === "value" && (o = new R(a.type, [o], t.key)));
			let s = null;
			if (e.length === 4) {
				if (a.type.kind !== "string" && o.type.kind !== "string" && a.type.kind !== "value" && o.type.kind !== "value") return t.error("Cannot use collator to compare non-string types.");
				if (s = t.parse(e[3], 3, se), !s) return null;
			}
			return new i(a, o, t.key, s);
		}
		evaluate(i) {
			let a = this.lhs.evaluate(i), o = this.rhs.evaluate(i);
			if (r && this.hasUntypedArgument) {
				let t = I(a), n = I(o);
				if (t.kind !== n.kind || t.kind !== "string" && t.kind !== "number") throw new M(`Expected arguments for "${e}" to be (string, string) or (number, number), but found (${t.kind}, ${n.kind}) instead.`, this.key);
			}
			if (this.collator && !r && this.hasUntypedArgument) {
				let e = I(a), n = I(o);
				if (e.kind !== "string" || n.kind !== "string") return t(i, a, o);
			}
			return this.collator ? n(i, a, o, this.collator.evaluate(i)) : t(i, a, o);
		}
		eachChild(e) {
			e(this.lhs), e(this.rhs), this.collator && e(this.collator);
		}
		outputDefined() {
			return !0;
		}
	};
}
var Bt = zt("==", Dt, Nt), Vt = zt("!=", Ot, Pt), Ht = zt("<", kt, Ft), Ut = zt(">", At, It), Wt = zt("<=", jt, Lt), Gt = zt(">=", Mt, Rt), Kt = class e {
	constructor(e, t, n) {
		this.type = se, this.locale = n, this.caseSensitive = e, this.diacriticSensitive = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected one argument.");
		let r = t[1];
		if (typeof r != "object" || Array.isArray(r)) return n.error("Collator options argument must be an object.");
		let i = n.parse(r["case-sensitive"] !== void 0 && r["case-sensitive"], 1, v);
		if (!i) return null;
		let a = n.parse(r["diacritic-sensitive"] !== void 0 && r["diacritic-sensitive"], 1, v);
		if (!a) return null;
		let o = null;
		return r.locale && (o = n.parse(r.locale, 1, _), !o) ? null : new e(i, a, o);
	}
	evaluate(e) {
		return new Ye(this.caseSensitive.evaluate(e), this.diacriticSensitive.evaluate(e), this.locale ? this.locale.evaluate(e) : null);
	}
	eachChild(e) {
		e(this.caseSensitive), e(this.diacriticSensitive), this.locale && e(this.locale);
	}
	outputDefined() {
		return !1;
	}
}, qt = class e {
	constructor(e, t, n, r, i, a) {
		this.type = _, this.number = e, this.locale = t, this.currency = n, this.unit = r, this.minFractionDigits = i, this.maxFractionDigits = a;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, g);
		if (!r) return null;
		let i = t[2];
		if (typeof i != "object" || Array.isArray(i)) return n.error("NumberFormat options argument must be an object.");
		let a = null;
		if (i.locale && (a = n.parse(i.locale, 1, _), !a)) return null;
		let o = null;
		if (i.currency && (o = n.parse(i.currency, 1, _), !o)) return null;
		let s = null;
		if (i.unit && (s = n.parse(i.unit, 1, _), !s)) return null;
		if (o && s) return n.error("NumberFormat options `currency` and `unit` are mutually exclusive");
		let c = null;
		if (i["min-fraction-digits"] && (c = n.parse(i["min-fraction-digits"], 1, g), !c)) return null;
		let l = null;
		return i["max-fraction-digits"] && (l = n.parse(i["max-fraction-digits"], 1, g), !l) ? null : new e(r, a, o, s, c, l);
	}
	evaluate(e) {
		return new Intl.NumberFormat(this.locale ? this.locale.evaluate(e) : [], {
			style: this.currency ? "currency" : this.unit ? "unit" : "decimal",
			currency: this.currency ? this.currency.evaluate(e) : void 0,
			unit: this.unit ? this.unit.evaluate(e) : void 0,
			minimumFractionDigits: this.minFractionDigits ? this.minFractionDigits.evaluate(e) : void 0,
			maximumFractionDigits: this.maxFractionDigits ? this.maxFractionDigits.evaluate(e) : void 0
		}).format(this.number.evaluate(e));
	}
	eachChild(e) {
		e(this.number), this.locale && e(this.locale), this.currency && e(this.currency), this.unit && e(this.unit), this.minFractionDigits && e(this.minFractionDigits), this.maxFractionDigits && e(this.maxFractionDigits);
	}
	outputDefined() {
		return !1;
	}
}, Jt = class e {
	constructor(e) {
		this.type = fe, this.input = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, _);
		return r ? new e(r) : n.error("No image name provided.");
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = P.fromString(t);
		return n && e.availableImages && (n.available = e.availableImages.indexOf(t) > -1), n;
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, Yt = class e {
	constructor(e, t) {
		this.input = e, this.key = t, this.type = g;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1);
		return r ? r.type.kind !== "array" && r.type.kind !== "string" && r.type.kind !== "value" ? n.error(`Expected argument of type string or array, but found ${C(r.type)} instead.`) : new e(r, n.key) : null;
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		if (typeof t == "string") return [...t].length;
		if (Array.isArray(t)) return t.length;
		throw new M(`Expected value to be of type string or array, but found ${C(I(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, z = 8192;
function Xt(e, t) {
	let n = Qt(e[0]), r = en(e[1]), i = 2 ** t.z;
	return [Math.round(n * i * z), Math.round(r * i * z)];
}
function Zt(e, t) {
	let n = 2 ** t.z, r = (e[0] / z + t.x) / n, i = (e[1] / z + t.y) / n;
	return [$t(r), tn(i)];
}
function Qt(e) {
	return (180 + e) / 360;
}
function $t(e) {
	return e * 360 - 180;
}
function en(e) {
	return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360;
}
function tn(e) {
	return 360 / Math.PI * Math.atan(Math.exp((180 - e * 360) * Math.PI / 180)) - 90;
}
function nn(e, t) {
	e[0] = Math.min(e[0], t[0]), e[1] = Math.min(e[1], t[1]), e[2] = Math.max(e[2], t[0]), e[3] = Math.max(e[3], t[1]);
}
function rn(e, t) {
	return !(e[0] <= t[0] || e[2] >= t[2] || e[1] <= t[1] || e[3] >= t[3]);
}
function an(e, t, n) {
	return t[1] > e[1] != n[1] > e[1] && e[0] < (n[0] - t[0]) * (e[1] - t[1]) / (n[1] - t[1]) + t[0];
}
function on(e, t, n) {
	let r = e[0] - t[0], i = e[1] - t[1], a = e[0] - n[0], o = e[1] - n[1];
	return r * o - a * i === 0 && r * a <= 0 && i * o <= 0;
}
function sn(e, t, n, r) {
	let i = [t[0] - e[0], t[1] - e[1]];
	return pn([r[0] - n[0], r[1] - n[1]], i) !== 0 && !!(mn(e, t, n, r) && mn(n, r, e, t));
}
function cn(e, t, n) {
	for (let r of n) for (let n = 0; n < r.length - 1; ++n) if (sn(e, t, r[n], r[n + 1])) return !0;
	return !1;
}
function ln(e, t, n = !1) {
	let r = !1;
	for (let i of t) for (let t = 0; t < i.length - 1; t++) {
		if (on(e, i[t], i[t + 1])) return n;
		an(e, i[t], i[t + 1]) && (r = !r);
	}
	return r;
}
function un(e, t) {
	for (let n of t) if (ln(e, n)) return !0;
	return !1;
}
function dn(e, t) {
	for (let n of e) if (!ln(n, t)) return !1;
	for (let n = 0; n < e.length - 1; ++n) if (cn(e[n], e[n + 1], t)) return !1;
	return !0;
}
function fn(e, t) {
	for (let n of t) if (dn(e, n)) return !0;
	return !1;
}
function pn(e, t) {
	return e[0] * t[1] - e[1] * t[0];
}
function mn(e, t, n, r) {
	let i = e[0] - n[0], a = e[1] - n[1], o = t[0] - n[0], s = t[1] - n[1], c = r[0] - n[0], l = r[1] - n[1], u = i * l - c * a, d = o * l - c * s;
	return u > 0 && d < 0 || u < 0 && d > 0;
}
function hn(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = [];
		for (let r = 0; r < e[i].length; r++) {
			let o = Xt(e[i][r], n);
			nn(t, o), a.push(o);
		}
		r.push(a);
	}
	return r;
}
function gn(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = hn(e[i], t, n);
		r.push(a);
	}
	return r;
}
function _n(e, t, n, r) {
	if (e[0] < n[0] || e[0] > n[2]) {
		let t = r * .5, i = e[0] - n[0] > t ? -r : n[0] - e[0] > t ? r : 0;
		i === 0 && (i = e[0] - n[2] > t ? -r : n[2] - e[0] > t ? r : 0), e[0] += i;
	}
	nn(t, e);
}
function vn(e) {
	e[0] = e[1] = Infinity, e[2] = e[3] = -Infinity;
}
function yn(e, t, n, r) {
	let i = 2 ** r.z * z, a = [r.x * z, r.y * z], o = [];
	for (let r of e) for (let e of r) {
		let r = [e.x + a[0], e.y + a[1]];
		_n(r, t, n, i), o.push(r);
	}
	return o;
}
function bn(e, t, n, r) {
	let i = 2 ** r.z * z, a = [r.x * z, r.y * z], o = [];
	for (let n of e) {
		let e = [];
		for (let r of n) {
			let n = [r.x + a[0], r.y + a[1]];
			nn(t, n), e.push(n);
		}
		o.push(e);
	}
	if (t[2] - t[0] <= i / 2) {
		vn(t);
		for (let e of o) for (let r of e) _n(r, t, n, i);
	}
	return o;
}
function xn(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = hn(t.coordinates, r, i), o = yn(e.geometry(), n, r, i);
		if (!rn(n, r)) return !1;
		for (let e of o) if (!ln(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = gn(t.coordinates, r, i), o = yn(e.geometry(), n, r, i);
		if (!rn(n, r)) return !1;
		for (let e of o) if (!un(e, a)) return !1;
	}
	return !0;
}
function Sn(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = hn(t.coordinates, r, i), o = bn(e.geometry(), n, r, i);
		if (!rn(n, r)) return !1;
		for (let e of o) if (!dn(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = gn(t.coordinates, r, i), o = bn(e.geometry(), n, r, i);
		if (!rn(n, r)) return !1;
		for (let e of o) if (!fn(e, a)) return !1;
	}
	return !0;
}
var Cn = class e {
	constructor(e, t) {
		this.type = v, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'within' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (Ze(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") {
				let t = [];
				for (let e of n.features) {
					let { type: n, coordinates: r } = e.geometry;
					n === "Polygon" && t.push(r), n === "MultiPolygon" && t.push(...r);
				}
				if (t.length) return new e(n, {
					type: "MultiPolygon",
					coordinates: t
				});
			} else if (n.type === "Feature") {
				let t = n.geometry.type;
				if (t === "Polygon" || t === "MultiPolygon") return new e(n, n.geometry);
			} else if (n.type === "Polygon" || n.type === "MultiPolygon") return new e(n, n);
		}
		return n.error("'within' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return xn(e, this.geometries);
			if (e.geometryType() === "LineString") return Sn(e, this.geometries);
		}
		return !1;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, wn = class {
	constructor(e = [], t = (e, t) => e < t ? -1 : +(e > t)) {
		if (this.data = e, this.length = this.data.length, this.compare = t, this.length > 0) for (let e = (this.length >> 1) - 1; e >= 0; e--) this._down(e);
	}
	push(e) {
		this.data.push(e), this._up(this.length++);
	}
	pop() {
		if (this.length === 0) return;
		let e = this.data[0], t = this.data.pop();
		return --this.length > 0 && (this.data[0] = t, this._down(0)), e;
	}
	peek() {
		return this.data[0];
	}
	_up(e) {
		let { data: t, compare: n } = this, r = t[e];
		for (; e > 0;) {
			let i = e - 1 >> 1, a = t[i];
			if (n(r, a) >= 0) break;
			t[e] = a, e = i;
		}
		t[e] = r;
	}
	_down(e) {
		let { data: t, compare: n } = this, r = this.length >> 1, i = t[e];
		for (; e < r;) {
			let r = (e << 1) + 1, a = r + 1;
			if (a < this.length && n(t[a], t[r]) < 0 && (r = a), n(t[r], i) >= 0) break;
			t[e] = t[r], e = r;
		}
		t[e] = i;
	}
}, Tn = 6378.137, En = .0066943799901413165, Dn = Math.PI / 180, On = class {
	constructor(e) {
		let t = Dn * Tn * 1e3, n = Math.cos(e * Dn), r = 1 / (1 - En * (1 - n * n)), i = Math.sqrt(r);
		this.kx = t * i * n, this.ky = t * i * r * .9933056200098587;
	}
	distance(e, t) {
		let n = this.wrap(e[0] - t[0]) * this.kx, r = (e[1] - t[1]) * this.ky;
		return Math.sqrt(n * n + r * r);
	}
	pointOnLine(e, t) {
		let n = Infinity, r, i, a, o;
		for (let s = 0; s < e.length - 1; s++) {
			let c = e[s][0], l = e[s][1], u = this.wrap(e[s + 1][0] - c) * this.kx, d = (e[s + 1][1] - l) * this.ky, f = 0;
			(u !== 0 || d !== 0) && (f = (this.wrap(t[0] - c) * this.kx * u + (t[1] - l) * this.ky * d) / (u * u + d * d), f > 1 ? (c = e[s + 1][0], l = e[s + 1][1]) : f > 0 && (c += u / this.kx * f, l += d / this.ky * f)), u = this.wrap(t[0] - c) * this.kx, d = (t[1] - l) * this.ky;
			let p = u * u + d * d;
			p < n && (n = p, r = c, i = l, a = s, o = f);
		}
		return {
			point: [r, i],
			index: a,
			t: Math.max(0, Math.min(1, o))
		};
	}
	wrap(e) {
		for (; e < -180;) e += 360;
		for (; e > 180;) e -= 360;
		return e;
	}
}, kn = 100, An = 50;
function jn(e, t) {
	return t[0] - e[0];
}
function Mn(e) {
	return e[1] - e[0] + 1;
}
function B(e, t) {
	return e[1] >= e[0] && e[1] < t;
}
function Nn(e, t) {
	if (e[0] > e[1]) return [null, null];
	let n = Mn(e);
	if (t) {
		if (n === 2) return [e, null];
		let t = Math.floor(n / 2);
		return [[e[0], e[0] + t], [e[0] + t, e[1]]];
	}
	if (n === 1) return [e, null];
	let r = Math.floor(n / 2) - 1;
	return [[e[0], e[0] + r], [e[0] + r + 1, e[1]]];
}
function Pn(e, t) {
	if (!B(t, e.length)) return [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let r = t[0]; r <= t[1]; ++r) nn(n, e[r]);
	return n;
}
function Fn(e) {
	let t = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let n of e) for (let e of n) nn(t, e);
	return t;
}
function In(e) {
	return e[0] !== -Infinity && e[1] !== -Infinity && e[2] !== Infinity && e[3] !== Infinity;
}
function Ln(e, t, n) {
	if (!In(e) || !In(t)) return NaN;
	let r = 0, i = 0;
	return e[2] < t[0] && (r = t[0] - e[2]), e[0] > t[2] && (r = e[0] - t[2]), e[1] > t[3] && (i = e[1] - t[3]), e[3] < t[1] && (i = t[1] - e[3]), n.distance([0, 0], [r, i]);
}
function V(e, t, n) {
	let r = n.pointOnLine(t, e);
	return n.distance(e, r.point);
}
function Rn(e, t, n, r, i) {
	let a = Math.min(V(e, [n, r], i), V(t, [n, r], i)), o = Math.min(V(n, [e, t], i), V(r, [e, t], i));
	return Math.min(a, o);
}
function zn(e, t, n, r, i) {
	if (!(B(t, e.length) && B(r, n.length))) return Infinity;
	let a = Infinity;
	for (let o = t[0]; o < t[1]; ++o) {
		let t = e[o], s = e[o + 1];
		for (let e = r[0]; e < r[1]; ++e) {
			let r = n[e], o = n[e + 1];
			if (sn(t, s, r, o)) return 0;
			a = Math.min(a, Rn(t, s, r, o, i));
		}
	}
	return a;
}
function Bn(e, t, n, r, i) {
	if (!(B(t, e.length) && B(r, n.length))) return NaN;
	let a = Infinity;
	for (let o = t[0]; o <= t[1]; ++o) for (let t = r[0]; t <= r[1]; ++t) if (a = Math.min(a, i.distance(e[o], n[t])), a === 0) return a;
	return a;
}
function Vn(e, t, n) {
	if (ln(e, t, !0)) return 0;
	let r = Infinity;
	for (let i of t) {
		let t = i[0], a = i[i.length - 1];
		if (t !== a && (r = Math.min(r, V(e, [a, t], n)), r === 0)) return r;
		let o = n.pointOnLine(i, e);
		if (r = Math.min(r, n.distance(e, o.point)), r === 0) return r;
	}
	return r;
}
function Hn(e, t, n, r) {
	if (!B(t, e.length)) return NaN;
	for (let r = t[0]; r <= t[1]; ++r) if (ln(e[r], n, !0)) return 0;
	let i = Infinity;
	for (let a = t[0]; a < t[1]; ++a) {
		let t = e[a], o = e[a + 1];
		for (let e of n) for (let n = 0, a = e.length, s = a - 1; n < a; s = n++) {
			let a = e[s], c = e[n];
			if (sn(t, o, a, c)) return 0;
			i = Math.min(i, Rn(t, o, a, c, r));
		}
	}
	return i;
}
function Un(e, t) {
	for (let n of e) for (let e of n) if (ln(e, t, !0)) return !0;
	return !1;
}
function Wn(e, t, n, r = Infinity) {
	let i = Fn(e), a = Fn(t);
	if (r !== Infinity && Ln(i, a, n) >= r) return r;
	if (rn(i, a)) {
		if (Un(e, t)) return 0;
	} else if (Un(t, e)) return 0;
	let o = Infinity;
	for (let r of e) for (let e = 0, i = r.length, a = i - 1; e < i; a = e++) {
		let i = r[a], s = r[e];
		for (let e of t) for (let t = 0, r = e.length, a = r - 1; t < r; a = t++) {
			let r = e[a], c = e[t];
			if (sn(i, s, r, c)) return 0;
			o = Math.min(o, Rn(i, s, r, c, n));
		}
	}
	return o;
}
function Gn(e, t, n, r, i, a) {
	if (!a) return;
	let o = Ln(Pn(r, a), i, n);
	o < t && e.push([
		o,
		a,
		[0, 0]
	]);
}
function Kn(e, t, n, r, i, a, o) {
	if (!a || !o) return;
	let s = Ln(Pn(r, a), Pn(i, o), n);
	s < t && e.push([
		s,
		a,
		o
	]);
}
function qn(e, t, n, r, i = Infinity) {
	let a = Math.min(r.distance(e[0], n[0][0]), i);
	if (a === 0) return a;
	let o = new wn([[
		0,
		[0, e.length - 1],
		[0, 0]
	]], jn), s = Fn(n);
	for (; o.length > 0;) {
		let i = o.pop();
		if (i[0] >= a) continue;
		let c = i[1], l = t ? An : kn;
		if (Mn(c) <= l) {
			if (!B(c, e.length)) return NaN;
			if (t) {
				let t = Hn(e, c, n, r);
				if (isNaN(t) || t === 0) return t;
				a = Math.min(a, t);
			} else for (let t = c[0]; t <= c[1]; ++t) {
				let i = Vn(e[t], n, r);
				if (a = Math.min(a, i), a === 0) return 0;
			}
		} else {
			let n = Nn(c, t);
			Gn(o, a, r, e, s, n[0]), Gn(o, a, r, e, s, n[1]);
		}
	}
	return a;
}
function Jn(e, t, n, r, i, a = Infinity) {
	let o = Math.min(a, i.distance(e[0], n[0]));
	if (o === 0) return o;
	let s = new wn([[
		0,
		[0, e.length - 1],
		[0, n.length - 1]
	]], jn);
	for (; s.length > 0;) {
		let a = s.pop();
		if (a[0] >= o) continue;
		let c = a[1], l = a[2], u = t ? An : kn, d = r ? An : kn;
		if (Mn(c) <= u && Mn(l) <= d) {
			if (!B(c, e.length) && B(l, n.length)) return NaN;
			let a;
			if (t && r) a = zn(e, c, n, l, i), o = Math.min(o, a);
			else if (t && !r) {
				let t = e.slice(c[0], c[1] + 1);
				for (let e = l[0]; e <= l[1]; ++e) if (a = V(n[e], t, i), o = Math.min(o, a), o === 0) return o;
			} else if (!t && r) {
				let t = n.slice(l[0], l[1] + 1);
				for (let n = c[0]; n <= c[1]; ++n) if (a = V(e[n], t, i), o = Math.min(o, a), o === 0) return o;
			} else a = Bn(e, c, n, l, i), o = Math.min(o, a);
		} else {
			let a = Nn(c, t), u = Nn(l, r);
			Kn(s, o, i, e, n, a[0], u[0]), Kn(s, o, i, e, n, a[0], u[1]), Kn(s, o, i, e, n, a[1], u[0]), Kn(s, o, i, e, n, a[1], u[1]);
		}
	}
	return o;
}
function Yn(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => Zt([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new On(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, Jn(r, !1, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, Jn(r, !1, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, qn(r, !1, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function Xn(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => Zt([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new On(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, Jn(r, !0, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, Jn(r, !0, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, qn(r, !0, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function Zn(e, t) {
	let n = e.geometry();
	if (n.length === 0 || n[0].length === 0) return NaN;
	let r = dt(n, 0).map((t) => t.map((t) => t.map((t) => Zt([t.x, t.y], e.canonical)))), i = new On(r[0][0][0][1]), a = Infinity;
	for (let e of t) for (let t of r) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, qn([e.coordinates], !1, t, i, a));
				break;
			case "LineString":
				a = Math.min(a, qn(e.coordinates, !0, t, i, a));
				break;
			case "Polygon": a = Math.min(a, Wn(t, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function Qn(e) {
	return e.type === "MultiPolygon" ? e.coordinates.map((e) => ({
		type: "Polygon",
		coordinates: e
	})) : e.type === "MultiLineString" ? e.coordinates.map((e) => ({
		type: "LineString",
		coordinates: e
	})) : e.type === "MultiPoint" ? e.coordinates.map((e) => ({
		type: "Point",
		coordinates: e
	})) : [e];
}
var $n = class e {
	constructor(e, t) {
		this.type = g, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'distance' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (Ze(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") return new e(n, n.features.map((e) => Qn(e.geometry)).flat());
			if (n.type === "Feature") return new e(n, Qn(n.geometry));
			if ("type" in n && "coordinates" in n) return new e(n, Qn(n));
		}
		return n.error("'distance' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return Yn(e, this.geometries);
			if (e.geometryType() === "LineString") return Xn(e, this.geometries);
			if (e.geometryType() === "Polygon") return Zn(e, this.geometries);
		}
		return NaN;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, er = class e {
	constructor(e) {
		let t = null;
		for (let n of e) if (!t) t = n.type;
		else if (t === n.type) continue;
		else {
			t = x;
			break;
		}
		this.type = S(t ?? x, e.length), this.arr = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'semiliteral' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!Ze(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = I(r);
		if (i.kind === "array") {
			let t = r, i = n.concat(1), a = [];
			for (let e = 0; e < t.length; e++) {
				let n = i.parse(t[e], e, x);
				if (!n) return null;
				a.push(n);
			}
			return new e(a);
		}
		return new $e(i, r);
	}
	evaluate(e) {
		return this.arr.map((t) => t.evaluate(e));
	}
	eachChild(e) {
		this.arr.forEach(e);
	}
	outputDefined() {
		return this.arr.every((e) => e.outputDefined());
	}
}, tr = class e {
	constructor(e) {
		this.key = e, this.type = x;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = t[1];
		return r == null ? n.error("Global state property must be defined.") : typeof r == "string" ? new e(r) : n.error(`Global state property must be string, but found ${typeof t[1]} instead.`);
	}
	evaluate(e) {
		let t = e.globals?.globalState;
		return !t || Object.keys(t).length === 0 ? null : Le(t, this.key) ?? null;
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, nr = {
	"==": Bt,
	"!=": Vt,
	">": Ut,
	"<": Ht,
	">=": Gt,
	"<=": Wt,
	array: R,
	at: yt,
	boolean: R,
	case: Ct,
	coalesce: Tt,
	collator: Kt,
	format: st,
	image: Jt,
	in: bt,
	"index-of": xt,
	interpolate: L,
	"interpolate-hcl": L,
	"interpolate-lab": L,
	length: Yt,
	let: _t,
	literal: $e,
	match: St,
	number: R,
	"number-format": qt,
	object: R,
	semiliteral: er,
	slice: wt,
	step: rt,
	string: R,
	"to-boolean": gt,
	"to-color": gt,
	"to-number": gt,
	"to-string": gt,
	var: vt,
	within: Cn,
	distance: $n,
	"global-state": tr
}, H = class extends Error {
	constructor(e, t) {
		super(t), this.message = t, this.key = e;
	}
}, rr = class e {
	constructor(e, t = []) {
		this.parent = e, this.bindings = {};
		for (let [e, n] of t) this.bindings[e] = n;
	}
	concat(t) {
		return new e(this, t);
	}
	get(e) {
		if (this.bindings[e]) return this.bindings[e];
		if (this.parent) return this.parent.get(e);
		throw Error(`${e} not found in scope.`);
	}
	has(e) {
		return this.bindings[e] ? !0 : this.parent ? this.parent.has(e) : !1;
	}
}, ir = class e {
	constructor(e, t, n = [], r, i = new rr(), a = []) {
		this.registry = e, this.path = n, this.key = n.map((e) => `[${e}]`).join(""), this.scope = i, this.errors = a, this.expectedType = r, this._isConstant = t;
	}
	parse(e, t, n, r, i = {}) {
		return t == null ? this._parse(e, i) : this.concat(t, n, r)._parse(e, i);
	}
	_parse(e, t) {
		(e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number") && (e = ["literal", e]);
		let n = this.key;
		function r(e, t, r) {
			return r === "assert" ? new R(t, [e], n) : r === "coerce" ? new gt(t, [e], n) : e;
		}
		if (Array.isArray(e)) {
			if (e.length === 0) return this.error("Expected an array with at least one element. If you wanted a literal array, use [\"literal\", []].");
			let n = e[0];
			if (typeof n != "string") return this.error(`Expression name must be a string, but found ${typeof n} instead. If you wanted a literal array, use ["literal", [...]].`, 0), null;
			let i = this.registry[n];
			if (i) {
				let n = i.parse(e, this);
				if (!n) return null;
				if (this.expectedType) {
					let e = this.expectedType, i = n.type;
					if ((e.kind === "string" || e.kind === "number" || e.kind === "boolean" || e.kind === "object" || e.kind === "array") && i.kind === "value") n = r(n, e, t.typeAnnotation || "assert");
					else if (e.kind === "projectionDefinition" && [
						"string",
						"array",
						"value"
					].includes(i.kind) || [
						"color",
						"formatted",
						"resolvedImage"
					].includes(e.kind) && ["value", "string"].includes(i.kind) || ["padding", "numberArray"].includes(e.kind) && [
						"value",
						"number",
						"array"
					].includes(i.kind) || e.kind === "colorArray" && [
						"value",
						"string",
						"array"
					].includes(i.kind) || e.kind === "variableAnchorOffsetCollection" && ["value", "array"].includes(i.kind)) n = r(n, e, t.typeAnnotation || "coerce");
					else if (this.checkSubtype(e, i)) return null;
				}
				if (!(n instanceof $e) && n.type.kind !== "resolvedImage" && this._isConstant(n)) {
					let e = new tt();
					try {
						n = new $e(n.type, n.evaluate(e));
					} catch (e) {
						return this.error(e.message), null;
					}
				}
				return n;
			}
			return this.error(`Unknown expression "${n}". If you wanted a literal array, use ["literal", [...]].`, 0);
		}
		return e === void 0 ? this.error("'undefined' value invalid. Use null instead.") : typeof e == "object" ? this.error("Bare objects invalid. Use [\"literal\", {...}] instead.") : this.error(`Expected an array, but found ${typeof e} instead.`);
	}
	concat(t, n, r) {
		let i = typeof t == "number" ? this.path.concat(t) : this.path, a = r ? this.scope.concat(r) : this.scope;
		return new e(this.registry, this._isConstant, i, n || null, a, this.errors);
	}
	error(e, ...t) {
		let n = `${this.key}${t.map((e) => `[${e}]`).join("")}`;
		this.errors.push(new H(n, e));
	}
	checkSubtype(e, t) {
		let n = he(e, t);
		return n && this.error(n), n;
	}
}, U = class e {
	constructor(e, t, n, r, i) {
		this.name = e, this.type = t, this._evaluate = n, this.args = r, this.key = i;
	}
	evaluate(e) {
		return this._evaluate(e, this.args, this.key);
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return !1;
	}
	static parse(t, n) {
		let r = t[0], i = e.definitions[r];
		if (!i) return n.error(`Unknown expression "${r}". If you wanted a literal array, use ["literal", [...]].`, 0);
		let a = Array.isArray(i) ? i[0] : i.type, o = Array.isArray(i) ? [[i[1], i[2]]] : i.overloads, s = o.filter(([e]) => !Array.isArray(e) || e.length === t.length - 1), c = null;
		for (let [i, o] of s) {
			c = new ir(n.registry, ur, n.path, null, n.scope);
			let s = [], l = !1;
			for (let e = 1; e < t.length; e++) {
				let n = t[e], r = Array.isArray(i) ? i[e - 1] : i.type, a = c.parse(n, 1 + s.length, r);
				if (!a) {
					l = !0;
					break;
				}
				s.push(a);
			}
			if (!l) {
				if (Array.isArray(i) && i.length !== s.length) c.error(`Expected ${i.length} arguments, but found ${s.length} instead.`);
				else {
					for (let e = 0; e < s.length; e++) {
						let t = Array.isArray(i) ? i[e] : i.type, n = s[e];
						c.concat(e + 1).checkSubtype(t, n.type);
					}
					if (c.errors.length === 0) return new e(r, a, o, s, n.key);
				}
			}
		}
		if (s.length === 1) n.errors.push(...c.errors);
		else {
			let e = (s.length ? s : o).map(([e]) => lr(e)).join(" | "), r = [];
			for (let e = 1; e < t.length; e++) {
				let i = n.parse(t[e], 1 + r.length);
				if (!i) return null;
				r.push(C(i.type));
			}
			n.error(`Expected arguments of type ${e}, but found (${r.join(", ")}) instead.`);
		}
		return null;
	}
	static register(t, n) {
		e.definitions = n;
		for (let r in n) t[r] = e;
	}
};
function ar(e, [t, n, r, i], a) {
	t = t.evaluate(e), n = n.evaluate(e), r = r.evaluate(e);
	let o = i ? i.evaluate(e) : 1, s = Xe(t, n, r, o);
	if (s) throw new M(s, a);
	return new D(t / 255, n / 255, r / 255, o, !1);
}
function or(e, t) {
	return e in t && t[e] !== void 0;
}
function sr(e, t) {
	let n = t[e];
	return n === void 0 ? null : n;
}
function cr(e, t, n, r) {
	for (; n <= r;) {
		let i = n + r >> 1;
		if (t[i] === e) return !0;
		t[i] > e ? r = i - 1 : n = i + 1;
	}
	return !1;
}
function W(e) {
	return { type: e };
}
U.register(nr, {
	error: [
		oe,
		[_],
		(e, [t], n) => {
			throw new M(t.evaluate(e), n);
		}
	],
	typeof: [
		_,
		[x],
		(e, [t]) => C(I(t.evaluate(e)))
	],
	"to-rgba": [
		S(g, 4),
		[y],
		(e, [t]) => {
			let [n, r, i, a] = t.evaluate(e).rgb;
			return [
				n * 255,
				r * 255,
				i * 255,
				a
			];
		}
	],
	rgb: [
		y,
		[
			g,
			g,
			g
		],
		ar
	],
	rgba: [
		y,
		[
			g,
			g,
			g,
			g
		],
		ar
	],
	has: {
		type: v,
		overloads: [[[_], (e, [t]) => or(t.evaluate(e), e.properties())], [[_, b], (e, [t, n]) => or(t.evaluate(e), n.evaluate(e))]]
	},
	get: {
		type: x,
		overloads: [[[_], (e, [t]) => sr(t.evaluate(e), e.properties())], [[_, b], (e, [t, n]) => sr(t.evaluate(e), n.evaluate(e))]]
	},
	"feature-state": [
		x,
		[_],
		(e, [t]) => sr(t.evaluate(e), e.featureState || {})
	],
	properties: [
		b,
		[],
		(e) => e.properties()
	],
	"geometry-type": [
		_,
		[],
		(e) => e.geometryType()
	],
	id: [
		x,
		[],
		(e) => e.id()
	],
	zoom: [
		g,
		[],
		(e) => e.globals.zoom
	],
	"heatmap-density": [
		g,
		[],
		(e) => e.globals.heatmapDensity || 0
	],
	elevation: [
		g,
		[],
		(e) => e.globals.elevation || 0
	],
	"line-progress": [
		g,
		[],
		(e) => e.globals.lineProgress || 0
	],
	accumulated: [
		x,
		[],
		(e) => e.globals.accumulated === void 0 ? null : e.globals.accumulated
	],
	"+": [
		g,
		W(g),
		(e, t) => {
			let n = 0;
			for (let r of t) n += r.evaluate(e);
			return n;
		}
	],
	"*": [
		g,
		W(g),
		(e, t) => {
			let n = 1;
			for (let r of t) n *= r.evaluate(e);
			return n;
		}
	],
	"-": {
		type: g,
		overloads: [[[g, g], (e, [t, n]) => t.evaluate(e) - n.evaluate(e)], [[g], (e, [t]) => -t.evaluate(e)]]
	},
	"/": [
		g,
		[g, g],
		(e, [t, n]) => t.evaluate(e) / n.evaluate(e)
	],
	"%": [
		g,
		[g, g],
		(e, [t, n]) => t.evaluate(e) % n.evaluate(e)
	],
	ln2: [
		g,
		[],
		() => Math.LN2
	],
	pi: [
		g,
		[],
		() => Math.PI
	],
	e: [
		g,
		[],
		() => Math.E
	],
	"^": [
		g,
		[g, g],
		(e, [t, n]) => t.evaluate(e) ** +n.evaluate(e)
	],
	sqrt: [
		g,
		[g],
		(e, [t]) => Math.sqrt(t.evaluate(e))
	],
	log10: [
		g,
		[g],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN10
	],
	ln: [
		g,
		[g],
		(e, [t]) => Math.log(t.evaluate(e))
	],
	log2: [
		g,
		[g],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN2
	],
	sin: [
		g,
		[g],
		(e, [t]) => Math.sin(t.evaluate(e))
	],
	cos: [
		g,
		[g],
		(e, [t]) => Math.cos(t.evaluate(e))
	],
	tan: [
		g,
		[g],
		(e, [t]) => Math.tan(t.evaluate(e))
	],
	asin: [
		g,
		[g],
		(e, [t]) => Math.asin(t.evaluate(e))
	],
	acos: [
		g,
		[g],
		(e, [t]) => Math.acos(t.evaluate(e))
	],
	atan: [
		g,
		[g],
		(e, [t]) => Math.atan(t.evaluate(e))
	],
	min: [
		g,
		W(g),
		(e, t) => Math.min(...t.map((t) => t.evaluate(e)))
	],
	max: [
		g,
		W(g),
		(e, t) => Math.max(...t.map((t) => t.evaluate(e)))
	],
	abs: [
		g,
		[g],
		(e, [t]) => Math.abs(t.evaluate(e))
	],
	round: [
		g,
		[g],
		(e, [t]) => {
			let n = t.evaluate(e);
			return n < 0 ? -Math.round(-n) : Math.round(n);
		}
	],
	floor: [
		g,
		[g],
		(e, [t]) => Math.floor(t.evaluate(e))
	],
	ceil: [
		g,
		[g],
		(e, [t]) => Math.ceil(t.evaluate(e))
	],
	"filter-==": [
		v,
		[_, x],
		(e, [t, n]) => e.properties()[t.value] === n.value
	],
	"filter-id-==": [
		v,
		[x],
		(e, [t]) => e.id() === t.value
	],
	"filter-type-==": [
		v,
		[_],
		(e, [t]) => e.geometryType() === t.value
	],
	"filter-<": [
		v,
		[_, x],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r < i;
		}
	],
	"filter-id-<": [
		v,
		[x],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n < r;
		}
	],
	"filter->": [
		v,
		[_, x],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r > i;
		}
	],
	"filter-id->": [
		v,
		[x],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n > r;
		}
	],
	"filter-<=": [
		v,
		[_, x],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r <= i;
		}
	],
	"filter-id-<=": [
		v,
		[x],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n <= r;
		}
	],
	"filter->=": [
		v,
		[_, x],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r >= i;
		}
	],
	"filter-id->=": [
		v,
		[x],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n >= r;
		}
	],
	"filter-has": [
		v,
		[x],
		(e, [t]) => {
			let n = t.value, r = e.properties();
			return n in r && r[n] !== void 0;
		}
	],
	"filter-has-id": [
		v,
		[],
		(e) => e.id() !== null && e.id() !== void 0
	],
	"filter-type-in": [
		v,
		[S(_)],
		(e, [t]) => t.value.indexOf(e.geometryType()) >= 0
	],
	"filter-id-in": [
		v,
		[S(x)],
		(e, [t]) => t.value.indexOf(e.id()) >= 0
	],
	"filter-in-small": [
		v,
		[_, S(x)],
		(e, [t, n]) => n.value.indexOf(e.properties()[t.value]) >= 0
	],
	"filter-in-large": [
		v,
		[_, S(x)],
		(e, [t, n]) => cr(e.properties()[t.value], n.value, 0, n.value.length - 1)
	],
	all: {
		type: v,
		overloads: [[[v, v], (e, [t, n]) => t.evaluate(e) && n.evaluate(e)], [W(v), (e, t) => {
			for (let n of t) if (!n.evaluate(e)) return !1;
			return !0;
		}]]
	},
	any: {
		type: v,
		overloads: [[[v, v], (e, [t, n]) => t.evaluate(e) || n.evaluate(e)], [W(v), (e, t) => {
			for (let n of t) if (n.evaluate(e)) return !0;
			return !1;
		}]]
	},
	"!": [
		v,
		[v],
		(e, [t]) => !t.evaluate(e)
	],
	"is-supported-script": [
		v,
		[_],
		(e, [t]) => {
			let n = e.globals && e.globals.isSupportedScript;
			return !n || n(t.evaluate(e));
		}
	],
	upcase: [
		_,
		[_],
		(e, [t]) => t.evaluate(e).toUpperCase()
	],
	downcase: [
		_,
		[_],
		(e, [t]) => t.evaluate(e).toLowerCase()
	],
	concat: [
		_,
		W(x),
		(e, t) => t.map((t) => Qe(t.evaluate(e))).join("")
	],
	split: [
		S(_),
		[_, _],
		(e, [t, n]) => t.evaluate(e).split(n.evaluate(e))
	],
	join: [
		_,
		[S(_), _],
		(e, [t, n]) => t.evaluate(e).join(n.evaluate(e))
	],
	"resolved-locale": [
		_,
		[se],
		(e, [t]) => t.evaluate(e).resolvedLocale()
	]
});
function lr(e) {
	return Array.isArray(e) ? `(${e.map(C).join(", ")})` : `(${C(e.type)}...)`;
}
function ur(e) {
	if (e instanceof vt) return ur(e.boundExpression);
	if (e instanceof U && e.name === "error" || e instanceof Kt || e instanceof Cn || e instanceof $n || e instanceof tr) return !1;
	let t = e instanceof gt || e instanceof R, n = !0;
	return e.eachChild((e) => {
		n &&= t ? ur(e) : e instanceof $e;
	}), n ? dr(e) && pr(e, [
		"zoom",
		"heatmap-density",
		"elevation",
		"line-progress",
		"accumulated",
		"is-supported-script"
	]) : !1;
}
function dr(e) {
	if (e instanceof U && (e.name === "get" && e.args.length === 1 || e.name === "feature-state" || e.name === "has" && e.args.length === 1 || e.name === "properties" || e.name === "geometry-type" || e.name === "id" || /^filter-/.test(e.name)) || e instanceof Cn || e instanceof $n) return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !dr(e) && (t = !1);
	}), t;
}
function fr(e) {
	if (e instanceof U && e.name === "feature-state") return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !fr(e) && (t = !1);
	}), t;
}
function pr(e, t) {
	if (e instanceof U && t.indexOf(e.name) >= 0) return !1;
	let n = !0;
	return e.eachChild((e) => {
		n && !pr(e, t) && (n = !1);
	}), n;
}
function mr(e) {
	return e["property-type"] === "data-driven" || e["property-type"] === "cross-faded-data-driven";
}
function hr(e) {
	return !!e.expression && e.expression.parameters.indexOf("zoom") > -1;
}
function gr(e) {
	return !!e.expression && e.expression.interpolated;
}
var _r = /^(.*)-transition$/;
function vr(e, ...t) {
	for (let n of t) for (let t in n) e[t] = n[t];
	return e;
}
function G(e) {
	return e instanceof Number ? "number" : e instanceof String ? "string" : e instanceof Boolean ? "boolean" : Array.isArray(e) ? "array" : e === null ? "null" : typeof e;
}
function yr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && I(e) === b;
}
function br(e) {
	return e;
}
function xr(e) {
	switch (e.type) {
		case "color": return D.parse;
		case "padding": return k.parse;
		case "numberArray": return A.parse;
		case "colorArray": return j.parse;
		default: return null;
	}
}
function Sr(e) {
	switch (e) {
		case "exponential": return Dr;
		case "interval": return Er;
		case "categorical": return Tr;
		case "identity": return Or;
		default: throw Error(`Unknown function type "${e}"`);
	}
}
function Cr(e, t) {
	let n = e.stops && typeof e.stops[0][0] == "object", r = n || e.property !== void 0, i = n || !r, a = e.type || (gr(t) ? "exponential" : "interval"), o = xr(t);
	if (o && (e = vr({}, e), e.stops && (e.stops = e.stops.map((e) => [e[0], o(e[1])])), e.default ? e.default = o(e.default) : e.default = o(t.default)), e.colorSpace && !Ge(e.colorSpace)) throw Error(`Unknown color space: "${e.colorSpace}"`);
	let s = Sr(a), c, l;
	if (a === "categorical") {
		c = Object.create(null);
		for (let t of e.stops) c[t[0]] = t[1];
		l = typeof e.stops[0][0];
	}
	if (n) {
		let n = {}, r = [];
		for (let t = 0; t < e.stops.length; t++) {
			let i = e.stops[t], a = i[0].zoom;
			n[a] === void 0 && (n[a] = {
				zoom: a,
				type: e.type,
				property: e.property,
				default: e.default,
				stops: []
			}, r.push(a)), n[a].stops.push([i[0].value, i[1]]);
		}
		let i = [];
		for (let e of r) i.push([n[e].zoom, Cr(n[e], t)]);
		let a = { name: "linear" };
		return {
			kind: "composite",
			interpolationType: a,
			interpolationFactor: L.interpolationFactor.bind(void 0, a),
			zoomStops: i.map((e) => e[0]),
			evaluate({ zoom: n }, r) {
				return Dr({
					stops: i,
					base: e.base
				}, t, n).evaluate(n, r);
			}
		};
	}
	if (i) {
		let n = a === "exponential" ? {
			name: "exponential",
			base: e.base === void 0 ? 1 : e.base
		} : null;
		return {
			kind: "camera",
			interpolationType: n,
			interpolationFactor: L.interpolationFactor.bind(void 0, n),
			zoomStops: e.stops.map((e) => e[0]),
			evaluate: ({ zoom: n }) => s(e, t, n, c, l)
		};
	}
	return {
		kind: "source",
		evaluate(n, r) {
			let i = r && r.properties ? r.properties[e.property] : void 0;
			return i === void 0 ? wr(e.default, t.default) : s(e, t, i, c, l);
		}
	};
}
function wr(e, t, n) {
	if (e !== void 0) return e;
	if (t !== void 0) return t;
	if (n !== void 0) return n;
}
function Tr(e, t, n, r, i) {
	return wr(typeof n === i ? r[n] : void 0, e.default, t.default);
}
function Er(e, t, n) {
	if (G(n) !== "number") return wr(e.default, t.default);
	let r = e.stops.length;
	if (r === 1 || n <= e.stops[0][0]) return e.stops[0][1];
	if (n >= e.stops[r - 1][0]) return e.stops[r - 1][1];
	let i = nt(e.stops.map((e) => e[0]), n, "");
	return e.stops[i][1];
}
function Dr(e, t, n) {
	let r = e.base === void 0 ? 1 : e.base;
	if (G(n) !== "number") return wr(e.default, t.default);
	let i = e.stops.length;
	if (i === 1 || n <= e.stops[0][0]) return e.stops[0][1];
	if (n >= e.stops[i - 1][0]) return e.stops[i - 1][1];
	let a = nt(e.stops.map((e) => e[0]), n, ""), o = kr(n, r, e.stops[a][0], e.stops[a + 1][0]), s = e.stops[a][1], c = e.stops[a + 1][1], l = ot[t.type] || br;
	return typeof s.evaluate == "function" ? { evaluate(...t) {
		let n = s.evaluate.apply(void 0, t), r = c.evaluate.apply(void 0, t);
		if (n !== void 0 && r !== void 0) return l(n, r, o, e.colorSpace);
	} } : l(s, c, o, e.colorSpace);
}
function Or(e, t, n) {
	switch (t.type) {
		case "color":
			n = D.parse(n);
			break;
		case "formatted":
			n = O.fromString(n.toString());
			break;
		case "resolvedImage":
			n = P.fromString(n.toString());
			break;
		case "padding":
			n = k.parse(n);
			break;
		case "colorArray":
			n = j.parse(n);
			break;
		case "numberArray":
			n = A.parse(n);
			break;
		default: G(n) !== t.type && (t.type !== "enum" || !t.values[n]) && (n = void 0);
	}
	return wr(n, e.default, t.default);
}
function kr(e, t, n, r) {
	let i = r - n, a = e - n;
	return i === 0 ? 0 : t === 1 ? a / i : (t ** +a - 1) / (t ** +i - 1);
}
function Ar(e) {
	return {
		result: "success",
		value: e
	};
}
function jr(e) {
	return {
		result: "error",
		value: e
	};
}
var Mr = class {
	constructor(e, t, n, r) {
		this.expression = e, this._warningHistory = {}, this._evaluator = new tt(), this._defaultValue = n ? Kr(n) : null, this._enumValues = n && n.type === "enum" ? n.values : null, this._globalState = r, this._rootKey = t;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = K(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t, this._evaluator.featureState = n, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a, this.expression.evaluate(this._evaluator);
	}
	evaluate(e, t, n, r, i, a) {
		this._globalState && (e = K(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t || null, this._evaluator.featureState = n || null, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a || null;
		try {
			let e = this.expression.evaluate(this._evaluator);
			if (e == null || typeof e == "number" && e !== e) return this._defaultValue;
			if (this._enumValues && !(e in this._enumValues)) throw new M(`Expected value to be one of ${Object.keys(this._enumValues).map((e) => JSON.stringify(e)).join(", ")}, but found ${JSON.stringify(e)} instead.`, "");
			return e;
		} catch (e) {
			let t = e instanceof M ? e.path : "", n = `${t}|${e.message}`;
			return this._warningHistory[n] || (this._warningHistory[n] = !0, typeof console < "u" && console.warn(Nr(this._rootKey, t, e.message, this._defaultValue))), this._defaultValue;
		}
	}
};
function Nr(e, t, n, r) {
	return `${e}${t}: ${n}${r == null ? "" : ` Falling back to ${String(r)}.`}`;
}
function Pr(e) {
	if (!e) throw Error("rootKey must identify the location of the expression in the style JSON, e.g. \"layers[3].paint.line-width\".");
}
function Fr(e) {
	return Array.isArray(e) && e.length > 0 && typeof e[0] == "string" && e[0] in nr;
}
function Ir(e, t, n, r) {
	Pr(t);
	let i = new ir(nr, ur, [], n ? Gr(n) : void 0), a = i.parse(e, void 0, void 0, void 0, n && n.type === "string" ? { typeAnnotation: "coerce" } : void 0);
	return a ? Ar(new Mr(a, t, n, r)) : jr(i.errors);
}
var Lr = class {
	constructor(e, t, n) {
		this.kind = e, this._styleExpression = t, this.isStateDependent = e !== "constant" && !fr(t.expression), this.globalStateRefs = Wr(t.expression), this._globalState = n;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = K(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = K(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
}, Rr = class {
	constructor(e, t, n, r, i) {
		this.kind = e, this.zoomStops = n, this._styleExpression = t, this.isStateDependent = e !== "camera" && !fr(t.expression), this.globalStateRefs = Wr(t.expression), this.interpolationType = r, this._globalState = i;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = K(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = K(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
	interpolationFactor(e, t, n) {
		return this.interpolationType ? L.interpolationFactor(this.interpolationType, e, t, n) : 0;
	}
};
function zr(e) {
	return e._styleExpression !== void 0;
}
function Br(e, t, n, r) {
	let i = Ir(e, t, n, r);
	if (i.result === "error") return i;
	let a = i.value.expression, o = dr(a);
	if (!o && !mr(n)) return jr([new H("", "data expressions not supported")]);
	let s = pr(a, ["zoom"]);
	if (!s && !hr(n)) return jr([new H("", "zoom expressions not supported")]);
	let c = Ur(a);
	if (!c && !s) return jr([new H("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.")]);
	if (c instanceof H) return jr([c]);
	if (c instanceof L && !gr(n)) return jr([new H("", "\"interpolate\" expressions cannot be used with this property")]);
	if (!c) return Ar(o ? new Lr("constant", i.value, r) : new Lr("source", i.value, r));
	let l = c instanceof L ? c.interpolation : void 0;
	return Ar(o ? new Rr("camera", i.value, c.labels, l, r) : new Rr("composite", i.value, c.labels, l, r));
}
var Vr = class e {
	constructor(e, t, n) {
		this.isStateDependent = !1, this.globalStateRefs = /* @__PURE__ */ new Set(), this._globalState = null, Pr(t), this._parameters = e, this._specification = n, this._rootKey = t, this._defaultValue = Kr(n), this._warningHistory = {};
		let r = Cr(this._parameters, this._specification);
		this.kind = r.kind, this.interpolationFactor = r.interpolationFactor, this.zoomStops = r.zoomStops, this.interpolationType = r.interpolationType, this._innerEvaluate = r.evaluate;
	}
	evaluate(e, t) {
		try {
			return this._innerEvaluate(e, t);
		} catch (e) {
			let t = e instanceof Error ? e.message : String(e), n = `|${t}`;
			return this._warningHistory[n] || (this._warningHistory[n] = !0, typeof console < "u" && console.warn(Nr(this._rootKey, "", t, this._defaultValue))), this._defaultValue;
		}
	}
	static deserialize(t) {
		return new e(t._parameters, t._rootKey, t._specification);
	}
	static serialize(e) {
		return {
			_parameters: e._parameters,
			_specification: e._specification,
			_rootKey: e._rootKey
		};
	}
};
function Hr(e, t, n, r) {
	if (yr(e)) return new Vr(e, t, n);
	if (Fr(e)) {
		let i = Br(e, t, n, r);
		if (i.result === "error") throw Error(i.value.map((e) => `${e.key}: ${e.message}`).join(", "));
		return i.value;
	}
	{
		let t = e;
		return n.type === "color" && typeof e == "string" ? t = D.parse(e) : n.type === "padding" && (typeof e == "number" || Array.isArray(e)) ? t = k.parse(e) : n.type === "numberArray" && (typeof e == "number" || Array.isArray(e)) ? t = A.parse(e) : n.type === "colorArray" && (typeof e == "string" || Array.isArray(e)) ? t = j.parse(e) : n.type === "variableAnchorOffsetCollection" && Array.isArray(e) ? t = N.parse(e) : n.type === "projectionDefinition" && typeof e == "string" && (t = F.parse(e)), {
			globalStateRefs: /* @__PURE__ */ new Set(),
			_globalState: null,
			kind: "constant",
			evaluate: () => t
		};
	}
}
function Ur(e) {
	let t = null;
	if (e instanceof _t) t = Ur(e.result);
	else if (e instanceof Tt) {
		for (let n of e.args) if (t = Ur(n), t) break;
	} else (e instanceof rt || e instanceof L) && e.input instanceof U && e.input.name === "zoom" && (t = e);
	return t instanceof H || e.eachChild((e) => {
		let n = Ur(e);
		n instanceof H ? t = n : !t && n ? t = new H("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.") : t && n && t !== n && (t = new H("", "Only one zoom-based \"step\" or \"interpolate\" subexpression may be used in an expression."));
	}), t;
}
function Wr(e, t = /* @__PURE__ */ new Set()) {
	return e instanceof tr && t.add(e.key), e.eachChild((e) => {
		Wr(e, t);
	}), t;
}
function Gr(e) {
	let t = {
		color: y,
		string: _,
		number: g,
		enum: _,
		boolean: v,
		formatted: ce,
		padding: le,
		numberArray: de,
		colorArray: ue,
		projectionDefinition: ae,
		resolvedImage: fe,
		variableAnchorOffsetCollection: pe
	};
	return e.type === "array" ? S(t[e.value] || x, e.length) : t[e.type];
}
function Kr(e) {
	if (e.type === "color" && yr(e.default)) return new D(0, 0, 0, 0);
	switch (e.type) {
		case "color": return D.parse(e.default) || null;
		case "padding": return k.parse(e.default) || null;
		case "numberArray": return A.parse(e.default) || null;
		case "colorArray": return j.parse(e.default) || null;
		case "variableAnchorOffsetCollection": return N.parse(e.default) || null;
		case "projectionDefinition": return F.parse(e.default) || null;
		default: return e.default === void 0 ? null : e.default;
	}
}
function K(e, t) {
	let { zoom: n, heatmapDensity: r, elevation: i, lineProgress: a, isSupportedScript: o, accumulated: s } = e ?? {};
	return {
		zoom: n,
		heatmapDensity: r,
		elevation: i,
		lineProgress: a,
		isSupportedScript: o,
		accumulated: s,
		globalState: t
	};
}
function qr(e) {
	let t = !1;
	for (let n of e) {
		let e = Jr(n);
		if (e === "expression") return "expression";
		e === "legacy" && (t = !0);
	}
	return t ? "legacy" : "neutral";
}
function Jr(e) {
	if (typeof e == "boolean") return "neutral";
	if (!Array.isArray(e) || e.length === 0) return "legacy";
	switch (e[0]) {
		case "has": return e.length < 2 || e[1] === "$id" || e[1] === "$type" ? "legacy" : e.length === 2 ? "neutral" : "expression";
		case "in": return e.length >= 3 && (typeof e[1] != "string" || Array.isArray(e[2])) ? "expression" : "legacy";
		case "!in":
		case "!has": return "legacy";
		case "==":
		case "!=":
		case ">":
		case ">=":
		case "<":
		case "<=": return e.length !== 3 || Array.isArray(e[1]) || Array.isArray(e[2]) ? "expression" : "legacy";
		case "none": return "legacy";
		case "any":
		case "all": return qr(e.slice(1));
		default: return "expression";
	}
}
function Yr(e) {
	return Jr(e) !== "legacy";
}
function Xr(e) {
	return e === "$type" ? ["geometry-type"] : e === "$id" ? ["id"] : ["get", e];
}
function Zr(e) {
	switch (e[0]) {
		case "==":
		case "!=":
		case "<":
		case "<=":
		case ">":
		case ">=": return e.length !== 3 || typeof e[1] != "string" ? null : [
			e[0],
			Xr(e[1]),
			e[2]
		];
		case "in":
		case "!in": {
			if (e.length < 2 || typeof e[1] != "string") return null;
			let t = [
				"in",
				Xr(e[1]),
				["literal", e.slice(2)]
			];
			return e[0] === "!in" ? ["!", t] : t;
		}
		case "has":
		case "!has": {
			if (e.length !== 2 || typeof e[1] != "string" || e[1] === "$type" || e[1] === "$id") return null;
			let t = ["has", e[1]];
			return e[0] === "!has" ? ["!", t] : t;
		}
		default: return null;
	}
}
function Qr(e) {
	if ((e[0] === "<" || e[0] === "<=" || e[0] === ">" || e[0] === ">=") && e[1] === "$type") return `"$type" cannot be use with operator "${e[0]}"`;
	let t = Zr(e);
	return t ? `Mixing deprecated filter syntax with expression syntax is not supported. Replace ${JSON.stringify(e)} with ${JSON.stringify(t)}.` : `Mixing deprecated filter syntax with expression syntax is not supported. Convert ${JSON.stringify(e)} to expression syntax.`;
}
function $r(e, t, n) {
	let r = n[e];
	return Array.isArray(r) ? Yr(r) ? ei(r, t.concat(e)) : {
		path: t.concat(e),
		legacyFilter: r
	} : null;
}
function ei(e, t = []) {
	if (!Array.isArray(e) || e.length < 1) return null;
	switch (e[0]) {
		case "all":
		case "any":
		case "none":
			for (let n = 1; n < e.length; n++) {
				let r = $r(n, t, e);
				if (r) return r;
			}
			break;
		case "!": {
			let n = $r(1, t, e);
			if (n) return n;
			break;
		}
		case "case": for (let n = 1; n < e.length - 1; n += 2) {
			let r = $r(n, t, e);
			if (r) return r;
		}
	}
	return null;
}
function ti(e, t) {
	let n = ei(e);
	if (!n || typeof console > "u") return;
	let r = n.path.map((e) => `[${e}]`).join("");
	console.warn(`${t}${r}: ${Qr(n.legacyFilter)}`);
}
var ni = {
	type: "boolean",
	default: !1,
	transition: !1,
	"property-type": "data-driven",
	expression: {
		interpolated: !1,
		parameters: ["zoom", "feature"]
	}
};
function ri(e, t, n) {
	if (e == null) return {
		filter: () => !0,
		needGeometry: !1,
		getGlobalStateRefs: () => /* @__PURE__ */ new Set()
	};
	Yr(e) ? ti(e, t) : e = oi(e);
	let r = Ir(e, t, ni, n);
	if (r.result === "error") throw Error(r.value.map((e) => `${e.key}: ${e.message}`).join(", "));
	return {
		filter: (e, t, n) => r.value.evaluate(e, t, {}, n),
		needGeometry: ai(e),
		getGlobalStateRefs: () => Wr(r.value.expression)
	};
}
function ii(e, t) {
	return e < t ? -1 : +(e > t);
}
function ai(e) {
	if (!Array.isArray(e)) return !1;
	if (e[0] === "within" || e[0] === "distance") return !0;
	for (let t = 1; t < e.length; t++) if (ai(e[t])) return !0;
	return !1;
}
function oi(e) {
	if (!e) return !0;
	let t = e[0];
	return e.length <= 1 ? t !== "any" : t === "==" ? si(e[1], e[2], "==") : t === "!=" ? di(si(e[1], e[2], "==")) : t === "<" || t === ">" || t === "<=" || t === ">=" ? si(e[1], e[2], t) : t === "any" ? ci(e.slice(1)) : t === "all" ? ["all"].concat(e.slice(1).map(oi)) : t === "none" ? ["all"].concat(e.slice(1).map(oi).map(di)) : t === "in" ? li(e[1], e.slice(2)) : t === "!in" ? di(li(e[1], e.slice(2))) : t === "has" ? ui(e[1]) : t !== "!has" || di(ui(e[1]));
}
function si(e, t, n) {
	switch (e) {
		case "$type": return [`filter-type-${n}`, t];
		case "$id": return [`filter-id-${n}`, t];
		default: return [
			`filter-${n}`,
			e,
			t
		];
	}
}
function ci(e) {
	return ["any"].concat(e.map(oi));
}
function li(e, t) {
	if (t.length === 0) return !1;
	switch (e) {
		case "$type": return ["filter-type-in", ["literal", t]];
		case "$id": return ["filter-id-in", ["literal", t]];
		default: return t.length > 200 && !t.some((e) => typeof e != typeof t[0]) ? [
			"filter-in-large",
			e,
			["literal", t.sort(ii)]
		] : [
			"filter-in-small",
			e,
			["literal", t]
		];
	}
}
function ui(e) {
	switch (e) {
		case "$type": return !0;
		case "$id": return ["filter-has-id"];
		default: return ["filter-has", e];
	}
}
function di(e) {
	return ["!", e];
}
function fi(e, t = {}) {
	if (Yr(e)) return e;
	if (!e) return !0;
	let n = e, r = n[0];
	if (e.length <= 1) return r !== "any";
	switch (r) {
		case "==":
		case "!=":
		case "<":
		case ">":
		case "<=":
		case ">=": {
			let [, n, i] = e;
			return mi(n, i, r, t);
		}
		case "any": {
			let [, ...e] = n;
			return ["any", ...e.map((e) => {
				let t = {}, n = fi(e, t), r = pi(t);
				return r === !0 ? n : [
					"case",
					r,
					n,
					!1
				];
			})];
		}
		case "all": {
			let [, ...e] = n, r = e.map((e) => fi(e, t));
			return r.length > 1 ? ["all", ...r] : r[0];
		}
		case "none": {
			let [, ...e] = n;
			return ["!", fi(["any", ...e], {})];
		}
		case "in": {
			let [, e, ...t] = n;
			return hi(e, t);
		}
		case "!in": {
			let [, e, ...t] = n;
			return hi(e, t, !0);
		}
		case "has": return gi(n[1]);
		case "!has": return ["!", gi(n[1])];
		default: return !0;
	}
}
function pi(e) {
	let t = [];
	for (let n in e) {
		let r = n === "$id" ? ["id"] : ["get", n];
		t.push([
			"==",
			["typeof", r],
			e[n]
		]);
	}
	return t.length === 0 ? !0 : t.length === 1 ? t[0] : ["all", ...t];
}
function mi(e, t, n, r) {
	let i;
	return e === "$type" ? [
		n,
		["geometry-type"],
		t
	] : (i = e === "$id" ? ["id"] : ["get", e], r && t !== null && (r[e] = typeof t), n === "==" && e !== "$id" && t === null ? [
		"all",
		["has", e],
		[
			"==",
			i,
			null
		]
	] : n === "!=" && e !== "$id" && t === null ? [
		"any",
		["!", ["has", e]],
		[
			"!=",
			i,
			null
		]
	] : [
		n,
		i,
		t
	]);
}
function hi(e, t, n = !1) {
	if (t.length === 0) return n;
	let r;
	r = e === "$type" ? ["geometry-type"] : e === "$id" ? ["id"] : ["get", e];
	let i = !0, a = typeof t[0];
	for (let e of t) if (typeof e !== a) {
		i = !1;
		break;
	}
	if (i && (a === "string" || a === "number")) {
		let e = t.sort().filter((e, n) => n === 0 || t[n - 1] !== e);
		return [
			"match",
			r,
			e,
			!n,
			n
		];
	}
	return n ? ["all", ...t.map((e) => [
		"!=",
		r,
		e
	])] : ["any", ...t.map((e) => [
		"==",
		r,
		e
	])];
}
function gi(e) {
	return e === "$type" ? !0 : e === "$id" ? [
		"!=",
		["id"],
		null
	] : ["has", e];
}
function _i(e) {
	return typeof e == "object" ? ["literal", e] : e;
}
function vi(e, t) {
	let n = e.stops;
	if (!n) return yi(e, t);
	let r = n && typeof n[0][0] == "object", i = r || e.property !== void 0, a = r || !i;
	return n = n.map((e) => !i && t.tokens && typeof e[1] == "string" ? [e[0], ki(e[1])] : [e[0], _i(e[1])]), r ? xi(e, t, n) : a ? Ti(e, t, n) : wi(e, t, n);
}
function yi(e, t) {
	let n = ["get", e.property];
	if (e.default === void 0) return t.type === "string" ? ["string", n] : n;
	if (t.type === "enum") return [
		"match",
		n,
		Object.keys(t.values),
		n,
		e.default
	];
	{
		let r = [
			t.type === "color" ? "to-color" : t.type,
			n,
			_i(e.default)
		];
		return t.type === "array" && r.splice(1, 0, t.value, t.length || null), r;
	}
}
function bi(e) {
	switch (e.colorSpace) {
		case "hcl": return "interpolate-hcl";
		case "lab": return "interpolate-lab";
		default: return "interpolate";
	}
}
function xi(e, t, n) {
	let r = {}, i = {}, a = [];
	for (let t = 0; t < n.length; t++) {
		let o = n[t], s = o[0].zoom;
		r[s] === void 0 && (r[s] = {
			zoom: s,
			type: e.type,
			property: e.property,
			default: e.default
		}, i[s] = [], a.push(s)), i[s].push([o[0].value, o[1]]);
	}
	if (Oi({}, t) === "exponential") {
		let n = [
			bi(e),
			["linear"],
			["zoom"]
		];
		for (let e of a) Di(n, e, wi(r[e], t, i[e]), !1);
		return n;
	}
	{
		let e = ["step", ["zoom"]];
		for (let n of a) Di(e, n, wi(r[n], t, i[n]), !0);
		return Ei(e), e;
	}
}
function Si(e, t) {
	if (e !== void 0) return e;
	if (t !== void 0) return t;
}
function Ci(e, t) {
	let n = _i(Si(e.default, t.default));
	return n === void 0 && t.type === "resolvedImage" ? "" : n;
}
function wi(e, t, n) {
	let r = Oi(e, t), i = ["get", e.property];
	if (r === "categorical" && typeof n[0][0] == "boolean") {
		let r = ["case"];
		for (let e of n) r.push([
			"==",
			i,
			e[0]
		], e[1]);
		return r.push(Ci(e, t)), r;
	}
	if (r === "categorical") {
		let r = ["match", i];
		for (let e of n) Di(r, e[0], e[1], !1);
		return r.push(Ci(e, t)), r;
	}
	if (r === "interval") {
		let t = ["step", ["number", i]];
		for (let e of n) Di(t, e[0], e[1], !0);
		return Ei(t), e.default === void 0 ? t : [
			"case",
			[
				"==",
				["typeof", i],
				"number"
			],
			t,
			_i(e.default)
		];
	}
	if (r === "exponential") {
		let t = e.base === void 0 ? 1 : e.base, r = [
			bi(e),
			t === 1 ? ["linear"] : ["exponential", t],
			["number", i]
		];
		for (let e of n) Di(r, e[0], e[1], !1);
		return e.default === void 0 ? r : [
			"case",
			[
				"==",
				["typeof", i],
				"number"
			],
			r,
			_i(e.default)
		];
	}
	throw Error(`Unknown property function type ${r}`);
}
function Ti(e, t, n, r = ["zoom"]) {
	let i = Oi(e, t), a, o = !1;
	if (i === "interval") a = ["step", r], o = !0;
	else if (i === "exponential") {
		let t = e.base === void 0 ? 1 : e.base;
		a = [
			bi(e),
			t === 1 ? ["linear"] : ["exponential", t],
			r
		];
	} else throw Error(`Unknown zoom function type "${i}"`);
	for (let e of n) Di(a, e[0], e[1], o);
	return Ei(a), a;
}
function Ei(e) {
	e[0] === "step" && e.length === 3 && (e.push(0), e.push(e[3]));
}
function Di(e, t, n, r) {
	e.length > 3 && t === e[e.length - 2] || (r && e.length === 2 || e.push(t), e.push(n));
}
function Oi(e, t) {
	return e.type ? e.type : t.expression.interpolated ? "exponential" : "interval";
}
function ki(e) {
	let t = ["concat"], n = /{([^{}]+)}/g, r = 0;
	for (let i = n.exec(e); i !== null; i = n.exec(e)) {
		let a = e.slice(r, n.lastIndex - i[0].length);
		r = n.lastIndex, a.length > 0 && t.push(a), t.push(["get", i[1]]);
	}
	if (t.length === 1) return e;
	if (r < e.length) t.push(e.slice(r));
	else if (t.length === 2) return ["to-string", t[1]];
	return t;
}
function Ai(t) {
	for (let n = 0; n < e.layout.length; n++) for (let r in e[e.layout[n]]) if (r === t) return e[e.layout[n]][r];
	for (let n = 0; n < e.paint.length; n++) for (let r in e[e.paint[n]]) if (r === t) return e[e.paint[n]][r];
	return null;
}
function ji(e, t) {
	for (let n in e.sources) t(e.sources[n]);
}
function Mi(e, t) {
	for (let n of e.layers) t(n);
}
function Ni(e, t, n) {
	function r(e, t) {
		let r = e[t];
		r && Object.keys(r).forEach((i) => {
			n({
				path: [
					e.id,
					t,
					i
				],
				key: i,
				value: r[i],
				reference: Ai(i),
				set(e) {
					r[i] = e;
				}
			});
		});
	}
	Mi(e, (e) => {
		t.paint && r(e, "paint"), t.layout && r(e, "layout");
	});
}
function Pi(e) {
	let t = typeof e;
	if (t === "number" || t === "boolean" || t === "string" || e == null) return JSON.stringify(e);
	if (Array.isArray(e)) {
		let t = "[";
		for (let n of e) t += `${Pi(n)},`;
		return `${t}]`;
	}
	let n = Object.keys(e).sort(), r = "{";
	for (let t = 0; t < n.length; t++) r += `${JSON.stringify(n[t])}:${Pi(e[n[t]])},`;
	return `${r}}`;
}
function Fi(e) {
	let t = "";
	for (let r of n) t += `/${Pi(e[r])}`;
	return t;
}
function Ii(e, t) {
	let n = {};
	for (let r = 0; r < e.length; r++) {
		let i = t && t[e[r].id] || Fi(e[r]);
		t && (t[e[r].id] = i);
		let a = n[i];
		a ||= n[i] = [], a.push(e[r]);
	}
	let r = [];
	for (let e in n) r.push(n[e]);
	return r;
}
function Li() {
	let e = {}, n = t.$version;
	for (let r in t.$root) {
		let i = t.$root[r];
		if (i.required) {
			let t = null;
			t = r === "version" ? n : i.type === "array" ? [] : {}, t != null && (e[r] = t);
		}
	}
	return e;
}
function Ri(e) {
	let t = e.key, n = e.value;
	return n ? [new h(t, n, "constants have been deprecated as of v8")] : [];
}
function q(e) {
	return e instanceof Number || e instanceof String || e instanceof Boolean ? e.valueOf() : e;
}
function J(e) {
	if (Array.isArray(e)) return e.map(J);
	if (e instanceof Object && !(e instanceof Number || e instanceof String || e instanceof Boolean)) {
		let t = {};
		for (let n in e) t[n] = J(e[n]);
		return t;
	}
	return q(e);
}
function Y(e) {
	let t = e.key, n = e.value, r = e.valueSpec || {}, i = e.objectElementValidators || {}, a = e.style, o = e.styleSpec, s = e.validateSpec, c = [], l = G(n);
	if (l !== "object") return [new h(t, n, `object expected, ${l} found`)];
	for (let e in n) {
		let l = e.split(".")[0], u = Le(r, l) || r["*"], d;
		if (Le(i, l)) d = i[l];
		else if (Le(r, l)) {
			if (n[e] === void 0) continue;
			d = s;
		} else if (i["*"]) d = i["*"];
		else if (r["*"]) d = s;
		else {
			c.push(new h(t, n[e], `unknown property "${e}"`));
			continue;
		}
		c = c.concat(d({
			key: (t && `${t}.`) + e,
			value: n[e],
			valueSpec: u,
			style: a,
			styleSpec: o,
			object: n,
			objectKey: e,
			validateSpec: s
		}, n));
	}
	for (let e in r) i[e] || r[e].required && r[e].default === void 0 && n[e] === void 0 && c.push(new h(t, n, `missing required property "${e}"`));
	return c;
}
function zi(e) {
	let t = e.value, n = e.valueSpec, r = e.validateSpec, i = e.style, a = e.styleSpec, o = e.key, s = e.arrayElementValidator || r;
	if (G(t) !== "array") return [new h(o, t, `array expected, ${G(t)} found`)];
	if (n.length && t.length !== n.length) return [new h(o, t, `array length ${n.length} expected, length ${t.length} found`)];
	let c = {
		type: n.value,
		values: n.values
	};
	a.$version < 7 && (c.function = n.function), G(n.value) === "object" && (c = n.value);
	let l = [];
	for (let n = 0; n < t.length; n++) l = l.concat(s({
		array: t,
		arrayIndex: n,
		value: t[n],
		valueSpec: c,
		validateSpec: e.validateSpec,
		style: i,
		styleSpec: a,
		key: `${o}[${n}]`
	}));
	return l;
}
function Bi(e) {
	let t = e.key, n = e.value, r = e.valueSpec, i = G(n);
	return i === "number" && n !== n && (i = "NaN"), i === "number" ? "minimum" in r && n < r.minimum ? [new h(t, n, `${n} is less than the minimum value ${r.minimum}`)] : "maximum" in r && n > r.maximum ? [new h(t, n, `${n} is greater than the maximum value ${r.maximum}`)] : [] : [new h(t, n, `number expected, ${i} found`)];
}
function Vi(e) {
	let t = e.valueSpec, n = q(e.value.type), r, i = {}, a, o, s = n !== "categorical" && e.value.property === void 0, c = !s, l = G(e.value.stops) === "array" && G(e.value.stops[0]) === "array" && G(e.value.stops[0][0]) === "object", u = Y({
		key: e.key,
		value: e.value,
		valueSpec: e.styleSpec.function,
		validateSpec: e.validateSpec,
		style: e.style,
		styleSpec: e.styleSpec,
		objectElementValidators: {
			stops: d,
			default: ee
		}
	});
	return n === "identity" && s && u.push(new h(e.key, e.value, "missing required property \"property\"")), n !== "identity" && !e.value.stops && u.push(new h(e.key, e.value, "missing required property \"stops\"")), n === "exponential" && e.valueSpec.expression && !gr(e.valueSpec) && u.push(new h(e.key, e.value, "exponential functions not supported")), e.styleSpec.$version >= 8 && (c && !mr(e.valueSpec) ? u.push(new h(e.key, e.value, "property functions not supported")) : s && !hr(e.valueSpec) && u.push(new h(e.key, e.value, "zoom functions not supported"))), (n === "categorical" || l) && e.value.property === void 0 && u.push(new h(e.key, e.value, "\"property\" property is required")), u;
	function d(e) {
		if (n === "identity") return [new h(e.key, e.value, "identity function may not have a \"stops\" property")];
		let t = [], r = e.value;
		return t = t.concat(zi({
			key: e.key,
			value: r,
			valueSpec: e.valueSpec,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec,
			arrayElementValidator: f
		})), G(r) === "array" && r.length === 0 && t.push(new h(e.key, r, "array must have at least one stop")), t;
	}
	function f(e) {
		let n = [], r = e.value, s = e.key;
		if (G(r) !== "array") return [new h(s, r, `array expected, ${G(r)} found`)];
		if (r.length !== 2) return [new h(s, r, `array length 2 expected, length ${r.length} found`)];
		if (l) {
			if (G(r[0]) !== "object") return [new h(s, r, `object expected, ${G(r[0])} found`)];
			if (r[0].zoom === void 0) return [new h(s, r, "object stop key must have zoom")];
			if (r[0].value === void 0) return [new h(s, r, "object stop key must have value")];
			if (o && o > q(r[0].zoom)) return [new h(s, r[0].zoom, "stop zoom values must appear in ascending order")];
			q(r[0].zoom) !== o && (o = q(r[0].zoom), a = void 0, i = {}), n = n.concat(Y({
				key: `${s}[0]`,
				value: r[0],
				valueSpec: { zoom: {} },
				validateSpec: e.validateSpec,
				style: e.style,
				styleSpec: e.styleSpec,
				objectElementValidators: {
					zoom: Bi,
					value: p
				}
			}));
		} else n = n.concat(p({
			key: `${s}[0]`,
			value: r[0],
			valueSpec: {},
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		}, r));
		return Fr(J(r[1])) ? n.concat([new h(`${s}[1]`, r[1], "expressions are not allowed in function stops.")]) : n.concat(e.validateSpec({
			key: `${s}[1]`,
			value: r[1],
			valueSpec: t,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		}));
	}
	function p(e, o) {
		let s = G(e.value), c = q(e.value), l = e.value === null ? o : e.value;
		if (!r) r = s;
		else if (s !== r) return [new h(e.key, l, `${s} stop domain type must match previous stop domain type ${r}`)];
		if (s !== "number" && s !== "string" && s !== "boolean") return [new h(e.key, l, "stop domain value must be a number, string, or boolean")];
		if (s !== "number" && n !== "categorical") {
			let r = `number expected, ${s} found`;
			return mr(t) && n === void 0 && (r += "\nIf you intended to use a categorical function, specify `\"type\": \"categorical\"`."), [new h(e.key, l, r)];
		}
		return n === "categorical" && s === "number" && (!isFinite(c) || Math.floor(c) !== c) ? [new h(e.key, l, `integer expected, found ${c}`)] : n !== "categorical" && s === "number" && a !== void 0 && c < a ? [new h(e.key, l, "stop domain values must appear in ascending order")] : (a = c, n === "categorical" && c in i ? [new h(e.key, l, "stop domain values must be unique")] : (i[c] = !0, []));
	}
	function ee(e) {
		return e.validateSpec({
			key: e.key,
			value: e.value,
			valueSpec: t,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		});
	}
}
function Hi(e) {
	let t = (e.expressionContext === "property" ? Br : Ir)(J(e.value), e.key, e.valueSpec);
	if (t.result === "error") return t.value.map((t) => new h(`${e.key}${t.key}`, e.value, t.message));
	let n = t.value.expression || t.value._styleExpression.expression;
	if (e.expressionContext === "property" && e.propertyKey === "text-font" && !n.outputDefined()) return [new h(e.key, e.value, `Invalid data expression for "${e.propertyKey}". Output values must be contained as literals within the expression.`)];
	if (e.expressionContext === "property" && e.propertyType === "layout" && !fr(n)) return [new h(e.key, e.value, "\"feature-state\" data expressions are not supported with layout properties.")];
	if (e.expressionContext === "filter" && !fr(n)) return [new h(e.key, e.value, "\"feature-state\" data expressions are not supported with filters.")];
	if (e.expressionContext && e.expressionContext.indexOf("cluster") === 0) {
		if (!pr(n, ["zoom", "feature-state"])) return [new h(e.key, e.value, "\"zoom\" and \"feature-state\" expressions are not supported with cluster properties.")];
		if (e.expressionContext === "cluster-initial" && !dr(n)) return [new h(e.key, e.value, "Feature data expressions are not supported with initial expression part of cluster properties.")];
	}
	return [];
}
function Ui(e) {
	let t = e.value, n = e.key, r = G(t);
	return r === "boolean" ? [] : [new h(n, t, `boolean expected, ${r} found`)];
}
function Wi(e) {
	let t = e.key, n = e.value, r = G(n);
	return r === "string" ? D.parse(String(n)) ? [] : [new h(t, n, `color expected, "${n}" found`)] : [new h(t, n, `color expected, ${r} found`)];
}
function Gi(e) {
	let t = e.key, n = e.value, r = e.valueSpec, i = [];
	return Array.isArray(r.values) ? r.values.indexOf(q(n)) === -1 && i.push(new h(t, n, `expected one of [${r.values.join(", ")}], ${JSON.stringify(n)} found`)) : Object.keys(r.values).indexOf(q(n)) === -1 && i.push(new h(t, n, `expected one of [${Object.keys(r.values).join(", ")}], ${JSON.stringify(n)} found`)), i;
}
function Ki(e, t) {
	let n = e;
	for (let e of t) n = n[e];
	return n;
}
function qi(e, t) {
	let n = ei(t);
	return n ? [new h(`${e.key}${n.path.map((e) => `[${e}]`).join("")}`, Ki(e.value, n.path), Qr(n.legacyFilter), null, "warning")] : [];
}
function Ji(e) {
	let t = J(e.value);
	return Yr(t) ? [...qi(e, t), ...Hi(vr({}, e, {
		expressionContext: "filter",
		valueSpec: { value: "boolean" }
	}))] : Yi(e);
}
function Yi(e) {
	let t = e.value, n = e.key;
	if (G(t) !== "array") return [new h(n, t, `array expected, ${G(t)} found`)];
	let r = e.styleSpec, i, a = [];
	if (t.length < 1) return [new h(n, t, "filter array must have at least 1 element")];
	switch (a = a.concat(Gi({
		key: `${n}[0]`,
		value: t[0],
		valueSpec: r.filter_operator,
		style: e.style,
		styleSpec: e.styleSpec
	})), q(t[0])) {
		case "<":
		case "<=":
		case ">":
		case ">=": t.length >= 2 && q(t[1]) === "$type" && a.push(new h(n, t, `"$type" cannot be use with operator "${t[0]}"`));
		case "==":
		case "!=": t.length !== 3 && a.push(new h(n, t, `filter array for operator "${t[0]}" must have 3 elements`));
		case "in":
		case "!in":
			t.length >= 2 && (i = G(t[1]), i !== "string" && a.push(new h(`${n}[1]`, t[1], `string expected, ${i} found`)));
			for (let o = 2; o < t.length; o++) i = G(t[o]), q(t[1]) === "$type" ? a = a.concat(Gi({
				key: `${n}[${o}]`,
				value: t[o],
				valueSpec: r.geometry_type,
				style: e.style,
				styleSpec: e.styleSpec
			})) : i !== "string" && i !== "number" && i !== "boolean" && a.push(new h(`${n}[${o}]`, t[o], `string, number, or boolean expected, ${i} found`));
			break;
		case "any":
		case "all":
		case "none":
			for (let r = 1; r < t.length; r++) a = a.concat(Yi({
				key: `${n}[${r}]`,
				value: t[r],
				style: e.style,
				styleSpec: e.styleSpec
			}));
			break;
		case "has":
		case "!has": i = G(t[1]), t.length === 2 ? i !== "string" && a.push(new h(`${n}[1]`, t[1], `string expected, ${i} found`)) : a.push(new h(n, t, `filter array for "${t[0]}" operator must have 2 elements`));
	}
	return a;
}
function Xi(e, t) {
	let n = e.key, r = e.validateSpec, i = e.style, a = e.styleSpec, o = e.value, s = e.objectKey, c = a[`${t}_${e.layerType}`];
	if (!c) return [];
	let l = s.match(_r);
	if (t === "paint" && l && c[l[1]] && c[l[1]].transition) return r({
		key: n,
		value: o,
		valueSpec: a.transition,
		style: i,
		styleSpec: a
	});
	let u = e.valueSpec || c[s];
	if (!u) return [new h(n, o, `unknown property "${s}"`)];
	let d;
	if (G(o) === "string" && mr(u) && !u.tokens && (d = /^{([^}]+)}$/.exec(o))) return [new h(n, o, `"${s}" does not support interpolation syntax\nUse an identity property function instead: \`{ "type": "identity", "property": ${JSON.stringify(d[1])} }\`.`)];
	let f = [];
	return e.layerType === "symbol" && s === "text-font" && yr(J(o)) && q(o.type) === "identity" && f.push(new h(n, o, "\"text-font\" does not support identity functions")), f.concat(r({
		key: e.key,
		value: o,
		valueSpec: u,
		style: i,
		styleSpec: a,
		expressionContext: "property",
		propertyType: t,
		propertyKey: s
	}));
}
function Zi(e) {
	return Xi(e, "paint");
}
function Qi(e) {
	return Xi(e, "layout");
}
function $i(e) {
	let t = [], n = e.value, r = e.key, i = e.style, a = e.styleSpec;
	if (G(n) !== "object") return [new h(r, n, `object expected, ${G(n)} found`)];
	!n.type && !n.ref && t.push(new h(r, n, "either \"type\" or \"ref\" is required"));
	let o = q(n.type), s = q(n.ref);
	if (n.id) {
		let a = q(n.id);
		for (let o = 0; o < e.arrayIndex; o++) {
			let e = i.layers[o];
			q(e.id) === a && t.push(new h(r, n.id, `duplicate layer id "${n.id}", previously used at line ${e.id.__line__}`));
		}
	}
	if ("ref" in n) {
		[
			"type",
			"source",
			"source-layer",
			"filter",
			"layout"
		].forEach((e) => {
			e in n && t.push(new h(r, n[e], `"${e}" is prohibited for ref layers`));
		});
		let e;
		i.layers.forEach((t) => {
			q(t.id) === s && (e = t);
		}), e ? e.ref ? t.push(new h(r, n.ref, "ref cannot reference another ref layer")) : o = q(e.type) : t.push(new h(r, n.ref, `ref layer "${s}" not found`));
	} else if (o !== "background") {
		if (!n.source) t.push(new h(r, n, "missing required property \"source\""));
		else {
			let e = i.sources && i.sources[n.source], a = e && q(e.type);
			e ? a === "vector" && o === "raster" ? t.push(new h(r, n.source, `layer "${n.id}" requires a raster source`)) : a !== "raster-dem" && o === "hillshade" || a !== "raster-dem" && o === "color-relief" ? t.push(new h(r, n.source, `layer "${n.id}" requires a raster-dem source`)) : a === "raster" && o !== "raster" ? t.push(new h(r, n.source, `layer "${n.id}" requires a vector source`)) : a === "vector" && !n["source-layer"] ? t.push(new h(r, n, `layer "${n.id}" must specify a "source-layer"`)) : a === "raster-dem" && o !== "hillshade" && o !== "color-relief" ? t.push(new h(r, n.source, "raster-dem source can only be used with layer type 'hillshade' or 'color-relief'.")) : o === "line" && n.paint && n.paint["line-gradient"] && (a !== "geojson" || !e.lineMetrics) && t.push(new h(r, n, `layer "${n.id}" specifies a line-gradient, which requires a GeoJSON source with \`lineMetrics\` enabled.`)) : t.push(new h(r, n.source, `source "${n.source}" not found`));
		}
	}
	return o === "raster" && n.paint?.resampling && n.paint?.["raster-resampling"] && t.push(new h(r, n.paint, `layer "${n.id}" redundantly specifies "resampling" and "raster-resampling" paint properties, but only one is allowed. It is advised to use "resampling".`)), t = t.concat(Y({
		key: r,
		value: n,
		valueSpec: a.layer,
		style: e.style,
		styleSpec: e.styleSpec,
		validateSpec: e.validateSpec,
		objectElementValidators: {
			"*"() {
				return [];
			},
			type() {
				return e.validateSpec({
					key: `${r}.type`,
					value: n.type,
					valueSpec: a.layer.type,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					object: n,
					objectKey: "type"
				});
			},
			filter: Ji,
			layout(e) {
				return Y({
					layer: n,
					key: e.key,
					value: e.value,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					objectElementValidators: { "*"(e) {
						return Qi(vr({ layerType: o }, e));
					} }
				});
			},
			paint(e) {
				return Y({
					layer: n,
					key: e.key,
					value: e.value,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					objectElementValidators: { "*"(e) {
						return Zi(vr({ layerType: o }, e));
					} }
				});
			}
		}
	})), t;
}
function X(e) {
	let t = e.value, n = e.key, r = G(t);
	return r === "string" ? [] : [new h(n, t, `string expected, ${r} found`)];
}
function ea(e) {
	let t = e.sourceName ?? "", n = e.value, r = e.styleSpec, i = r.source_raster_dem, a = e.style, o = [], s = G(n);
	if (n === void 0) return o;
	if (s !== "object") return o.push(new h("source_raster_dem", n, `object expected, ${s} found`)), o;
	let c = q(n.encoding) === "custom", l = [
		"redFactor",
		"greenFactor",
		"blueFactor",
		"baseShift"
	], u = e.value.encoding ? `"${e.value.encoding}"` : "Default";
	for (let s in n) !c && l.includes(s) ? o.push(new h(s, n[s], `In "${t}": "${s}" is only valid when "encoding" is set to "custom". ${u} encoding found`)) : i[s] ? o = o.concat(e.validateSpec({
		key: s,
		value: n[s],
		valueSpec: i[s],
		validateSpec: e.validateSpec,
		style: a,
		styleSpec: r
	})) : o.push(new h(s, n[s], `unknown property "${s}"`));
	return o;
}
var ta = { promoteId: ra };
function na(e) {
	let t = e.value, n = e.key, r = e.styleSpec, i = e.style, a = e.validateSpec;
	if (!t.type) return [new h(n, t, "\"type\" is required")];
	let o = q(t.type), s;
	switch (o) {
		case "vector":
		case "raster": return s = Y({
			key: n,
			value: t,
			valueSpec: r[`source_${o.replace("-", "_")}`],
			style: e.style,
			styleSpec: r,
			objectElementValidators: ta,
			validateSpec: a
		}), s;
		case "raster-dem": return s = ea({
			sourceName: n,
			value: t,
			style: e.style,
			styleSpec: r,
			validateSpec: a
		}), s;
		case "geojson":
			if (s = Y({
				key: n,
				value: t,
				valueSpec: r.source_geojson,
				style: i,
				styleSpec: r,
				validateSpec: a,
				objectElementValidators: ta
			}), t.cluster) for (let e in t.clusterProperties) {
				let [r, i] = t.clusterProperties[e], o = typeof r == "string" ? [
					r,
					["accumulated"],
					["get", e]
				] : r;
				s.push(...Hi({
					key: `${n}.${e}.map`,
					value: i,
					validateSpec: a,
					expressionContext: "cluster-map"
				})), s.push(...Hi({
					key: `${n}.${e}.reduce`,
					value: o,
					validateSpec: a,
					expressionContext: "cluster-reduce"
				}));
			}
			return s;
		case "video": return Y({
			key: n,
			value: t,
			valueSpec: r.source_video,
			style: i,
			validateSpec: a,
			styleSpec: r
		});
		case "image": return Y({
			key: n,
			value: t,
			valueSpec: r.source_image,
			style: i,
			validateSpec: a,
			styleSpec: r
		});
		case "canvas": return [new h(n, null, "Please use runtime APIs to add canvas sources, rather than including them in stylesheets.", "source.canvas")];
		default: return Gi({
			key: `${n}.type`,
			value: t.type,
			valueSpec: { values: [
				"vector",
				"raster",
				"raster-dem",
				"geojson",
				"video",
				"image"
			] },
			style: i,
			validateSpec: a,
			styleSpec: r
		});
	}
}
function ra({ key: e, value: t }) {
	if (G(t) === "string") return X({
		key: e,
		value: t
	});
	{
		let n = [];
		for (let r in t) n.push(...X({
			key: `${e}.${r}`,
			value: t[r]
		}));
		return n;
	}
}
function ia(e) {
	let t = e.value, n = e.styleSpec, r = n.light, i = e.style, a = [], o = G(t);
	if (t === void 0) return a;
	if (o !== "object") return a = a.concat([new h("light", t, `object expected, ${o} found`)]), a;
	for (let o in t) {
		let s = o.match(_r);
		a = s && r[s[1]] && r[s[1]].transition ? a.concat(e.validateSpec({
			key: o,
			value: t[o],
			valueSpec: n.transition,
			validateSpec: e.validateSpec,
			style: i,
			styleSpec: n
		})) : r[o] ? a.concat(e.validateSpec({
			key: o,
			value: t[o],
			valueSpec: r[o],
			validateSpec: e.validateSpec,
			style: i,
			styleSpec: n
		})) : a.concat([new h(o, t[o], `unknown property "${o}"`)]);
	}
	return a;
}
function aa(e) {
	let t = e.value, n = e.styleSpec, r = n.sky, i = e.style, a = G(t);
	if (t === void 0) return [];
	if (a !== "object") return [new h("sky", t, `object expected, ${a} found`)];
	let o = [];
	for (let a in t) {
		let s = a.match(_r);
		o = s && r[s[1]] && r[s[1]].transition ? o.concat(e.validateSpec({
			key: a,
			value: t[a],
			valueSpec: n.transition,
			style: i,
			styleSpec: n
		})) : r[a] ? o.concat(e.validateSpec({
			key: a,
			value: t[a],
			valueSpec: r[a],
			style: i,
			styleSpec: n
		})) : o.concat([new h(a, t[a], `unknown property "${a}"`)]);
	}
	return o;
}
function oa(e) {
	let t = e.value, n = e.styleSpec, r = n.terrain, i = e.style, a = [], o = G(t);
	if (t === void 0) return a;
	if (o !== "object") return a = a.concat([new h("terrain", t, `object expected, ${o} found`)]), a;
	for (let o in t) a = r[o] ? a.concat(e.validateSpec({
		key: o,
		value: t[o],
		valueSpec: r[o],
		validateSpec: e.validateSpec,
		style: i,
		styleSpec: n
	})) : a.concat([new h(o, t[o], `unknown property "${o}"`)]);
	return a;
}
function sa(e) {
	return X(e).length === 0 ? [] : Hi(e);
}
function ca(e) {
	return X(e).length === 0 ? [] : Hi(e);
}
function la(e) {
	let t = e.key, n = e.value;
	if (G(n) === "array") {
		if (n.length < 1 || n.length > 4) return [new h(t, n, `padding requires 1 to 4 values; ${n.length} values found`)];
		let r = { type: "number" }, i = [];
		for (let a = 0; a < n.length; a++) i = i.concat(e.validateSpec({
			key: `${t}[${a}]`,
			value: n[a],
			validateSpec: e.validateSpec,
			valueSpec: r
		}));
		return i;
	}
	return Bi({
		key: t,
		value: n,
		valueSpec: {}
	});
}
function ua(e) {
	let t = e.key, n = e.value;
	if (G(n) === "array") {
		let r = { type: "number" };
		if (n.length < 1) return [new h(t, n, "array length at least 1 expected, length 0 found")];
		let i = [];
		for (let a = 0; a < n.length; a++) i = i.concat(e.validateSpec({
			key: `${t}[${a}]`,
			value: n[a],
			validateSpec: e.validateSpec,
			valueSpec: r
		}));
		return i;
	}
	return Bi({
		key: t,
		value: n,
		valueSpec: {}
	});
}
function da(e) {
	let t = e.key, n = e.value;
	if (G(n) === "array") {
		if (n.length < 1) return [new h(t, n, "array length at least 1 expected, length 0 found")];
		let e = [];
		for (let r = 0; r < n.length; r++) e = e.concat(Wi({
			key: `${t}[${r}]`,
			value: n[r],
			valueSpec: {}
		}));
		return e;
	}
	return Wi({
		key: t,
		value: n,
		valueSpec: {}
	});
}
function fa(e) {
	let t = e.key, n = e.value, r = G(n), i = e.styleSpec;
	if (r !== "array" || n.length < 1 || n.length % 2 != 0) return [new h(t, n, "variableAnchorOffsetCollection requires a non-empty array of even length")];
	let a = [];
	for (let r = 0; r < n.length; r += 2) a = a.concat(Gi({
		key: `${t}[${r}]`,
		value: n[r],
		valueSpec: i.layout_symbol["text-anchor"]
	})), a = a.concat(zi({
		key: `${t}[${r + 1}]`,
		value: n[r + 1],
		valueSpec: {
			length: 2,
			value: "number"
		},
		validateSpec: e.validateSpec,
		style: e.style,
		styleSpec: i
	}));
	return a;
}
function pa(e) {
	let t = [], n = e.value, r = e.key;
	if (Array.isArray(n)) {
		let i = [], a = [];
		for (let o in n) n[o].id && i.includes(n[o].id) && t.push(new h(r, n, `all the sprites' ids must be unique, but ${n[o].id} is duplicated`)), i.push(n[o].id), n[o].url && a.includes(n[o].url) && t.push(new h(r, n, `all the sprites' URLs must be unique, but ${n[o].url} is duplicated`)), a.push(n[o].url), t = t.concat(Y({
			key: `${r}[${o}]`,
			value: n[o],
			valueSpec: {
				id: {
					type: "string",
					required: !0
				},
				url: {
					type: "string",
					required: !0
				}
			},
			validateSpec: e.validateSpec
		}));
		return t;
	}
	return X({
		key: r,
		value: n
	});
}
function ma(e) {
	let t = e.value, n = e.styleSpec, r = n.projection, i = e.style, a = G(t);
	if (t === void 0) return [];
	if (a !== "object") return [new h("projection", t, `object expected, ${a} found`)];
	let o = [];
	for (let a in t) o = r[a] ? o.concat(e.validateSpec({
		key: a,
		value: t[a],
		valueSpec: r[a],
		style: i,
		styleSpec: n
	})) : o.concat([new h(a, t[a], `unknown property "${a}"`)]);
	return o;
}
function ha(e) {
	let t = e.key, n = e.value;
	n = n instanceof String ? n.valueOf() : n;
	let r = G(n);
	return r === "array" && !_a(n) && !ga(n) ? [new h(t, n, `projection expected, invalid array ${JSON.stringify(n)} found`)] : ["array", "string"].includes(r) ? [] : [new h(t, n, `projection expected, invalid type "${r}" found`)];
}
function ga(e) {
	return !![
		"interpolate",
		"step",
		"literal"
	].includes(e[0]);
}
function _a(e) {
	return Array.isArray(e) && e.length === 3 && typeof e[0] == "string" && typeof e[1] == "string" && typeof e[2] == "number";
}
function va(e) {
	return !!e && e.constructor === Object;
}
function ya(e) {
	return va(e.value) ? [] : [new h(e.key, e.value, `object expected, ${G(e.value)} found`)];
}
var ba = 1114111, xa = /^u\+(?:([0-9a-f]{1,6})(?:-([0-9a-f]{1,6}))?|([0-9a-f]{0,5}\?{1,6}))$/i;
function Sa(e, t) {
	if (G(t) !== "string") return [];
	let n = `${t}`, r = () => [new h(e, t, "invalid unicode range, expected a value such as \"U+26\", \"U+0-10FFFF\" or \"U+4??\"")], i = n.match(xa);
	if (!i) return r();
	let [, a, o, s] = i;
	if (s !== void 0) return s.length > 6 ? r() : [];
	let c = parseInt(a, 16), l = o === void 0 ? c : parseInt(o, 16);
	return c > ba || l > ba ? [new h(e, t, "unicode range is out of bounds, the maximum code point is U+10FFFF")] : c > l ? [new h(e, t, `unicode range start must not be greater than its end, but ${n} is`)] : [];
}
function Ca(t) {
	let n = t.key ?? "font-faces", r = t.value, i = t.validateSpec, a = t.styleSpec ?? e, o = t.style;
	if (!va(r)) return [new h(n, r, `object expected, ${G(r)} found`)];
	let s = [];
	for (let e in r) {
		let t = r[e], c = G(t);
		if (c === "string") s.push(...X({
			key: `${n}.${e}`,
			value: t
		}));
		else if (c === "array") {
			let r = {
				url: {
					type: "string",
					required: !0
				},
				"unicode-range": {
					type: "array",
					value: "string"
				}
			};
			for (let [c, l] of t.entries()) {
				let t = `${n}.${e}[${c}]`;
				s.push(...Y({
					key: t,
					value: l,
					valueSpec: r,
					styleSpec: a,
					style: o,
					validateSpec: i
				}));
				let u = va(l) ? l["unicode-range"] : void 0;
				if (G(u) === "array") for (let [e, n] of u.entries()) s.push(...Sa(`${t}.unicode-range[${e}]`, n));
			}
		} else s.push(new h(`${n}.${e}`, t, `string or array expected, ${c} found`));
	}
	return s;
}
var wa = {
	"*"() {
		return [];
	},
	array: zi,
	boolean: Ui,
	number: Bi,
	color: Wi,
	constants: Ri,
	enum: Gi,
	filter: Ji,
	function: Vi,
	layer: $i,
	object: Y,
	source: na,
	light: ia,
	sky: aa,
	terrain: oa,
	projection: ma,
	projectionDefinition: ha,
	string: X,
	formatted: sa,
	resolvedImage: ca,
	padding: la,
	numberArray: ua,
	colorArray: da,
	variableAnchorOffsetCollection: fa,
	sprite: pa,
	state: ya,
	fontFaces: Ca
};
function Ta(e) {
	let t = e.value, n = e.valueSpec, r = e.styleSpec;
	return e.validateSpec = Ta, n.expression && yr(q(t)) ? Vi(e) : n.expression && Fr(J(t)) ? Hi(e) : n.type && wa[n.type] ? wa[n.type](e) : Y(vr({}, e, { valueSpec: n.type ? r[n.type] : n }));
}
function Ea(e) {
	let t = e.value, n = e.key, r = X(e);
	return r.length || (t.indexOf("{fontstack}") === -1 && r.push(new h(n, t, "\"glyphs\" url must include a \"{fontstack}\" token")), t.indexOf("{range}") === -1 && r.push(new h(n, t, "\"glyphs\" url must include a \"{range}\" token"))), r;
}
function Z(e, n = t) {
	let r = [];
	return r = r.concat(Ta({
		key: "",
		value: e,
		valueSpec: n.$root,
		styleSpec: n,
		style: e,
		validateSpec: Ta,
		objectElementValidators: {
			glyphs: Ea,
			"*"() {
				return [];
			}
		}
	})), e.constants && (r = r.concat(Ri({
		key: "constants",
		value: e.constants,
		style: e,
		styleSpec: n,
		validateSpec: Ta
	}))), Da(r);
}
Z.source = $(Q(na)), Z.sprite = $(Q(pa)), Z.glyphs = $(Q(Ea)), Z.fontFaces = $(Q(Ca)), Z.light = $(Q(ia)), Z.sky = $(Q(aa)), Z.terrain = $(Q(oa)), Z.state = $(Q(ya)), Z.layer = $(Q($i)), Z.filter = $(Q(Ji)), Z.paintProperty = $(Q(Zi)), Z.layoutProperty = $(Q(Qi));
function Q(e) {
	return function(t) {
		return e(Object.assign({}, t, { validateSpec: Ta }));
	};
}
function Da(e) {
	return [].concat(e).sort((e, t) => e.line - t.line);
}
function $(e) {
	return function(...t) {
		return Da(e.apply(this, t));
	};
}
var Oa = /("(?:[^\\"]|\\.)*")|[:,]/g;
function ka(e, t = {}) {
	let n = JSON.stringify([1], void 0, t.indent === void 0 ? 2 : t.indent).slice(2, -3), r = n === "" ? Infinity : t.maxLength === void 0 ? 80 : t.maxLength, { replacer: i } = t;
	return (function e(t, a, o) {
		t && typeof t.toJSON == "function" && (t = t.toJSON());
		let s = JSON.stringify(t, i);
		if (s === void 0) return s;
		let c = r - a.length - o;
		if (s.length <= c) {
			let e = s.replace(Oa, (e, t) => t || `${e} `);
			if (e.length <= c) return e;
		}
		if (i != null && (t = JSON.parse(s), i = void 0), typeof t == "object" && t) {
			let r = a + n, i = [], o = 0, s, c;
			if (Array.isArray(t)) {
				s = "[", c = "]";
				let { length: n } = t;
				for (; o < n; o++) i.push(e(t[o], r, o === n - 1 ? 0 : 1) || "null");
			} else {
				s = "{", c = "}";
				let n = Object.keys(t), { length: a } = n;
				for (; o < a; o++) {
					let s = n[o], c = `${JSON.stringify(s)}: `, l = e(t[s], r, c.length + (o === a - 1 ? 0 : 1));
					l !== void 0 && i.push(c + l);
				}
			}
			if (i.length > 0) return [
				s,
				n + i.join(`,\n${r}`),
				c
			].join(`\n${a}`);
		}
		return s;
	})(e, "", 0);
}
function Aa(e, t) {
	let n = {};
	for (let r in t) e[r] !== void 0 && (n[r] = e[r]);
	for (let t in e) n[t] === void 0 && (n[t] = e[t]);
	return n;
}
function ja(e, n = 2) {
	return e = Aa(e, t.$root), e.layers && (e.layers = e.layers.map((e) => Aa(e, t.layer))), ka(e, { indent: n });
}
function Ma(e, t) {
	for (let n in e) n.indexOf("layout") === 0 && t(e[n], n);
}
function Na(e, t) {
	for (let n in e) n.indexOf("paint") === 0 && t(e[n], n);
}
function Pa(e, t) {
	return typeof t == "string" && t[0] === "@" ? Pa(e, e.constants[t]) : t;
}
function Fa(e) {
	return Array.isArray(e.stops);
}
function Ia(e, t, n) {
	e[n] = e[t], delete e[t];
}
function La(e) {
	e.version = 8, ji(e, (e) => {
		e.type === "video" && e.url !== void 0 && Ia(e, "url", "urls"), e.type === "video" && e.coordinates.forEach((e) => e.reverse());
	}), Mi(e, (e) => {
		Ma(e, (e) => {
			e["symbol-min-distance"] !== void 0 && Ia(e, "symbol-min-distance", "symbol-spacing");
		}), Na(e, (e) => {
			e["background-image"] !== void 0 && Ia(e, "background-image", "background-pattern"), e["line-image"] !== void 0 && Ia(e, "line-image", "line-pattern"), e["fill-image"] !== void 0 && Ia(e, "fill-image", "fill-pattern");
		});
	}), Ni(e, {
		paint: !0,
		layout: !0
	}, (t) => {
		let n = Pa(e, t.value);
		Fa(n) && n.stops.forEach((t) => {
			t[1] = Pa(e, t[1]);
		}), t.set(n);
	}), delete e.constants, Mi(e, (e) => {
		Ma(e, (e) => {
			delete e["text-max-size"], delete e["icon-max-size"];
		}), Na(e, (t) => {
			t["text-size"] && (e.layout ||= {}, e.layout["text-size"] = t["text-size"], delete t["text-size"]), t["icon-size"] && (e.layout ||= {}, e.layout["icon-size"] = t["icon-size"], delete t["icon-size"]);
		});
	});
	function t(e) {
		function t(e) {
			return e.split(",").map((e) => e.trim());
		}
		if (Array.isArray(e)) return e;
		if (typeof e == "string") return t(e);
		if (typeof e == "object") return e.stops.forEach((e) => {
			e[1] = t(e[1]);
		}), e;
		throw Error("unexpected font value");
	}
	Mi(e, (e) => {
		Ma(e, (e) => {
			e["text-font"] &&= t(e["text-font"]);
		});
	});
	let n = 0;
	for (let t = e.layers.length - 1; t >= 0; t--) if (e.layers[t].type !== "symbol") {
		n = t + 1;
		break;
	}
	let r = e.layers.splice(n);
	return r.reverse(), e.layers = e.layers.concat(r), e;
}
function Ra(e) {
	let t = [];
	return Mi(e, (e) => {
		e.filter &&= fi(e.filter);
	}), Ni(e, {
		paint: !0,
		layout: !0
	}, ({ path: e, key: n, value: r, reference: i, set: a }) => {
		Fr(r) || n.endsWith("-transition") || i === null || (typeof r == "object" && !Array.isArray(r) ? (a(vi(r, i)), t.push(e.join("."))) : i.tokens && typeof r == "string" && a(ki(r)));
	}), e;
}
function za(e) {
	return JSON.parse(Ba(JSON.stringify(e)));
}
function Ba(e) {
	return e.replace(/"hsla?\((.+?)\)"/gi, (e, t) => {
		let n = t.match(/^(.+?)\s*,\s*(.+?)\s*,\s*(.+?)(?:\s*,\s*(.+))?$/i);
		if (n) {
			let [e, t, r, i] = n.slice(1);
			return [t, r] = [t, r].map((e) => e.endsWith("%") ? e : `${parseFloat(e) * 100}%`), `"hsl${typeof i == "string" ? "a" : ""}(${[
				e,
				t,
				r,
				i
			].filter(Boolean).join(",")})"`;
		}
		return e;
	});
}
function Va(e) {
	let t = !1;
	if (e.version === 7 && (e = La(e), t = !0), e.version === 8 && (t = !!Ra(e), t = !0), Ni(e, {
		paint: !0,
		layout: !0
	}, ({ value: e, reference: t, set: n }) => {
		t?.type === "color" && n(za(e));
	}), !t) throw Error(`Cannot migrate from ${e.version}`);
	return e;
}
var Ha = {
	type: "enum",
	"property-type": "data-constant",
	expression: {
		interpolated: !1,
		parameters: ["global-state"]
	},
	values: {
		visible: {},
		none: {}
	},
	transition: !1,
	default: "visible"
}, Ua = class {
	constructor(e, t, n) {
		this._rootKey = t, this._globalState = n, this.setValue(e);
	}
	evaluate() {
		return this._literalValue ?? this._compiledValue.evaluate({});
	}
	setValue(e) {
		if (e == null || e === "visible" || e === "none") {
			this._literalValue = e === "none" ? "none" : "visible", this._compiledValue = void 0, this._globalStateRefs = /* @__PURE__ */ new Set();
			return;
		}
		let t = Ir(e, this._rootKey, Ha, this._globalState);
		if (t.result === "error") throw this._literalValue = "visible", this._compiledValue = void 0, Error(t.value.map((e) => `${e.key}: ${e.message}`).join(", "));
		this._literalValue = void 0, this._compiledValue = t.value, this._globalStateRefs = Wr(t.value.expression);
	}
	getGlobalStateRefs() {
		return this._globalStateRefs;
	}
};
function Wa(e, t, n) {
	return new Ua(e, t, n);
}
var Ga = {
	StyleExpression: Mr,
	StylePropertyFunction: Vr,
	ZoomConstantExpression: Lr,
	ZoomDependentExpression: Rr,
	createExpression: Ir,
	createPropertyExpression: Br,
	isExpression: Fr,
	isExpressionFilter: Yr,
	isZoomExpression: zr,
	normalizePropertyExpression: Hr
}, Ka = {
	convertFunction: vi,
	createFunction: Cr,
	isFunction: yr
}, qa = {
	eachLayer: Mi,
	eachProperty: Ni,
	eachSource: ji
};
export { D as Color, j as ColorArray, y as ColorType, U as CompoundExpression, tt as EvaluationContext, st as FormatExpression, O as Formatted, qe as FormattedSection, ce as FormattedType, L as Interpolate, $e as Literal, ie as NullType, A as NumberArray, k as Padding, re as ParsingError, F as ProjectionDefinition, ae as ProjectionDefinitionType, P as ResolvedImage, rt as Step, Mr as StyleExpression, Vr as StylePropertyFunction, h as ValidationError, N as VariableAnchorOffsetCollection, Lr as ZoomConstantExpression, Rr as ZoomDependentExpression, dt as classifyRings, fi as convertFilter, vi as convertFunction, Ir as createExpression, Cr as createFunction, Br as createPropertyExpression, Wa as createVisibilityExpression, i as derefLayers, ne as diff, Li as emptyStyle, Ga as expression, nr as expressions, ri as featureFilter, ja as format, Ka as function, Ii as groupByLayout, ot as interpolates, Fr as isExpression, yr as isFunction, zr as isZoomExpression, t as latest, t as v8, Va as migrate, Hr as normalizePropertyExpression, mr as supportsPropertyExpression, C as toString, I as typeOf, Ta as validate, Z as validateStyleMin, qa as visit };
