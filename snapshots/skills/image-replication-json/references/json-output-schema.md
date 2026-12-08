# JSON Output Schema

Use this reference when writing the final response for `image-replication-json`.

## Output Rules

- Every new task starts with an understanding summary, not with JSON.
- The understanding summary should briefly state subject, scene, composition, lighting/color, and the hardest fidelity locks in Chinese.
- After the understanding summary, stop and wait for the user's confirmation before producing JSON, unless the user explicitly says to skip confirmation.
- Once confirmed, output one copy-paste-ready JSON object.
- Use standard double quotes, no comments, and no trailing commas.
- If Markdown formatting is needed, output exactly one `json` fenced block and nothing else around it.
- Treat each JSON as a fresh final prompt. Do not mention previous rounds, prior failures, old versions, or correction history.
- After one scene JSON is delivered, reset scene memory completely. The next scene must not inherit framing, styling, clothing rules, role assignment, or corrections from the previous scene unless the user explicitly restates them.
- Keep every important visual fact self-contained inside the JSON. Do not write "same as reference image" as a substitute for visible details.
- Default to a compact object. Merge overlapping fields instead of spreading the same idea across many lines.
- Never mention image indices, image labels, upload strategy, or internal role assignment in the final JSON. Do not write `图片一`, `图片二`, `image 1`, `image 2`, or `reference image`.
- If a controlling reference will not be uploaded to the target model, all shot, composition, light, color, and texture facts from that reference must be fully spelled out in the JSON.
- For exact replication of a non-uploaded shot, the JSON must explicitly encode frame geometry, not just mood: face size in frame, camera height, head tilt, gaze vector, empty-space placement, background structure or lack of structure, color bias, exposure density, and skin state.
- Use negative constraints only for the highest-risk drift in the current request. Do not add extra negations that merely restate what the positive prompt already makes impossible.

## Compact Default Object

```json
{
  "prompt_type": "image_replication",
  "target_model": "model_agnostic",
  "aspect_ratio": "16:9",
  "subject": "describe the visible subject, identity traits, pose, gaze, clothing, and frame position in one compact paragraph",
  "scene": "describe the visible environment, background structure, prop boundaries, spatial compression, and what should remain out of frame",
  "composition": "describe crop, camera height, angle, lens feel, subject scale, foreground/midground/background, occlusion, and focus distribution",
  "look": "describe lighting, color palette, shadow/highlight behavior, exposure, grain, material texture, atmosphere, and any approximate color anchors that truly matter",
  "replication_prompt_cn": "write one self-contained Chinese image-generation prompt that recreates the frame without relying on the uploaded image again",
  "negative_prompt_cn": "write only the few highest-risk drifts that still need blocking",
  "notes": {
    "must_preserve": [
      "3 to 6 visible anchors that most determine similarity"
    ],
    "allowed_changes": [
      "small changes that do not damage similarity"
    ]
  }
}
```

## Expansion Rule

- Expand beyond the compact object only when the user explicitly asks for more structure, auditing detail, or model-specific fields.
- For exact replication, add approximate HEX anchors when they materially help color fidelity, especially if the visual reference itself will not be uploaded.
- If `subject`, `scene`, `composition`, and `look` already express the visual locks clearly, do not create extra `visual_locks`, `variation_rules`, or duplicate observation blocks.
- When multiple references are used, merge identity from one and shot language from another into the same final-frame description. Do not expose that merge process in field names or wording.

## Understanding Summary Shape

- Before JSON, summarize the image in plain Chinese using 4 to 6 short lines:
- `主体`: who or what is in frame and what identity traits matter.
- `场景`: what the environment is and whether the background is structured or blank.
- `构图`: camera height, crop, face or subject placement, gaze direction, and empty-space geometry.
- `光色`: lighting direction, color bias, exposure density, and the difference from a generic clean portrait.
- `硬锁点`: the few details that must not drift.
- Then stop and wait for confirmation.

## Field Guidance

- `subject` should carry only the current desired subject, not what changed from an earlier round.
- `subject` should also carry any critical skin-state facts that affect similarity, such as post-exercise flushing, drained skin, eye redness, sweat, puffiness, or cold desaturation.
- `scene` should describe the actual frame, not a broader imagined world. If the reference background is almost blank, say so and explicitly suppress walls, corners, ceiling lines, windows, furniture, or set detail.
- `composition` should be geometry-heavy and concise. Include frame share, camera height, tilt direction, gaze direction, and which side of the frame is occupied by face, hair mass, shadow, or empty space whenever those facts matter.
- `look` should combine light, color, tone, texture, and atmosphere into one dense field by default. Distinguish cyan-green from ordinary blue, fluorescent yellow-green from warm white, and "darker, flatter, dirtier" from a normal clean portrait whenever those differences drive similarity.
- `replication_prompt_cn` must read like a complete standalone final prompt, with no references to source images, role assignment, or revision history.
- `negative_prompt_cn` should stay short. Remove any item that is already safely excluded by the positive prompt.





