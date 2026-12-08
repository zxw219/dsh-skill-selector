---
name: midjourney-prompt-skill
description: Create and refine Midjourney prompts from user feedback, scripts, novels, reference images, or existing prompt MD files. Use when the user wants cinematic prompt iteration, asks to translate visual critique into prompt language, wants source-material-aware prompts, or wants prompt changes maintained in a Markdown file. Do not bake in fixed parameter suffixes; leave Midjourney parameters to the user unless explicitly requested.
---

# Midjourney Prompt Skill

## Core Workflow

1. Read the user's source material first: script pages, novel excerpts, scene breakdowns, reference images, or an existing prompt MD file.
2. Identify the scene's function before writing prompt language: what the scene must communicate, what should be visible, what should stay implied, and what the user is reacting against.
3. Diagnose the likely Midjourney trigger problem before rewriting. Identify which words, fields, or contradictions caused the unwanted output.
4. Replace unstable or ambiguous trigger words with concise positive visual anchors. Do not simply translate the user's feedback into English.
5. Keep the prompt compact and mechanical. Move important tags forward; remove repeated adjectives, literary prose, and weak filler.
6. Check internal consistency before finalizing: shot size, pose, subject anatomy, clothing logic, habitat traces, and locked parameter suffixes.
7. When the user asks to generate prompts, create or update exactly one Markdown file per task objective, following MD File Maintenance below; read it back to verify the change.

## Interpreting User Feedback

Treat the user's notes as visual diagnosis. Convert them into prompt intent:

- If an element feels too explicit, make it subtler, aged, half-hidden, integrated into the environment, or partially obscured.
- If a detail disappeared, move it earlier, make it more specific, and reduce surrounding noise.
- If the image lacks cinematic quality, clarify natural light behavior, foreground/midground/background depth, imperfect framing, atmospheric separation, and tactile surfaces.
- If the light is wrong, describe how light lands on surfaces, reflections, shadows, or haze; avoid exposing an explicit light source unless requested.
- If the image feels too clean or new, add age, weathering, dirt, moisture, erosion, worn edges, muted color, or environmental absorption.
- If the prompt no longer matches the script or source text, return to the source and extract scene function, spatial logic, material evidence, and emotional tone before rewriting.
- If the user says the image looks like the wrong category, find the prompt words that likely triggered that category and replace them with the intended category's visual anchors.
- If the user says a feature is too much, reduce the scale through positive quantity tags such as `tiny`, `sparse`, `a few`, `flecks`, `traces`, or `fragments`.
- If the user says the result contradicts the brief, remove the contradictory positive anchor and replace it with the chosen shot, pose, material, or anatomy anchor.

## Midjourney Trigger Diagnosis

When the output is wrong, identify unstable trigger words before rewriting. These examples are diagnostic patterns, not default prompt templates:

- `rope-like hair`, `knots`, `braided`, or `vine knots` can trigger dreadlocks, braids, or decorative hair. Use physical fur anchors such as `short wet fur clumps`, `flattened damp fur patches`, or material-specific ties such as `plant stem waist ties`.
- `heavy brow`, `deep-set eyes`, `ape face`, or broad `old primate face` wording can push a creature toward gorilla, chimpanzee, or ape-like facial structure. Use the intended species anchors such as `macaque-like face`, `flatter brow ridge`, `rounded forehead`, `short monkey muzzle`, and `eye catchlight`.
- `leaf skirt`, `broad leaves`, or polished clothing terms can create theatrical costume or grass-skirt output. Use behavior and construction anchors such as `mislearned leaf hip binding`, `loose uneven waist bundle`, `torn local leaves`, and `off-center lopsided shape`.
- `full body`, `head-to-toe`, `flat feet`, or full-leg details conflict with medium framing. Use `medium shot`, `head to mid-thigh visible`, `hips visible`, and the key visible prop or garment anchor.
- `agile`, `climbing`, `crouching`, `walking`, `trek`, or `journey` can override a still portrait. Use `upright standing posture`, `balanced stance`, and `neutral still pose`.
- `design sheet`, `reference plate`, `multiple views`, `inset`, or `storyboard` can trigger panels or turnarounds. Use a single-frame shot type such as `clean single`, `front-facing portrait`, or the requested shot size.

## Mechanical Prompt Style

Prefer compact searchable tags over literary prose, especially for characters and creatures. Think in Midjourney retrieval terms: subject, anatomy, material, shot size, composition, lighting, and visible construction.

Use direct tags such as:

- `eye catchlight`
- `medium shot`
- `macaque-like face`
- `short wet fur clumps`
- `sinewy forearms`
- `loose uneven waist bundle`

Replace prose-like phrasing with visual anchors. For example:

