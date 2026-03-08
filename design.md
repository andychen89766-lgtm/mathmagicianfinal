# Math Magician - Design Style Guide

## Design Philosophy

### Visual Language
**Educational Elegance**: Clean, modern interface that makes mathematics feel approachable and inspiring. The design balances professional academic standards with engaging visual elements that help demystify complex concepts.

### Color Palette
**Primary Colors**:
- Deep Navy (#1a237e) - Primary brand color, represents depth of knowledge
- Bright Teal (#00bcd4) - Accent color for interactive elements and highlights
- Clean White (#ffffff) - Background and content areas

**Secondary Colors**:
- Soft Gray (#f5f5f5) - Section backgrounds and subtle divisions
- Medium Gray (#757575) - Secondary text and borders
- Success Green (#4caf50) - Correct answers and positive feedback
- Warning Amber (#ff9800) - Hints and important notes

### Typography
**Display Font**: "Playfair Display" - Elegant serif for headings that conveys academic authority
**Body Font**: "Inter" - Clean, highly readable sans-serif for all content and interface elements
**Math Font**: "Computer Modern" - Traditional mathematical typography for equations and formulas

### Layout Principles
- **Grid-based structure** with consistent 24px spacing units
- **Generous white space** to reduce cognitive load and improve focus
- **Card-based components** for mathematical tools and content sections
- **Responsive breakpoints** optimized for both desktop and tablet use

## Visual Effects and Styling

### Background Effects
**Subtle Geometric Pattern**: Animated SVG background featuring mathematical symbols and geometric shapes that slowly float and rotate, creating depth without distraction.

### Interactive Elements
**Hover Effects**:
- Buttons: 3D lift with subtle shadow expansion and color shift
- Cards: Gentle scale transform (1.02x) with enhanced shadow
- Input fields: Soft glow effect in teal color
- Graph elements: Highlight with connecting lines and coordinate display

### Animation Library Usage
**Anime.js**: 
- Smooth transitions between solution steps
- Number counting animations for results
- Card entrance effects with staggered timing

**ECharts.js**:
- Interactive mathematical visualizations
- Real-time graph updates with smooth transitions
- Dynamic parameter manipulation with visual feedback

**p5.js**:
- Mathematical concept visualizations (fractals, function transformations)
- Interactive geometry demonstrations
- Particle systems for background effects

### Header Effects
**Gradient Text Animation**: Main heading features a subtle color cycling effect between navy and teal, creating visual interest while maintaining readability.

### Mathematical Visualization Style
- **Clean line art** with consistent 2px stroke width
- **Harmonious color coding** for different mathematical elements
- **Progressive disclosure** of complex concepts through animation
- **Interactive exploration** with hover states and click behaviors

### Card Design
**Mathematical Tool Cards**:
- Subtle border radius (8px) for modern feel
- Elevated shadow (0 4px 12px rgba(0,0,0,0.1))
- Icon-based navigation with descriptive labels
- Consistent padding and typography hierarchy

### Data Visualization Principles
- **Monochromatic color schemes** within each visualization
- **Clear axis labeling** with readable font sizes
- **Interactive legends** that highlight corresponding data
- **Responsive scaling** for different screen sizes

### Mobile Considerations
- **Touch-friendly interface** with minimum 44px touch targets
- **Simplified navigation** with collapsible menu
- **Optimized equation display** with horizontal scrolling when needed
- **Gesture support** for graph interactions (pinch to zoom, pan)

## Accessibility Features
- **High contrast ratios** (minimum 4.5:1) for all text
- **Keyboard navigation** support for all interactive elements
- **Screen reader compatibility** with proper ARIA labels
- **Alternative text** for all mathematical visualizations