# Professional Design Heuristics
## Hard-Coded Rules for Layout Engine

*Based on principles used by Gamma, Canva, Apple Keynote, and professional design systems*

---

## 📐 SPACING RULES

### 1. **8-Point Grid System**
**Rule**: All spacing values must be multiples of 8px (0, 8, 16, 24, 32, 48, 64, 96, 128).

**Why**: Creates visual rhythm and consistency. The human eye easily recognizes 8px increments, making layouts feel intentional rather than arbitrary. This rule prevents "random" spacing like 13px or 47px that breaks visual harmony.

**Implementation**: `spacing % 8 === 0`

---

### 2. **Progressive Spacing Scale**
**Rule**: Use spacing scale progression: 8, 16, 24, 32, 48, 64, 96, 128. Never skip levels (e.g., don't go from 16 to 64 without 24 or 32).

**Why**: Maintains visual rhythm. Large jumps in spacing (16 → 64) create jarring gaps. Progressive scaling creates smooth visual flow and better hierarchy.

**Implementation**: Validate spacing values against predefined scale array.

---

### 3. **Minimum Content Padding**
**Rule**: Never use padding less than 16px on mobile, 24px on tablet, 32px on desktop.

**Why**: Insufficient padding makes content feel cramped and hard to read. Apple's Human Interface Guidelines recommend minimum 16px touch targets; text needs breathing room. Too-small padding signals amateur design.

**Implementation**: `padding >= (mobile ? 16 : tablet ? 24 : 32)`

---

### 4. **Section Gap = Content Padding**
**Rule**: Gap between sections should equal or slightly exceed internal section padding (typically gap = padding × 1.5).

**Why**: If gaps are smaller than padding, sections feel crowded together. If gaps are too large, sections feel disconnected. Matching or slightly larger gaps create visual grouping while maintaining separation.

**Implementation**: `gap = padding * 1.5` (rounded to 8pt grid)

---

### 5. **No Odd Spacing Values**
**Rule**: Never use odd-numbered spacing (except when centering: e.g., 1px for optical adjustments).

**Why**: Even numbers (8, 16, 24) create balanced, harmonious layouts. Odd numbers (15, 23, 37) feel arbitrary and break visual rhythm. Exception: 1-2px optical centering adjustments are acceptable.

**Implementation**: `spacing % 2 === 0` (with exception for optical adjustments)

---

## 🎯 ALIGNMENT RULES

### 6. **Optical Centering Over Mathematical**
**Rule**: For centered text > 48px, shift 2-4px up to compensate for visual weight.

**Why**: Large text appears off-center when mathematically centered due to visual weight distribution. The letter "A" has more visual mass at top; "g" extends below baseline. Optical centering adjusts for this perceptual difference.

**Implementation**: `visual_center = mathematical_center - (font_size > 48 ? 2-4px : 0)`

---

### 7. **Consistent Edge Alignment**
**Rule**: All elements must align to the same edge (left, right, or center) within a section, with intentional exceptions.

**Why**: Inconsistent alignment creates visual chaos. Professional layouts have clear alignment systems (like a baseline grid). Mixed alignment should be intentional (asymmetric layouts), not accidental.

**Implementation**: Group elements by alignment value; validate against section-level alignment.

---

### 8. **Baseline Grid for Typography**
**Rule**: All text baselines must align to an 8px baseline grid (vertical rhythm).

**Why**: Aligning text to a baseline grid creates professional, magazine-quality layouts. Even with different font sizes, baselines align horizontally, creating visual harmony. This is standard in editorial design.

**Implementation**: `line_height * font_size % baseline_grid === 0`

---

### 9. **Asymmetric Balance (Not Symmetry)**
**Rule**: Avoid perfect symmetry; use asymmetric balance (different-sized elements balanced by position/weight).

**Why**: Perfect symmetry feels static and formal (like certificates). Asymmetric balance is more dynamic and modern (like Apple's marketing). Large elements on left balanced by smaller elements on right creates visual interest.

**Implementation**: If `alignment.horizontal === "center"`, vary element sizes to create asymmetric balance.

---

### 10. **Left-Aligned Text by Default**
**Rule**: Use left-aligned text for body content (center/right only for headlines/special cases).

**Why**: Left-aligned text is more readable for long-form content. Eyes naturally return to the left edge. Center/justified text reduces readability and scanning speed. Center alignment should be reserved for short headlines or decorative text.

**Implementation**: `text_alignment = (content_length > 100 chars ? "left" : can_center)`

---

## 📊 HIERARCHY RULES

### 11. **Size Ratio Between Levels**
**Rule**: Typography hierarchy must maintain 1.5x–2.0x size ratio between levels (title vs. subtitle vs. body).

**Why**: If size differences are too small (1.2x), hierarchy is unclear. If too large (3x+), it feels chaotic. 1.5x–2.0x creates clear distinction while maintaining visual harmony. This is the "golden ratio" principle.

**Implementation**: `title_size / subtitle_size >= 1.5 && title_size / subtitle_size <= 2.5`

---

### 12. **Maximum 5 Hierarchy Levels**
**Rule**: Never exceed 5 distinct typography hierarchy levels (typically: display, h1, h2, body, caption).

**Why**: More than 5 levels creates confusion and makes hierarchy unclear. Users can't distinguish between 7-8 different sizes. Professional systems use 3-5 levels maximum (Apple uses 3: Title, Body, Caption).

**Implementation**: Count unique `hierarchy_level` values; `count <= 5`

---

### 13. **Weight Distribution Strategy**
**Rule**: Use weight differences sparingly (400 → 600 → 700), not extremes (300 → 900) unless intentional.

**Why**: Extreme weight contrasts (300 vs. 900) create jarring visual differences. Moderate steps (400 → 600) create hierarchy without feeling disconnected. Weight should complement size, not replace it.

**Implementation**: `weight_diff <= 300` between adjacent hierarchy levels

---

### 14. **One Primary Focus Per Screen**
**Rule**: Only one element should be hierarchy_level 1 (primary focus) per viewport.

**Why**: Multiple "most important" elements compete for attention, creating confusion. Users don't know where to look first. Professional layouts guide the eye to one primary element, then secondary, then tertiary.

**Implementation**: `count(sections where hierarchy_level === 1) === 1`

---

### 15. **Visual Weight = Hierarchy**
**Rule**: Hierarchy is created through size + weight + spacing + color contrast, not just size.

**Why**: Relying solely on size is limiting. Professional designs use multiple signals: large + bold + spaced + colored = highest hierarchy. Combining signals reinforces importance.

**Implementation**: Calculate composite hierarchy score: `size_score + weight_score + spacing_score + color_score`

---

## 🎨 RHYTHM RULES

### 16. **Vertical Rhythm Consistency**
**Rule**: All vertical spacing (margins, padding, gaps) must align to the baseline grid (8px increments).

**Why**: Consistent vertical rhythm makes layouts feel organized and professional. When spacing values are random (23px, 37px, 51px), layouts feel chaotic. Rhythm creates visual flow.

**Implementation**: `vertical_spacing % baseline_grid === 0`

---

### 17. **Repetition Creates Harmony**
**Rule**: Use repeated spacing values (e.g., all gaps = 24px, all padding = 32px) rather than varying every instance.

**Why**: Repetition creates visual harmony. Using 24px here, 32px there, 28px elsewhere feels inconsistent. Professional layouts use 2-3 spacing values consistently throughout.

**Implementation**: Limit unique spacing values per layout (max 5-6 unique values)

---

### 18. **Breathing Room After Headlines**
**Rule**: Spacing after headlines should be 1.5x–2.0x larger than spacing after body text.

**Why**: Headlines need breathing room to stand out. If spacing after headline equals spacing after body, the headline feels cramped. Extra space signals importance and improves readability.

**Implementation**: `spacing_after_headline = spacing_after_body * 1.75` (rounded to grid)

---

### 19. **Content Width Constraints**
**Rule**: Body text width should be 45-75 characters (typically 500-700px max-width) for optimal readability.

**Why**: Lines too wide (>90 chars) are hard to read; eyes lose track when scanning back to next line. Lines too narrow (<40 chars) create excessive line breaks. 45-75 characters is the "sweet spot" for reading comfort.

**Implementation**: `body_text_width = clamp(500px, 65ch, 700px)`

---

### 20. **Title Width Limit (70% Max)**
**Rule**: Headline/title width should never exceed 70% of container width (prefer 50-60%).

**Why**: Full-width headlines feel overwhelming and hard to scan. Constraining width creates visual breathing room and improves readability. Wide headlines also break visual hierarchy.

**Implementation**: `title_width <= container_width * 0.7`

---

## 🌈 CONTRAST RULES

### 21. **WCAG AA Minimum Contrast**
**Rule**: Text contrast must meet WCAG AA minimum (4.5:1 for body, 3:1 for large text).

**Why**: Legal accessibility requirement (ADA compliance). Low contrast excludes users with visual impairments. 4.5:1 ensures readability for 95% of users. This is not optional—it's ethical design.

**Implementation**: `contrast_ratio >= 4.5` (body), `>= 3.0` (large text >24px)

---

### 22. **Contrast Hierarchy Between Elements**
**Rule**: Hierarchy levels must have minimum 1.5x contrast ratio difference (primary vs. secondary).

**Why**: If all text has similar contrast (e.g., 0.9, 0.85, 0.8), hierarchy is unclear. Clear contrast differences (1.0 vs. 0.6) create obvious importance. This complements size/weight hierarchy.

**Implementation**: `contrast_ratio_level1 / contrast_ratio_level2 >= 1.5`

---

### 23. **Avoid Pure Black on White**
**Rule**: Use dark gray (#1a1a1a) instead of pure black (#000) on white backgrounds.

**Why**: Pure black (#000) on white (#fff) creates harsh, eye-straining contrast (21:1). Dark gray (#1a1a1a) maintains readability (16:1) while reducing eye strain. Professional designs (Apple, Google) use off-black/off-white.

**Implementation**: `text_color = "#1a1a1a"` instead of `"#000000"` on white backgrounds

---

### 24. **Background-Text Contrast Range**
**Rule**: Maintain 85-95% contrast between background and text (not 100% or <70%).

**Why**: 100% contrast is harsh; <70% is unreadable. 85-95% provides comfortable reading while maintaining clear separation. This creates professional, comfortable designs.

**Implementation**: `contrast_percentage >= 0.85 && contrast_percentage <= 0.95`

---

## ⚪ WHITE SPACE RULES

### 25. **Minimum 40% White Space**
**Rule**: At least 40% of layout should be white space (negative space), not content.

**Why**: Crowded layouts feel overwhelming and unprofessional. Generous white space (40%+) creates breathing room, improves readability, and signals premium quality. Apple's marketing uses 60%+ white space.

**Implementation**: `white_space_percentage = (empty_area / total_area) >= 0.4`

---

### 26. **White Space Increases with Importance**
**Rule**: More important elements should have more white space around them.

**Why**: White space signals importance. Elements with lots of space around them draw attention. Cramping important elements reduces their impact. Hierarchy_level 1 elements need 2x white space vs. level 3.

**Implementation**: `white_space_around_element = base_spacing * (3 - hierarchy_level)`

---

### 27. **Avoid Orphaned Elements**
**Rule**: Never place single elements isolated with excessive white space (>128px) on all sides.

**Why**: Isolated elements feel disconnected from the layout. They look like mistakes or floating objects. Professional layouts group related elements with appropriate spacing between groups.

**Implementation**: `max(isolated_spacing) <= 128px` OR group with adjacent elements

---

### 28. **Edge Bleed Prevention**
**Rule**: Never place text within 16px of screen edges (mobile), 24px (desktop).

**Why**: Text too close to edges feels cramped and unprofessional. Users expect padding/margins at screen edges. Edge-bleeding text signals amateur design.

**Implementation**: `text_position_x >= 16` (mobile), `>= 24` (desktop)

---

## 🔤 TYPOGRAPHY LIMITS

### 29. **Maximum 2 Font Families**
**Rule**: Never use more than 2 font families per layout (primary + secondary).

**Why**: Multiple font families (>2) create visual chaos and inconsistency. Professional layouts use 1-2 families: one for headlines, one for body (or same family with different weights). More fonts signal amateur design.

**Implementation**: `unique_font_families.length <= 2`

---

### 30. **Font Size Range Constraints**
**Rule**: Title: 32-96px, Subtitle: 20-40px, Body: 16-20px, Caption: 12-16px. Never exceed these ranges.

**Why**: Font sizes outside these ranges are either unreadable (too small) or overwhelming (too large). These ranges match professional design systems (Material Design, Apple HIG). Extreme sizes break hierarchy.

**Implementation**: Validate `font_size` against range per `typography.scale` level

---

### 31. **Line Height Range (1.4-1.8)**
**Rule**: Body text line-height must be 1.4-1.8× font size (never <1.2 or >2.0).

**Why**: Line-height <1.2 feels cramped (hard to read). Line-height >2.0 feels loose (wasteful). 1.4-1.8× provides optimal readability. 1.6× is the "golden ratio" for body text.

**Implementation**: `line_height >= 1.4 && line_height <= 1.8` for body text

---

### 32. **Letter Spacing Limits**
**Rule**: Letter-spacing should be -1px to +2px for body text (never >5px or <-3px).

**Why**: Extreme letter-spacing (>5px) makes text hard to read. Negative spacing (<-3px) makes letters overlap. Professional typography uses subtle adjustments (-1 to +2px) for readability and aesthetics.

**Implementation**: `letter_spacing >= -1 && letter_spacing <= 2` for body text

---

### 33. **No All Caps for Body Text**
**Rule**: Never use all caps (text-transform: uppercase) for body text or paragraphs.

**Why**: ALL CAPS TEXT IS HARD TO READ because letter shapes are less distinct (we read by shape, not individual letters). All caps should be reserved for short labels, buttons, or headlines <10 words.

**Implementation**: If `text.length > 50`, disable `text-transform: uppercase`

---

## ⚖️ BALANCE RULES

### 34. **Visual Weight Distribution**
**Rule**: Balance heavy elements (large, bold, dark) with light elements (small, thin, light) across the layout.

**Why**: If all heavy elements are on one side, the layout feels unbalanced and unstable. Professional layouts distribute visual weight evenly (or intentionally asymmetrically) to create stability.

**Implementation**: Calculate visual weight: `size × weight × color_darkness`; balance left/right sides

---

### 35. **Rule of Thirds (Optional Grid)**
**Rule**: Place primary focus elements at 1/3 or 2/3 positions (not dead center) for more dynamic layouts.

**Why**: Dead center (50/50) feels static and boring. Rule of thirds (33/67) creates more dynamic, interesting compositions. This is a fundamental photography/design principle.

**Implementation**: `primary_element_position_x % container_width ≈ 33% || 67%` (optional, not strict)

---

### 36. **Symmetry Only for Formal Content**
**Rule**: Use perfect symmetry only for formal content (certificates, formal announcements); use asymmetry for modern/creative content.

**Why**: Perfect symmetry signals formality and tradition (like wedding invitations). Asymmetry signals modernity and creativity (like Apple's marketing). Choose based on content tone.

**Implementation**: `symmetry = (content_type === "formal" ? true : false)`

---

### 37. **Avoid Centering Everything**
**Rule**: Don't center-align more than 2-3 elements per layout; mix center/left/right for variety.

**Why**: Over-centering creates boring, static layouts. Mixing alignments creates visual interest and hierarchy. Professional layouts use center for headlines, left for body, creating dynamic flow.

**Implementation**: `count(centered_elements) <= 3` per layout

---

## 🎨 COMPOSITION RULES

### 38. **F-Pattern or Z-Pattern Flow**
**Rule**: Place primary content following F-pattern (left-aligned, top-heavy) or Z-pattern (diagonal flow) for natural eye movement.

**Why**: Eye-tracking studies show users scan in F (left column, horizontal top) or Z (diagonal) patterns. Placing important content along these paths improves comprehension and engagement.

**Implementation**: Calculate element positions relative to F/Z-pattern guides

---

### 39. **Group Related Elements**
**Rule**: Related content should be visually grouped (closer spacing) than unrelated content.

**Why**: Proximity creates relationships. Elements close together are perceived as related (Gestalt principle). Grouping related content (e.g., headline + subtitle) improves information architecture.

**Implementation**: `spacing_within_group < spacing_between_groups * 0.5`

---

### 40. **Avoid Equal Sizing**
**Rule**: Don't make multiple sections/elements the same size; vary sizes to create hierarchy and interest.

**Why**: Equal-sized elements compete for attention and lack hierarchy. Varying sizes (60/40 split, 70/30 split) creates visual interest and guides the eye. This is the "variety within unity" principle.

**Implementation**: `unique_section_sizes.length >= 2` (avoid all same size)

---

## 🔍 ADDITIONAL PROFESSIONAL RULES

### 41. **Border Radius Consistency**
**Rule**: Use consistent border-radius values (0, 4, 8, 16, 24px) and match across related elements.

**Why**: Inconsistent border radius (some 6px, some 11px, some 15px) feels chaotic. Professional designs use a consistent radius scale. Match radius to create visual grouping (e.g., all cards use 16px).

**Implementation**: Border radius must be in predefined scale: `[0, 4, 8, 16, 24, 32]`

---

### 42. **Shadow Subtlety**
**Rule**: Use subtle shadows (low opacity, small blur) for depth; avoid heavy, dramatic shadows.

**Why**: Heavy shadows feel dated (early 2000s web design). Subtle shadows (2-4px blur, 0.1-0.2 opacity) add depth without distraction. Professional designs (Apple, Google) use minimal shadows.

**Implementation**: `shadow_blur <= 8px`, `shadow_opacity <= 0.2`

---

### 43. **No Pure Grays for Text**
**Rule**: Use warm or cool grays (#4a4a4a warm, #6b6b6b cool) instead of neutral gray (#808080) for text.

**Why**: Neutral gray (#808080) feels flat and lifeless. Warm grays feel friendly; cool grays feel professional. Professional designs choose gray tone based on brand personality.

**Implementation**: Map neutral gray to warm/cool based on `colors.palette` intent

---

### 44. **Responsive Scaling Proportionality**
**Rule**: Scale typography and spacing proportionally on mobile (typically 0.75-0.875× desktop values).

**Why**: Simply cramming desktop sizes into mobile screens creates cramped, unreadable layouts. Proportional scaling (e.g., 87.5% of desktop) maintains hierarchy while fitting smaller screens.

**Implementation**: `mobile_font_size = desktop_font_size * 0.875`, `mobile_spacing = desktop_spacing * 0.75`

---

### 45. **Maximum Content Density**
**Rule**: Don't exceed 60% content density (content area / total area) on any section.

**Why**: High density (>60%) feels overwhelming and cluttered. Professional layouts maintain 40-60% content density, leaving 40-60% white space for breathing room and hierarchy.

**Implementation**: `content_density <= 0.6` per section

---

## 📋 IMPLEMENTATION CHECKLIST

These heuristics should be **hard-coded validation rules** in the layout engine:

- [ ] Spacing validation (8pt grid, progressive scale)
- [ ] Alignment validation (optical centering, baseline grid)
- [ ] Hierarchy validation (size ratios, level limits)
- [ ] Rhythm validation (vertical consistency, repetition)
- [ ] Contrast validation (WCAG compliance, hierarchy)
- [ ] White space validation (minimum 40%, distribution)
- [ ] Typography validation (2 families max, size ranges)
- [ ] Balance validation (visual weight, symmetry rules)

---

## 🎯 PRIORITY RANKING

**Critical (Must Enforce)**:
1. WCAG contrast compliance (#21)
2. 8pt spacing grid (#1)
3. Maximum 2 font families (#29)
4. Title width limit 70% (#20)
5. Minimum content padding (#3)

**High Priority (Strongly Recommended)**:
6. Size ratio between levels (#11)
7. Optical centering (#6)
8. Baseline grid (#8)
9. Minimum 40% white space (#25)
10. One primary focus (#14)

**Medium Priority (Professional Polish)**:
11. Progressive spacing scale (#2)
12. Vertical rhythm (#16)
13. Content width constraints (#19)
14. F/Z-pattern flow (#38)
15. Visual weight distribution (#34)

---

**Status**: 45+ Design Heuristics Defined ✅ | Explanations Provided ✅ | Ready for Implementation ✅

**Next**: LLM System Prompt Engineering (incorporating these heuristics)