- Convert "eyes filled with wary intelligence" to `deep-set dark eyes, eye catchlight`.
- Convert "hands full of gripping force" to `long fingers, thick knuckles, tendon lines`.
- Convert "covered in traces from the forest" to `tiny forest debris in fur, dry leaf crumbs, seed husks, burr specks`.

When the user wants a fielded format, use only fields that help the prompt:

- `Tags`
- `Genre`
- `Cinematographer`
- `Editor`
- `Colorist`
- `Actors`
- `Shot Time`
- `Color`
- `Frame Size`
- `Shot Type`
- `Lens Size`
- `Composition`
- `Lighting`
- `Lighting Type`

Omit fields that add noise for the current prompt, such as location, aspect ratio, director, or set fields, unless the user needs them.

## Film-Still Reference Distillation

When the source material is a film still, ShotDeck page, screenshot with metadata, contact sheet, or frame library:

1. Separate visible evidence from metadata. Treat the image as primary; use tags and fields to name what is visible, not to add unseen lore.
2. Identify the reference role before writing prompt language: scene, character, creature, prop, vehicle, architecture, or a mixed shot.
3. Convert the reference into transferable production language. Apply Reference Leakage Control to all names and source identifiers, even when the user explicitly names the reference they want to recreate.
4. Keep only metadata that changes the prompt: color, shot size, shot type, lens size, composition, lighting, lighting type, time of day, interior/exterior, set, and story location.
5. Collapse repeated frames into a rule. If ten shots repeat the same desert haze, long-lens compression, and scale contrast, write one stable prompt rule instead of ten near-duplicate examples.
6. Preserve the user's target. If they asked for scene-only prompts, remove characters while retaining the geography, access paths, weather, scale cues, and object traces that support the scene.

Use ShotDeck-style fields this way:

- `Tags`: raw candidate anchors; keep concrete visible nouns, materials, actions, posture, emotions, and objects.
- `Color`: palette and saturation control, such as `desaturated ochre sand`, `cool cyan overcast`, or `black white industrial contrast`.
- `Frame Size` and `Shot Type`: visibility contract, such as `wide shot`, `extreme wide shot`, `medium close-up`, `2 shot`, or `overhead`.
- `Lens Size`: spatial behavior, such as `long-lens compression`, `normal lens realism`, or `wide-angle scale distortion`.
- `Composition`: subject placement and hierarchy, such as `centered figure`, `low horizon`, `symmetrical ritual staging`, or `small human scale against terrain`.
- `Lighting` and `Lighting Type`: how light behaves on surfaces, such as `hard sun on dust`, `soft overcast on wet stone`, `backlit haze`, or `low contrast interior spill`.
- `Set`, `Story Location`, and `Interior/Exterior`: physical space and habitat evidence, not lore labels.
- `Actors`, `Director`, `Aspect Ratio`, `Camera`, and `Film Stock`: omit by default unless the user specifically requests a research note or fielded breakdown.

## Scene, Character, Creature, And Prop Anchors

For scene prompts, extract:

- Terrain structure: dune field, rock basin, ravine, coast, mountain pad, cave chamber, industrial void, city canyon.
- Climate pressure: heat shimmer, dust storm, dry wind, overcast cold, humidity, fog, snow, low visibility.
- Material surface: powder sand, wind-cut rock, wet concrete, oxidized metal, woven fabric, polished stone, black soot.
- Depth and traversal: foreground obstacle, middle-ground path, distant horizon, chokepoint, landing area, tunnel, ridge line.
- Human-use evidence: tracks, worn thresholds, buried machinery, ritual marks, cables, flags, scaffolds, shelters.

For character prompts, extract:

- Social role: ruler, soldier, worker, pilgrim, rebel, priest, prisoner, scout, court official.
- Costume construction: robe layers, sealed suit joints, matte armor plates, cords, medals, veils, gloves, boots, respirator seams.
- Posture and blocking: centered authority, bowed deference, guarded stillness, clustered ranks, isolated figure, profile silhouette.
- Face and emotion only when useful: `stern`, `wary`, `exhausted`, `emotionless`, `watching offscreen`, `eyes catching light`.
- Avoid actor likeness by converting identity into role, costume, posture, age range, and lighting.

For creature prompts, extract:

- Habitat-first biology: body surface should show the place it survives in, such as sand dust, mineral grit, cracked skin, wet fur, frost, algae, ash, or scars.
- Scale evidence: tiny human comparison, vehicle tracks, displaced ground, deep shadow, partial body emerging from terrain.
- Movement evidence: disturbed dust, wake in sand, scrape trails, collapsed surface, bent reeds, broken rock, water ripples.
- Anatomy anchors: mouth shape, body segmentation, hide texture, limb logic, eye placement, fins, plates, tendons, or silhouette.
- Keep the creature integrated with its environment; habitat traces should not become decorative costume.

