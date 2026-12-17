# Build Travelu Mobile App

## Prerequisites
1. Install Node.js 18+
2. Install Expo CLI: `npm install -g expo-cli`
3. For iOS: Install Xcode and CocoaPods
4. For Android: Install Android Studio

## Development

### Start development server
```bash
cd apps/mobile
npx expo start
```

### Run on iOS simulator
```bash
npx expo start --ios
```

### Run on Android emulator
```bash
npx expo start --android
```

### Run on physical device
1. Install Expo Go app on your phone
2. Scan QR code from development server

## Production Build

### iOS (requires Apple Developer account)
```bash
eas build --platform ios --profile production
```

### Android
```bash
eas build --platform android --profile production
```

### EAS Setup
```bash
npm install -g eas-cli
eas login
eas build:configure
```

## App Store Submission

### iOS App Store
1. Build with `eas build --platform ios --profile production`
2. Submit with `eas submit --platform ios`

### Google Play Store
1. Build with `eas build --platform android --profile production`
2. Submit with `eas submit --platform android`

## Environment Variables

Create `.env` file in apps/mobile:
```
EXPO_PUBLIC_API_URL=https://your-api-url.com
EXPO_PUBLIC_MAPBOX_TOKEN=your_mapbox_token
```
