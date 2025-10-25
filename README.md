# Modeler3D Lite — Offline 3D Modeling & Sculpt

> Production-ready iOS-first app built with **React Native**, **Reanimated**, and **React Native Skia**

A fully offline 3D modeling and sculpting application designed for iOS, emphasizing gesture-first navigation, rich animated micro-interactions, local-only data storage, and IAP monetization.

## Features

### Core Functionality
- **Fully Offline**: Works entirely without internet connectivity
- **3D Viewport**: Orbit, pan, and zoom controls with gesture support
- **Modeling Tools**: Primitives, sculpting brushes, and transformation tools
- **Materials & Assets**: Local asset library with materials and textures
- **Export**: OBJ and GLTF export capabilities
- **Privacy-First**: All data stored locally on device

### UI/UX
- **Gesture-Oriented**: Pinch, pan, rotate, and multi-touch gestures
- **Physics-Based Animations**: Smooth spring animations with Reanimated 3
- **Dark/Light Mode**: Adaptive theme system
- **Accessibility**: Full VoiceOver support and Dynamic Type
- **8pt Grid System**: Consistent spacing and layout

### Premium Features (IAP)
- Advanced sculpting brushes
- Boolean operations
- Premium materials
- Unlimited exports

## Tech Stack

- **React Native** 0.75+ with New Architecture (Fabric/TurboModules)
- **TypeScript** for type safety
- **React Navigation** for native navigation
- **Reanimated 3** for 60fps animations
- **React Native Gesture Handler** for advanced gestures
- **React Native Skia** for custom 2D/3D rendering
- **Zustand** for state management
- **WatermelonDB** for local SQLite storage
- **React Native FS** for file system access
- **React Native IAP** for in-app purchases

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ProjectCard.tsx
│   └── ToolButton.tsx
├── screens/           # Main app screens
│   ├── SplashScreen.tsx
│   ├── ProjectsListScreen.tsx
│   ├── ViewportScreen.tsx
│   └── SettingsScreen.tsx
├── navigation/        # Navigation configuration
│   └── RootNavigator.tsx
├── stores/           # Zustand state stores
│   ├── projectStore.ts
│   ├── viewportStore.ts
│   ├── toolStore.ts
│   ├── assetStore.ts
│   └── iapStore.ts
├── theme/            # Design system
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   └── index.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── hooks/            # Custom React hooks
│   ├── useTheme.ts
│   └── useAnimatedPress.ts
├── utils/            # Utility functions
│   ├── math.ts
│   └── storage.ts
└── services/         # Service layer (3D engine, etc.)
```

## Installation

### Prerequisites
- Node.js >= 18
- npm >= 9
- Xcode (for iOS development)
- CocoaPods

### Setup

```bash
# Install dependencies
npm install

# iOS setup
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android (optional)
npm run android
```

## Development

```bash
# Start Metro bundler
npm start

# Run type checking
npm run type-check

# Lint code
npm run lint

# Run tests
npm test
```

## Architecture

### State Management
The app uses Zustand for lightweight, scalable state management with the following stores:

- **projectStore**: Manages projects and scenes
- **viewportStore**: Handles 3D viewport state (camera, grid, wireframe)
- **toolStore**: Current tool selection and brush settings
- **assetStore**: Materials, textures, and model assets
- **iapStore**: In-app purchase state and pro features

### Data Model

#### Scene Hierarchy
```
Scene
└── Node[]
    ├── Transform (position, rotation, scale)
    ├── Mesh (vertices, normals, UVs, indices)
    ├── Material (albedo, metallic, roughness)
    └── Children (Node[])
```

#### Local Storage
- **SQLite** via WatermelonDB for structured data (projects, metadata)
- **File System** via RNFS for binary assets (meshes, textures, exports)

### 3D Rendering
The viewport uses a custom Metal renderer for iOS with:
- Orbit camera controls (pan, zoom, rotate gestures)
- Grid and axis visualization
- Wireframe mode toggle
- Real-time mesh manipulation

### Animation System
All animations use Reanimated 3 worklets for 60fps performance:

```typescript
// Example: Press animation
const pressed = useSharedValue(0);

const animatedStyle = useAnimatedStyle(() => ({
  transform: [
    { scale: 1 - 0.04 * pressed.value },
    { translateY: -8 * pressed.value }
  ],
  opacity: 0.75 + 0.25 * (1 - pressed.value),
}));
```

## Design System

### Colors
Semantic color tokens with light/dark variants:
- Primary: iOS blue (#007AFF / #0A84FF)
- Success, Warning, Error, Info
- Viewport: Dark background with colored axes (X: red, Y: green, Z: blue)

### Typography
SF Pro Text/Display with dynamic type scaling:
- Large Title (34pt)
- Title 1-3 (28pt, 22pt, 20pt)
- Headline, Body, Callout (17pt, 17pt, 16pt)
- Subheadline, Footnote, Captions (15pt, 13pt, 12pt/11pt)

### Spacing
8pt grid system:
- xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64

## Offline-First Guarantees

- **No network required**: All features work without connectivity
- **Deterministic behavior**: Same results regardless of network state
- **Local data persistence**: Projects saved to device storage
- **Manual export only**: User controls all data egress

## Performance Budgets

- **60fps animations**: Reanimated worklets on UI thread
- **Mesh LOD**: Level-of-detail for complex models
- **Instancing**: Efficient rendering of repeated geometry
- **Texture compression**: Optimized asset sizes

## In-App Purchases

### Products
- **Modeler3D Pro** ($9.99): One-time purchase unlocking all pro features

### Pro Features
- Advanced sculpting brushes (Flatten, Inflate, Grab)
- Boolean operations (Union, Subtract, Intersect)
- Premium materials (Metal, Glass, etc.)
- Unlimited exports

## Building for Production

### iOS

```bash
# 1. Update version in package.json and app.json

# 2. Build release
cd ios
xcodebuild -workspace Modeler3DLite.xcworkspace \
  -scheme Modeler3DLite \
  -configuration Release \
  -archivePath build/Modeler3DLite.xcarchive \
  archive

# 3. Export IPA
xcodebuild -exportArchive \
  -archivePath build/Modeler3DLite.xcarchive \
  -exportPath build \
  -exportOptionsPlist ExportOptions.plist
```

## License

MIT License - see LICENSE file for details

## Contributing

This is a production-ready implementation. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## Support

For issues or questions, please file an issue on GitHub.

---

**Built with React Native** | **Designed for iOS** | **Privacy-First** | **Fully Offline**
