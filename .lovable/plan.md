
# 💝 Happy Valentine's Day — Interactive Storytelling App

A premium, Awwwards-quality Valentine's Day web experience with 10 cinematic sections, buttery-smooth GSAP animations, and full mobile responsiveness.

---

## Design System
- **Colors**: Crisp whites, soft blush/pastel pinks, vibrant red accents
- **Typography**: Serif font (Playfair Display) for headings, clean sans-serif (Inter) for body
- **Aesthetic**: Frosted glassmorphism, pink glows, organic shapes, generous whitespace
- **Fully responsive** across all device sizes

---

## The 10 Sections (in narrative order)

### 1. 🫧 The Floating Hero
Full-screen intro with a romantic serif greeting that fades in elegantly. Floating hearts and petals in the background subtly repel away from the cursor/touch point, creating a magical magnetic effect.

### 2. 💌 The Open Letter
A clean white section with a heartfelt letter. Each line reveals itself with a graceful fade-and-slide-up animation as the user scrolls into view, using GSAP ScrollTrigger with custom text splitting (no paid plugin needed).

### 3. 🧵 The Red Thread of Fate
A vertical timeline with a continuous red SVG line that draws itself down the page as the user scrolls. Glowing pink milestone dots appear at key relationship firsts (first date, first trip, etc.) with descriptions.

### 4. 🖼️ The Horizontal Journey
A pinned horizontal scroll gallery. As the user scrolls down, the page locks in place and content slides horizontally — showcasing placeholder "date" cards with captions and images.

### 5. 📸 The Draggable Memory Canvas
A messy white desk with 5 stacked polaroid photos. Users can click/tap and toss photos around with physics-based dragging, uncovering memories underneath.

### 6. ✨ The "Words I Love" Gallery
Large bold typography listing words that describe her ("Beautiful", "Brave", "Funny"…). On hover/tap, a corresponding image appears near the cursor/finger with a smooth GSAP fade transition.

### 7. 💌 Secret Envelopes
A responsive grid of digital envelopes. They shake on hover. On click, the flap folds open and a mini letter slides out revealing a "reason I love you."

### 8. 🎵 Our Soundtrack
A minimalist audio player with a vinyl record graphic that spins via GSAP while music is playing. Placeholder UI — audio can be added later.

### 9. 🌅 The Future Awaits
A parallax masking section where a beautiful gradient/image is progressively revealed through a clip-path animation as the user scrolls, symbolizing a bright future together.

### 10. 💍 The Grand Finale
Clean screen asking "Will you be my Valentine?" with a glowing "Yes" button. On click, hundreds of red and pink confetti hearts explode across the screen with GSAP physics.

---

## Technical Approach
- **GSAP** (core + ScrollTrigger + Draggable) for all animations with proper cleanup
- **Tailwind CSS** for all styling and responsiveness
- **Google Fonts** (Playfair Display + Inter)
- All placeholder images via styled gradients/SVGs
- No backend needed — purely frontend
