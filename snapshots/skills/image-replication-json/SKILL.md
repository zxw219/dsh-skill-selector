---
name: image-replication-json
description: >
  Generate a structured JSON prompt from one or more reference images to faithfully recreate a final still frame:
  composition, framing, camera angle, lighting, color palette, tone, shadow structure, material texture,
  atmosphere, and realism. Use when the user asks for JSON, prompt writing, visual replication,
  subject replacement, frame recreation, "复刻", "还原", "构图", "色调", "影调", or "画面质感",
  especially when one image provides identity and another provides the shot, and some references will not be uploaded
  to the target model and must be fully reconstructed in text. Do not use for direct bitmap editing,
  identifying a person, or multi-image video storyboard/Seedance workflows unless the user explicitly asks
  for a still-frame image prompt.
---

# Image Replication JSON

Turn one or more reference images into a self-contained JSON prompt that recreates the desired final still frame through text alone when needed.

## Core Workflow

1. Confirm that the user provided one or more reference images. If no image is available, ask for the image before generating JSON.
2. Observe each image as visual evidence. Do not identify real people by name; describe only visible traits, pose, clothing, and scene facts.
3. Assign internal roles when multiple images are present:
   - identity source;
   - shot or composition source;
   - light and color source;
   - texture or atmosphere source.
4. Extract hard fidelity anchors:
   - aspect ratio, crop, shot size, camera height, angle, and lens feel;
   - subject count, position, scale, pose, gaze, body angle, and silhouette;
   - foreground, midground, background, occlusion, negative space, and focus/blur;
   - light source, direction, highlight shape, shadow density, black level, and exposure rolloff;
   - dominant colors, secondary colors, accent colors, shadow hue, highlight hue, saturation, and approximate region colors;
   - material texture, surface wear, grain/noise, lens softness, haze, reflections, and realism level.
5. Before generating any JSON for a new task, first output a concise Chinese understanding summary of the image or images:
   - what the subject is;
   - what the scene is;
   - what the composition is doing;
   - what the lighting and color are doing;
   - which details are the hardest fidelity locks.
6. Stop after that understanding summary and wait for the user's confirmation. Do not output the final JSON until the user explicitly agrees that the understanding is correct.
7. Read `references/json-output-schema.md` before composing the final JSON.
8. If any controlling reference will not be uploaded to the target model, fully reverse-engineer that reference into direct shot, composition, light, color, and texture language inside the JSON. Never rely on shorthand such as "use the first image's framing."
9. For exact shot replication from a non-uploaded reference, explicitly lock the details that most often collapse into a generic portrait:
   - how large the face or subject is inside the frame;
   - exact camera height relative to chin, eyes, or shoulders;
   - head tilt direction and strength;
   - gaze direction and where the eyes fall;
   - which side of the frame is occupied by face, hair mass, shadow mass, or empty space;
   - whether the background is structureless or contains visible corners, ceiling lines, windows, furniture, or horizon;
   - whether the palette is cyan-green, ordinary blue, warm white, fluorescent yellow-green, or another specific bias;
   - whether the image is darker, flatter, dirtier, or more desaturated than a normal clean portrait;
   - whether the skin should look flushed, drained, gray, sweaty, swollen, cold, or freshly exercised.
10. If one of those details is decisive in the reference frame, write it into positive fields even when it feels overly specific. Do not assume the model will infer it from a general mood description.
11. Write the final prompt as direct generative language. Do not rely on phrases like "same as the reference image"; translate all visible facts into the JSON fields.
12. Treat every answer as a fresh standalone final version. Do not mention previous rounds, old mistakes, correction history, or "changed from the last version" language inside the JSON.
13. After one scene is completed, forget all scene-specific context from earlier scenes. Do not carry forward prior scene styling, role assignment, color decisions, subject swaps, clothing rules, or correction notes unless the user explicitly restates them.
14. Put important visual facts in positive fields first. Use the negative prompt only to block likely drift that is still plausible in the current image request.

## Output Behavior

- Every new task starts in understanding mode, not JSON mode.
- In understanding mode, output only a concise Chinese summary of your image understanding and the key fidelity locks, then stop and wait for user confirmation.
- After the user confirms, switch to JSON mode and output one copy-paste-ready JSON only.
- In JSON mode, if formatting is needed, use one `json` fenced block and no prose before or after it.
- Use Chinese for prompt fields by default unless the user asks for another language.
- If the user explicitly asks for analysis plus JSON in one turn, still pause after the analysis summary unless they explicitly say to skip confirmation.
- If the user names a target image model, keep the JSON structure but adapt `target_model` and wording to that model.
- If the user asks for exact replication, include approximate region-level color anchors and pose/composition geometry.
- Default to a compact schema. Merge overlapping observations instead of splitting them into many small fields.
- Compact does not mean thin. If a non-uploaded reference controls the shot, increase density inside the existing fields instead of shortening the description.
- Avoid duplicate meaning across `observation`, `locks`, `negative`, and `variation` sections. If one section already carries the needed constraint clearly, do not restate it elsewhere.
- In the final JSON, never mention `图片一`, `图片二`, `image 1`, `image 2`, `reference image`, upload strategy, or internal role labels. Describe only the final desired frame.
- Each scene is independent. Once one scene JSON has been delivered, treat the next scene as a blank reset unless the user explicitly asks to preserve something from the previous scene.
- When the goal is "精准复刻", prefer measurable frame facts over style labels. "cold cinematic portrait" is weak; "face fills the right 55% of frame, left side is empty cyan wall, camera sits below chin, gaze drops to lower-left, overall exposure is one stop darker than normal neutral portrait" is strong.

## Constraints

- Do not invent readable text, logos, brands, city names, identities, or historical facts that are not visible.
- Do not beautify, widen, clean, relight, simplify, or add cinematic effects that would damage the source frame's identity unless the user explicitly asks for changes.
- Preserve narrow, empty, dark, blurred, cropped, or low-detail scenes as narrow, empty, dark, blurred, cropped, or low-detail.
- Keep the output useful for generation, not as an internal audit. Avoid hidden reasoning, scoring, or process notes inside the JSON.
- Do not add meaningless negations that only describe what is already absent. Example: if the prompt already defines a clean-shaven woman, do not add extra lines about "not turning back into a bearded man" unless the current image evidence truly makes that drift likely.
- Do not expose internal bookkeeping such as which image controlled identity or composition unless the user explicitly asks for an audit version.
- Do not let a generic portrait override a strange frame. If the reference depends on a harsh crop, a blank wall, an off-balance face position, a heavy dark hair mass, or an unusually dirty color temperature, those features must stay stronger than "beauty", "clean composition", or "pleasant lighting".
- Do not skip the confirmation gate for a new scene unless the user explicitly says to skip it.





