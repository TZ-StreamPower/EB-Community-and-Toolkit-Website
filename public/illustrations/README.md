# Illustration library (iteration 1)

Hand-drawn line style: wobbly ink outlines, flat low-saturation blue / green / grey fills, fine paper grain.
Everything is generated from editable SVG sources in `design/illustrations/src/` by the scripts in `scripts/illustrations/`.

```bash
python3 scripts/illustrations/backgrounds.py
python3 scripts/illustrations/scenarios.py
node scripts/illustrations/render.cjs        # SVG -> PNG into public/illustrations/
```

## Backgrounds (1920 × 1080)

Each has a `-soft` version washed toward the page base (#f1f4f7), for use behind text.

| File | Scene | Suggested use |
|---|---|---|
| bg-01-coast-tree | Leaning tree on a beach, sea horizon | Home hero |
| bg-02-forest-canopy | Looking up through tall trees | Co-create / Community header |
| bg-03-water-net | Pool water with a warped grid and light web | Toolkit section band |
| bg-04-rolling-hills | Hills, sheep, fence | Resource Hub (local, place) |
| bg-05-cloud-field | Puffy clouds with hatching | Showcase & Support |
| bg-06-tile-floor | Warped tiles with olive accents | Quiet section background, 404 |

## Scenarios (1200 × 900)

Fictional, stylised people living with EB. Bandaged hands and forearms, and pale peeling-skin patches with a soft pink edge, are shown gently and without wounds.

| File | Scenario | Suggested page |
|---|---|---|
| sc-01-drawing-with-holder | Drawing at a desk with the adjustable holder | Toolkit detail, Home updates |
| sc-02-morning-care-routine | A carer and child with a supplies tray during a dressing routine | Community (care experiences) |
| sc-03-maker-prints-prototype | A maker 3D-printing the holder | Co-create, Resource Hub (makers) |
| sc-04-co-design-session | Co-design with sketches and a remote OT adviser | Project workspace |
| sc-05-settling-into-class | A student with a cushioned pencil in class | Community (school & work) |
| sc-06-community-showcase | Visitors, including a wheelchair user, at an artwork wall | Showcase & Support |
