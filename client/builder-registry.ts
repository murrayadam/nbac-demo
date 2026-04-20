/**
 * Builder.io Publish — Component Registry (Gen 2 SDK, Vite/React)
 *
 * Design tokens sourced from client/global.css CSS variables:
 *   Colors  : --primary (hsl 0 100% 47%), --secondary (hsl 207 45% 35%)
 *             --background, --foreground, --muted, --accent, --destructive
 *   Fonts   : "Knockout" (h1-h3), "Roboto" (body / h4-h6), "Inter"
 *   Radius  : --radius = 0.5rem (lg), calc(-2px) md, calc(-4px) sm
 *
 * Usage: pass `customComponents` to every <Content /> renderer.
 */

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";

// ─── Design token helpers ──────────────────────────────────────────────────
const COLOR_TOKENS = [
  "hsl(var(--primary))",
  "hsl(var(--primary-foreground))",
  "hsl(var(--secondary))",
  "hsl(var(--secondary-foreground))",
  "hsl(var(--background))",
  "hsl(var(--foreground))",
  "hsl(var(--muted))",
  "hsl(var(--muted-foreground))",
  "hsl(var(--accent))",
  "hsl(var(--accent-foreground))",
  "hsl(var(--destructive))",
  "hsl(var(--card))",
  "hsl(var(--card-foreground))",
  "hsl(var(--border))",
];

const FONT_TOKENS = [
  "Knockout, sans-serif",
  "Roboto, sans-serif",
  "Inter, sans-serif",
];

