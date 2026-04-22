# DeepFake Shield AI — Design Brief

## Purpose & Audience
Cybersecurity media verification tool for professionals who need instant, trustworthy analysis of image and video authenticity. Users are security experts, journalists, and researchers demanding premium, high-confidence UX.

## Tone & Aesthetic
**Dark futuristic cybersecurity premium.** Cutting-edge tech meets professional trust. Not generic dark theme — intentional, neon-accented, glassmorphic. Confidence through clarity. High-fidelity, hackathon-winning craft.

## Color Palette (OKLCH)
| Name | OKLCH | Hex | Usage |
|------|------|-----|-------|
| Background (dark) | 0.11 0 0 | #1C1C1C | Page foundation, near-black |
| Card / Surface | 0.15 0 0 | #262626 | Glass-backed cards, elevated surfaces |
| Border | 0.22 0 0 | #3A3A3A | Subtle dividers, form inputs |
| Foreground / Text | 0.96 0 0 | #F5F5F5 | Primary text, max contrast |
| Primary (Neon Blue) | 0.65 0.28 264 | #00D9FF | CTAs, active states, highlights |
| Secondary (Neon Green) | 0.75 0.18 142 | #39FF14 | Success, verified states |
| Accent / Danger (Red) | 0.55 0.22 25 | #FF006E | Destructive, warnings, AI detected |
| Muted | 0.25 0 0 | #404040 | Secondary text, disabled, metadata |

## Typography
| Role | Font | Scale | Usage |
|------|------|-------|-------|
| Display (Heading) | Space Grotesk Bold | 32–48px | Page titles, verdict badges, hero headlines |
| Body (Regular) | DM Sans Regular | 14–16px | Paragraph text, form labels, descriptions |
| Mono (Technical) | JetBrains Mono | 12–14px | Confidence scores, metadata, timestamps |

## Elevation & Depth
- **Background** (`0.11 0 0`): Near-black page foundation
- **Card** (`0.15 0 0`): Glassmorphic surface with 70% opacity, 16px blur, 10% white border
- **Popover** (`0.19 0 0`): Floating elements, tooltips, modals
- **Interactive**: Neon glow on focus (blue/green/red), smooth transitions

## Structural Zones
| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | Glass card, 1px top border, sticky | Navigation, branding, account menu |
| Main Content | `bg-background`, grid layout | Upload area, results, timeline, charts |
| Card Sections | `.glass` utility (blur 16px) | Analysis results, metadata, evidence |
| Footer | `bg-card` with `border-t`, subtle | Copyright, links, settings |
| Modal | `.glass-subtle` (blur 12px), centered overlay | Confirm actions, alerts, details |

## Component Patterns
- **Buttons**: Primary (blue glow), Secondary (green), Destructive (red with glow)
- **Forms**: Dark inputs (`input` token), blue ring on focus, label above
- **Cards**: Glassmorphic with `.glass` utility, always include border
- **Badges**: Verdict badges (✅ Real / ⚠ AI), pulse animation, large typography
- **Timeline**: Horizontal for videos, timestamp labels in mono font, red highlights for artifacts
- **Progress**: Animated bar with blue accent, confidence percentage overlay

## Motion & Animation
| Effect | Timing | Usage |
|--------|--------|-------|
| Fade-in | 500ms ease-in-out | Page transitions, card load |
| Slide-up | 400ms cubic-bezier(0.4,0,0.2,1) | Modals, result reveals |
| Pulse | 2s infinite | Verdict badges, scanning state |
| Glow | Smooth box-shadow | Focus states, active selections |

## Spacing & Density
- **Grid**: 16px base unit, 4px sub-unit
- **Card padding**: 24px / 16px (desktop / mobile)
- **Gap between cards**: 16px
- **Section margin**: 24–32px vertical
- **Compact** on mobile (16px padding), **spacious** on desktop (24–32px padding)

## Signature Detail
**Neon glow on verification states.** Confident results glow with primary accent color (blue for real, green for verified, red for alert). Combined with glassmorphic cards, creates premium cybersecurity feel — technically sophisticated, visually distinctive.

## Constraints
- No generic shadows — use glassmorphism + neon glow only
- No animated gradients — use solid colors + glow effects
- No Rainbow/pastel tones — neon blue, green, red only
- Minimum 7:1 text contrast on dark bg
- Always include form focus ring (blue glow)
- Mobile-first: 320px minimum, scales to 1920px

