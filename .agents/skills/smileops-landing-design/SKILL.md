---
name: smileops-landing-design
description: Default design skill for creating and reviewing SmileOps UI across marketing pages, sign-in, onboarding, dashboards and clinic workflows. Adapt the homepage typography, color and layout to each task.
---

# SmileOps landing design

Use the [homepage](../../../src/pages/LandingPage.tsx) and its [stylesheet](../../../src/styles/landing-home.css) as the visual reference. Trace the active route and imports before editing because the repo retains older page variants. Scope styles to the page or shared component.

## Shared visual language

- Use locally hosted DM Sans for headings, body text and controls. On welcoming screens, pair a tightly tracked navy headline with a short blue Georgia italic phrase. Let the words determine the line break.
- Give each screen one focal point and a clear primary action. Use generous spacing, white surfaces, subtle borders and restrained shadows.
- On marketing and account pages, use [the original sky](../../../public/assets/images/sky.png) as a decorative background. Keep the center clear for text, frame the sides with clouds, and fade into white behind product previews. Adjust the crop separately on phones so birds stay clear of the headline.
- Reuse the shared [SmileOpsWordmark](../../../src/components/brand/SmileOpsWordmark.tsx). Match the homepage ink `#102647`, action blue `#155ee6`, and border `#dfe7f2`. Reserve the solid blue rounded button for the main action. Give the secondary action a light surface and a clear destination.
## Marketing pages

- Lead with a concrete clinic benefit. On the homepage, keep “Get started” linked to `/clinic-signup` and “Sign in” to `/login`. Preserve authenticated redirects.

- Bring a readable product view into the first screen. Use [SchedulePreview](../../../src/pages/SchedulePreview.tsx) as the pattern for a visitor exploring a real workflow with clearly labeled synthetic data. Keep the preview independent of clinic sessions and live records.
- Let one selection update related details, counts and empty states together. Provide text labels and keyboard controls for interactive charts. On phones, stack panels and keep the key status visible.
- Follow the preview with answers to the visitor’s next questions. Use quiet dividers and line icons for capabilities, role selection for differences between teams, and expandable answers for setup details. Choose only the sections that serve the page. Repeat the main action where a visitor is ready to start.

## Account access and onboarding

- Follow [sign-in](../../../src/features/auth/LoginPage.tsx) and [clinic signup](../../../src/features/auth/ClinicSignupPage.tsx). Frame a centered white form with the sky and a short task heading. Keep instructions close to the relevant fields and labels visible above them.
- For multi-step forms, show progress, preserve entries on Back and validate each step before advancing. Explain what happens after submission. Distinguish a requested verification email from an activated workspace.

## Clinic workflows

- Carry the navy type, blue actions and light surfaces into dashboards, schedules, records and reports. Keep charts, tables and clinical forms on plain backgrounds. Reserve the illustrated sky and italic display headings for welcoming screens.
- Lead with the status, value or decision the user needs. Place actions near the affected records and distinguish read-only information from edits. Include units, periods and update times where needed.
- Use a labeled navigation rail and adjacent context on desktop. On phones, stack by task priority, keep primary controls reachable and allow room for fixed navigation and safe areas.

## Interaction and accessibility

- Give controls semantic labels, visible focus and distinct hover, pressed, selected and disabled states. Pair status colors with text. Preserve loading, empty, error and success states and retain input after recoverable failures.
- Respect reduced motion, reduced transparency and increased contrast preferences. For gestures or motion, [Apple Design](../apple-design/SKILL.md) is an optional interaction reference. Keep SmileOps typography, colors and components.

## Check the result

For substantial changes, review the primary flow and a meaningful error or empty state on phone and desktop. Use synthetic data and keep private records out of previews and screenshots.

Inspect the rendered page at phone, tablet and desktop widths. Check the logo crop, text wrapping, artwork placement, contrast and horizontal overflow. Test keyboard navigation and reduced motion. For the homepage, try Sunday’s empty schedule, return to a populated day, change roles, expand an FAQ, and follow both account links without submitting registration.