export const customComponents = [
  // ─── Button ───────────────────────────────────────────────────────────────
  {
    component: Button,
    name: "Button",
    inputs: [
      {
        name: "variant",
        friendlyName: "Variant",
        type: "text",
        enum: ["default", "destructive", "outline", "secondary", "ghost", "link"],
        defaultValue: "default",
        helperText: "Visual style of the button",
      },
      {
        name: "size",
        friendlyName: "Size",
        type: "text",
        enum: ["default", "sm", "lg", "icon"],
        defaultValue: "default",
      },
      {
        name: "children",
        friendlyName: "Label",
        type: "text",
        defaultValue: "Click me",
      },
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
    canHaveChildren: true,
  },

  // ─── Badge ────────────────────────────────────────────────────────────────
  {
    component: Badge,
    name: "Badge",
    inputs: [
      {
        name: "variant",
        friendlyName: "Variant",
        type: "text",
        enum: ["default", "secondary", "destructive", "outline"],
        defaultValue: "default",
      },
      {
        name: "children",
        friendlyName: "Text",
        type: "text",
        defaultValue: "Badge",
      },
    ],
    canHaveChildren: true,
  },

  // ─── Card family ──────────────────────────────────────────────────────────
  {
    component: Card,
    name: "Card",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: CardHeader,
    name: "Card Header",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: CardTitle,
    name: "Card Title",
    inputs: [
      {
        name: "children",
        friendlyName: "Title Text",
        type: "text",
        defaultValue: "Card Title",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: CardDescription,
    name: "Card Description",
    inputs: [
      {
        name: "children",
        friendlyName: "Description Text",
        type: "text",
        defaultValue: "Card description goes here.",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: CardContent,
    name: "Card Content",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: CardFooter,
    name: "Card Footer",
    canHaveChildren: true,
    inputs: [],
  },

  // ─── Input ────────────────────────────────────────────────────────────────
  {
    component: Input,
    name: "Input",
    inputs: [
      {
        name: "type",
        friendlyName: "Input Type",
        type: "text",
        enum: ["text", "email", "password", "number", "tel", "url", "search"],
        defaultValue: "text",
      },
      {
        name: "placeholder",
        friendlyName: "Placeholder",
        type: "text",
        defaultValue: "Enter value…",
      },
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },

  // ─── Textarea ─────────────────────────────────────────────────────────────
  {
    component: Textarea,
    name: "Textarea",
    inputs: [
      {
        name: "placeholder",
        friendlyName: "Placeholder",
        type: "text",
        defaultValue: "Enter text…",
      },
      {
        name: "rows",
        friendlyName: "Rows",
        type: "number",
        defaultValue: 4,
      },
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },

  // ─── Label ────────────────────────────────────────────────────────────────
  {
    component: Label,
    name: "Label",
    inputs: [
      {
        name: "children",
        friendlyName: "Text",
        type: "text",
        defaultValue: "Label",
      },
      {
        name: "htmlFor",
        friendlyName: "For (input id)",
        type: "text",
        advanced: true,
      },
    ],
    canHaveChildren: true,
  },

  // ─── Checkbox ─────────────────────────────────────────────────────────────
  {
    component: Checkbox,
    name: "Checkbox",
    inputs: [
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },

  // ─── Switch ───────────────────────────────────────────────────────────────
  {
    component: Switch,
    name: "Switch",
    inputs: [
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },

  // ─── Separator ────────────────────────────────────────────────────────────
  {
    component: Separator,
    name: "Separator",
    inputs: [
      {
        name: "orientation",
        friendlyName: "Orientation",
        type: "text",
        enum: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
      {
        name: "decorative",
        friendlyName: "Decorative (aria-hidden)",
        type: "boolean",
        defaultValue: true,
        advanced: true,
      },
    ],
  },

  // ─── Skeleton ─────────────────────────────────────────────────────────────
  {
    component: Skeleton,
    name: "Skeleton",
    inputs: [
      {
        name: "className",
        friendlyName: "CSS Classes",
        type: "text",
        defaultValue: "h-4 w-full",
        helperText: "Tailwind classes to control width/height of the skeleton",
        advanced: true,
      },
    ],
  },

  // ─── Progress ─────────────────────────────────────────────────────────────
  {
    component: Progress,
    name: "Progress",
    inputs: [
      {
        name: "value",
        friendlyName: "Value (0–100)",
        type: "number",
        defaultValue: 50,
      },
    ],
  },

  // ─── Slider ───────────────────────────────────────────────────────────────
  {
    component: Slider,
    name: "Slider",
    inputs: [
      {
        name: "defaultValue",
        friendlyName: "Default Value",
        type: "list",
        defaultValue: [50],
      },
      {
        name: "min",
        friendlyName: "Min",
        type: "number",
        defaultValue: 0,
      },
      {
        name: "max",
        friendlyName: "Max",
        type: "number",
        defaultValue: 100,
      },
      {
        name: "step",
        friendlyName: "Step",
        type: "number",
        defaultValue: 1,
      },
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },

  // ─── Toggle ───────────────────────────────────────────────────────────────
  {
    component: Toggle,
    name: "Toggle",
    inputs: [
      {
        name: "variant",
        friendlyName: "Variant",
        type: "text",
        enum: ["default", "outline"],
        defaultValue: "default",
      },
      {
        name: "size",
        friendlyName: "Size",
        type: "text",
        enum: ["default", "sm", "lg"],
        defaultValue: "default",
      },
      {
        name: "children",
        friendlyName: "Content",
        type: "text",
        defaultValue: "Toggle",
      },
      {
        name: "disabled",
        friendlyName: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
    canHaveChildren: true,
  },

  // ─── Tabs family ──────────────────────────────────────────────────────────
  {
    component: Tabs,
    name: "Tabs",
    inputs: [
      {
        name: "defaultValue",
        friendlyName: "Default Tab",
        type: "text",
        defaultValue: "tab1",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: TabsList,
    name: "Tabs List",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: TabsTrigger,
    name: "Tabs Trigger",
    inputs: [
      {
        name: "value",
        friendlyName: "Tab Value",
        type: "text",
        defaultValue: "tab1",
        helperText: "Must match the value on the corresponding Tabs Content",
        required: true,
      },
      {
        name: "children",
        friendlyName: "Label",
        type: "text",
        defaultValue: "Tab",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: TabsContent,
    name: "Tabs Content",
    inputs: [
      {
        name: "value",
        friendlyName: "Tab Value",
        type: "text",
        defaultValue: "tab1",
        helperText: "Must match the value on the corresponding Tabs Trigger",
        required: true,
      },
    ],
    canHaveChildren: true,
  },

  // ─── Avatar family ────────────────────────────────────────────────────────
  {
    component: Avatar,
    name: "Avatar",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: AvatarImage,
    name: "Avatar Image",
    inputs: [
      {
        name: "src",
        friendlyName: "Image URL",
        type: "file",
        allowedFileTypes: ["jpeg", "jpg", "png", "gif", "webp", "svg"],
      },
      {
        name: "alt",
        friendlyName: "Alt Text",
        type: "text",
        defaultValue: "",
      },
    ],
  },
  {
    component: AvatarFallback,
    name: "Avatar Fallback",
    inputs: [
      {
        name: "children",
        friendlyName: "Initials / Text",
        type: "text",
        defaultValue: "AB",
      },
    ],
  },

  // ─── Alert family ─────────────────────────────────────────────────────────
  {
    component: Alert,
    name: "Alert",
    inputs: [
      {
        name: "variant",
        friendlyName: "Variant",
        type: "text",
        enum: ["default", "destructive"],
        defaultValue: "default",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: AlertTitle,
    name: "Alert Title",
    inputs: [
      {
        name: "children",
        friendlyName: "Title",
        type: "text",
        defaultValue: "Alert Title",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: AlertDescription,
    name: "Alert Description",
    inputs: [
      {
        name: "children",
        friendlyName: "Description",
        type: "text",
        defaultValue: "Alert description.",
      },
    ],
    canHaveChildren: true,
  },

  // ─── Accordion family ─────────────────────────────────────────────────────
  {
    component: Accordion,
    name: "Accordion",
    inputs: [
      {
        name: "type",
        friendlyName: "Type",
        type: "text",
        enum: ["single", "multiple"],
        defaultValue: "single",
      },
      {
        name: "collapsible",
        friendlyName: "Collapsible",
        type: "boolean",
        defaultValue: true,
        helperText: "Only applicable when type is 'single'",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: AccordionItem,
    name: "Accordion Item",
    inputs: [
      {
        name: "value",
        friendlyName: "Value",
        type: "text",
        defaultValue: "item-1",
        required: true,
      },
    ],
    canHaveChildren: true,
  },
  {
    component: AccordionTrigger,
    name: "Accordion Trigger",
    inputs: [
      {
        name: "children",
        friendlyName: "Label",
        type: "text",
        defaultValue: "Accordion Item",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: AccordionContent,
    name: "Accordion Content",
    inputs: [
      {
        name: "children",
        friendlyName: "Content",
        type: "text",
        defaultValue: "Accordion content goes here.",
      },
    ],
    canHaveChildren: true,
  },

  // ─── Breadcrumb family ────────────────────────────────────────────────────
  {
    component: Breadcrumb,
    name: "Breadcrumb",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: BreadcrumbList,
    name: "Breadcrumb List",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: BreadcrumbItem,
    name: "Breadcrumb Item",
    canHaveChildren: true,
    inputs: [],
  },
  {
    component: BreadcrumbLink,
    name: "Breadcrumb Link",
    inputs: [
      {
        name: "href",
        friendlyName: "URL",
        type: "url",
        defaultValue: "/",
      },
      {
        name: "children",
        friendlyName: "Label",
        type: "text",
        defaultValue: "Page",
      },
    ],
    canHaveChildren: true,
  },
  {
    component: BreadcrumbPage,
    name: "Breadcrumb Page (current)",
    inputs: [
      {
        name: "children",
        friendlyName: "Label",
        type: "text",
        defaultValue: "Current Page",
      },
    ],
  },
  {
    component: BreadcrumbSeparator,
    name: "Breadcrumb Separator",
    inputs: [],
  },
];

/**
 * Design token reference — exported for documentation purposes.
 * These map directly to the CSS custom properties defined in client/global.css.
 */
export const designTokens = {
  colors: {
    primary: "hsl(0, 100%, 47%)",
    primaryForeground: "hsl(0, 0%, 100%)",
    secondary: "hsl(207, 45%, 35%)",
    secondaryForeground: "hsl(0, 0%, 100%)",
    background: "hsl(0, 0%, 100%)",
    foreground: "hsl(0, 0%, 0%)",
    muted: "hsl(210, 40%, 96.1%)",
    mutedForeground: "hsl(215.4, 16.3%, 46.9%)",
    accent: "hsl(0, 100%, 47%)",
    accentForeground: "hsl(0, 0%, 100%)",
    destructive: "hsl(0, 84.2%, 60.2%)",
    border: "hsl(214.3, 31.8%, 91.4%)",
    ring: "hsl(0, 100%, 47%)",
  },
  typography: {
    fontHeading: "Knockout, sans-serif",   // h1, h2, h3
    fontBody: "Roboto, sans-serif",        // body, h4, h5, h6
    fontAlt: "Inter, sans-serif",          // utility/numeric
  },
  borderRadius: {
    lg: "0.5rem",                          // --radius
    md: "0.375rem",                        // calc(var(--radius) - 2px)
    sm: "0.25rem",                         // calc(var(--radius) - 4px)
  },
} as const;