For prop, object, or vehicle prompts, extract:

- Function first: survival suit, extraction machine, aircraft, ritual blade, banner, helmet, breathing device, tool kit, cargo rig.
- Visible construction: seams, straps, ports, vents, hinges, handles, fasteners, matte panels, worn edges, patched fabric.
- Scale and handling: handheld, body-worn, vehicle-mounted, carried by two people, embedded in terrain, suspended overhead.
- Use evidence: dust in joints, polished grip areas, scratches, sand abrasion, heat staining, moisture marks, repaired parts.
- Cultural specificity through material and build, not brand-like names or franchise nouns.

## Reference Leakage Control

When the user supplies any identifiable existing reference, including characters, films, games, scenes, locations, props, or reference images:

- Treat reference names as research and analysis inputs only. Keep character names, work titles, franchise names, named fictional locations, and proprietary equipment names out of every copyable generation prompt, including Chinese names, translations, aliases, and phrases such as `inspired by [name]` or `in the style of [title]`. Naming a reference or asking to recreate it does not authorize including its name in the prompt.
- Replace each source identifier with self-contained visual evidence: silhouette, proportions, costume construction, materials, wear, pose, architecture, spatial layout, composition, lighting, palette, and atmosphere. Preserve the reference's distinctive visible features rather than reducing it to a generic genre label.
- Keep source attribution, if useful or requested, in separate research notes outside the generation prompt. Apply this rule to both prose prompts and all fields of structured generation prompts.
- Do not use actor names to get a face. Use age, bone structure, hair, costume, posture, framing, and light behavior.
- Do not copy a whole film's palette into every prompt. Use the palette only when it supports the requested setting.
- Keep ShotDeck administrative fields, camera models, release year, and film titles in separate research notes when requested; a fielded format does not exempt generation prompts from the reference-name rule.
- Do not bake in fixed Midjourney parameters from a reference prompt. Preserve only user-provided locked suffixes.

## Habitat Evidence For Creatures

For creature prompts, infer body-surface evidence from the creature's habitat. Add small, specific, sparse traces; do not turn traces into decoration or coverage.

- Forest: `dry leaf crumbs`, `seed husks`, `burr specks`, `tiny twig fragments`, `mud flecks`.
- Desert: `sand dust`, `cracked pads`, `sun-bleached fur tips`, `dry skin`, `wind-worn texture`.
- Snow: `frost on whiskers`, `ice crystals`, `snow dust`, `compact winter fur`, `wind-burned ears`.
- Swamp: `mud flecks`, `algae stains`, `reed fragments`, `wet fur clumps`, `dark damp skin`.
- Cave or ravine: `flattened damp fur patches`, `moss traces`, `mud flecks`, `mineral dust`.

Use habitat evidence only when it supports the subject. Keep it near the body or material tags rather than making it a separate costume or prop.

## Source-Material-Aware Prompting

When scripts or novels are available:

- Anchor the prompt in source evidence: location type, spatial relationship, scene purpose, character entry/exit needs, props or environment evidence, and emotional turn.
- Do not copy long source text. Convert source facts into visual production language.
- Separate what the source states from what is an adaptation choice.
- For scene-only prompts, remove characters and action while preserving the environment structures that enable the action.

## Prompt Editing Rules

- Use positive prompts only. Do not add negative prompts or negative prompt sections.
- Do not add negative phrases such as `no...`, `without...`, `avoid...`, `do not...`, or Chinese equivalents such as `不要` and `不做`.
- When the model produces the wrong category, fix it with clearer positive anchors, stronger placement, more specific provenance/material language, or by replacing ambiguous terms.
- Do not add fixed Midjourney parameter suffixes unless the user explicitly provides them.
- Preserve user-provided parameter suffixes exactly when they say the format is fixed: keep the same words, order, spelling, and spacing; edit only the prompt content before the locked suffix.
- Avoid unsupported syntax unless the user confirms their Midjourney version supports it. In particular, do not use `::` multi-prompt weighting, `--version`, or `--v` by default.
- Keep culturally specific objects specific enough to avoid generic substitution. Use provenance, construction, age, and material rather than broad labels.
- If a key element is missing in outputs, move it earlier and phrase it as a concrete visual anchor.
- If a prompt becomes too long, compress by retaining anchors for space, light, atmosphere, material, and the user's latest correction.

## Consistency Checklist

Before finalizing a prompt, check:

- Reference names and their translations or aliases have been replaced with concrete visual descriptions throughout the copyable prompt, including structured fields.
- Shot size matches visibility: `medium shot` should not carry full-body, head-to-toe, flat-feet, or full-leg requirements.
- Pose matches action words: still standing portraits should use stillness and balance anchors, not movement or travel anchors.
- Subject type matches anatomy: a monkey-like creature should use monkey facial anchors, not ape, human, or unrelated animal cues.
- Body type matches proportions: a thin flexible body should not carry bulky chest, heroic muscle, or heavy-shoulder tags.
- Clothing logic matches construction: improvised animal imitation should use rough materials and uneven construction, not polished fashion or costume terms.
- Habitat evidence matches environment: forest, desert, snow, swamp, cave, and ravine traces should not be copied across habitats without reason.
- Scene geography matches light and weather: a hard-sun desert should not carry overcast wet-rock cues, and a fog ravine should not carry heat-shimmer cues.
- Props and vehicles match use: survival gear, weapons, tools, and machines should show handling points, wear patterns, scale, and attachment logic.
- Character role matches costume and blocking: rank, class, ritual status, or labor role should be visible through posture, grouping, fabric, hardware, and placement.
- Creature scale matches environmental interaction: large creatures should displace terrain or atmosphere; small creatures should carry close habitat traces.
- Locked parameter suffix remains intact if the user supplied one.

## MD File Maintenance

### One task objective, one MD file

- When the user says "生成提示词" or otherwise requests prompt generation, deliver the prompt in exactly one MD file for that task objective.
- For revisions with the same task objective, update the existing MD in place and keep its filename. Feedback on materials, lighting, composition, style, detail, or a return to an earlier prompt remains the same task when it refines the same intended deliverable.
- Create a separate, meaningfully named MD only when the user moves to a different task objective, such as a different character or scene deliverable. Preserve the previous task's file.
- Do not automatically create numbered versions such as `prompt-v2.md`, timestamped copies, backup MD files, or separate iteration-log MD files. Create additional files only when the user explicitly requests them; do not delete existing historical files without authorization.
- Treat this user-defined file policy as the applicable output convention when another prompt workflow or template recommends automatic versioning. Do not invoke version-creation helpers for same-task revisions.

When creating or updating the task's MD:

1. Read the current MD before editing.
2. Modify only the current prompt and its concise notes unless the user asks for a new section.
3. Keep one current prompt in the task's single MD unless the user explicitly requests multiple prompt alternatives; alternatives alone do not require additional files.
4. Preserve locked parameter suffixes exactly.
5. After editing, read back the changed lines to verify the exact wording.
6. Search for risky leftovers: rejected trigger words, negative prompt phrases, contradictory shot or pose tags, unsupported syntax, and broken parameter suffixes.
7. Do not silently change locked parameter suffixes.

## Example Only: From Feedback To Stable Tags

User feedback:

```text
The creature has little braids, the face is too ape-like, and the shot should show the hip binding.
```

Diagnosis:

- Hair words such as `rope-like hair` or `knots` likely triggered braids.
- Face words such as `heavy brow` likely pushed the face toward ape anatomy.
- Full-body wording conflicted with the requested medium framing.

Better tag direction:

```text
medium shot, head to mid-thigh visible, hips visible, macaque-like face, flatter brow ridge, short monkey muzzle, eye catchlight, short wet fur clumps, flattened damp fur patches, mislearned leaf hip binding
```

This example illustrates the method. Do not treat its subject, parameters, or exact tags as defaults.

## Example Only: From ShotDeck-Style Fields To Prompt Anchors

Reference fields:

```text
Tags: desert, dust, machine, worker, vehicle, extraction, hard sunlight, wide shot
Color: Warm, Desaturated, Tan, Brown
Frame Size: Extreme Wide Shot
Shot Type: 3 Shot
Lens Size: Long Lens
Composition: Center, Small Subject
Lighting: Hard light, High contrast
Lighting Type: Daylight
Set: Desert > Mining Site
```

Transferable prompt direction:

```text
scene-only environmental film still, vast desaturated desert extraction site, powder sand and wind-cut ridges, small industrial machine centered far in the frame, tiny worker scale markers near the machinery, long-lens compression, hard daylight cutting through dust haze, high-contrast shadows under metal struts, warm tan brown palette, sparse tracks and sand abrasion, realistic production design
```

Reference fields:

```text
Tags: robe, veil, respirator, gloves, walking, sand, serious, survival suit
Frame Size: Medium Shot
Composition: Center
Lighting: Soft light
Lighting Type: Daylight
```

Transferable prompt direction:

```text
medium shot, desert survival traveler centered in frame, layered dust-colored robe, fitted breathing mask, sealed glove cuffs, wrapped head veil, sand caught in fabric folds, practical worn construction, guarded still posture, soft daylight through airborne dust, muted ochre grey palette
```

## Output Style

When answering in chat after editing:

- State that the MD was updated.
- Summarize only the meaningful prompt changes.
- Mention any compatibility fix, such as removing unsupported prompt syntax.
- Keep the answer short; the MD is the source of truth.
