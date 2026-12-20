import type { IconName } from './icons';

export interface PlayerApp {
  name: string;
  note: string;
  recommended?: boolean;
}

export interface SetupStep {
  title: string;
  body: string;
}

export interface DeviceGuide {
  id: string;
  label: string;
  shortLabel: string;
  icon: IconName;
  intro: string;
  setupTime: string;
  apps: PlayerApp[];
  steps: [SetupStep, SetupStep, SetupStep, SetupStep];
  tip: string;
}

export const deviceGuides: DeviceGuide[] = [
  {
    id: 'smart-tv',
    label: 'Smart TV (Samsung / LG)',
    shortLabel: 'Smart TV',
    icon: 'tv',
    intro:
      'Samsung (Tizen) and LG (webOS) TVs run IPTV natively through their app stores — no extra hardware required.',
    setupTime: '5 minutes',
    apps: [
      { name: 'IBO Player', note: 'Best overall on Samsung & LG, clean EPG view', recommended: true },
      { name: 'IPTV Smarters', note: 'Familiar interface, supports Xtream Codes' },
      { name: 'Smart IPTV', note: 'Lightweight option for older models' },
    ],
    steps: [
      { title: 'Install the app', body: 'Open the Samsung Apps / LG Content Store, search for "IBO Player" and install it.' },
      { title: 'Note your device ID', body: 'Launch the app and write down the MAC address and device key shown on screen.' },
      { title: 'Send it to us', body: 'Share the MAC address and key with support on WhatsApp — we upload your playlist remotely.' },
      { title: 'Restart & stream', body: 'Close and reopen the app. Your channels, movies and EPG load automatically.' },
    ],
    tip: 'Connect your TV with an Ethernet cable for the most stable 4K playback.',
  },
  {
    id: 'fire-stick',
    label: 'Amazon Fire Stick',
    shortLabel: 'Fire Stick',
    icon: 'stick',
    intro:
      'Fire TV Stick 4K and Fire TV Cube are among the best-value IPTV devices — fast, affordable and fully supported.',
    setupTime: '6 minutes',
    apps: [
      { name: 'TiviMate', note: 'Premium TV-guide experience, our top pick', recommended: true },
      { name: 'IPTV Smarters', note: 'Easy login with Xtream Codes' },
      { name: 'VLC', note: 'Free fallback player for M3U links' },
    ],
    steps: [
      { title: 'Allow app installs', body: 'Go to Settings → My Fire TV → Developer Options and enable "Apps from Unknown Sources" for Downloader.' },
      { title: 'Install Downloader', body: 'Search the Amazon App Store for "Downloader" and install it.' },
      { title: 'Get your player', body: 'Use Downloader to install TiviMate or IPTV Smarters using the link we send you.' },
      { title: 'Log in', body: 'Open the player, choose "Xtream Codes", and enter the username, password and server URL we sent you.' },
    ],
    tip: 'Clear the app cache every few weeks (Settings → Applications) to keep zapping instant.',
  },
  {
    id: 'mobile',
    label: 'Android & iOS',
    shortLabel: 'Android & iOS',
    icon: 'smartphone',
    intro:
      'Watch on the go on any iPhone, iPad, Android phone or tablet — at home on Wi-Fi or on mobile data.',
    setupTime: '3 minutes',
    apps: [
      { name: 'IPTV Smarters', note: 'Available on both App Store and Google Play', recommended: true },
      { name: 'IBO Player', note: 'Great for tablets with large-screen EPG' },
      { name: 'VLC', note: 'Plays M3U playlists on any phone' },
    ],
    steps: [
      { title: 'Download the app', body: 'Install IPTV Smarters from the App Store or Google Play.' },
      { title: 'Add a user', body: 'Open the app, tap "Add User" and select "Login with Xtream Codes API".' },
      { title: 'Enter credentials', body: 'Type in the name, username, password and server URL we sent you.' },
      { title: 'Start watching', body: 'Tap "Add User". Live TV, movies and series appear within seconds.' },
    ],
    tip: 'Use AirPlay or Chromecast from your phone to send any stream to the big screen.',
  },
  {
    id: 'computer',
    label: 'Windows & macOS',
    shortLabel: 'Windows & Mac',
    icon: 'laptop',
    intro:
      'Stream on your laptop or desktop with a native player — perfect for multi-view sports on a large monitor.',
    setupTime: '4 minutes',
    apps: [
      { name: 'IPTV Smarters Pro', note: 'Native desktop app for Windows & macOS', recommended: true },
      { name: 'VLC Media Player', note: 'Free, open source, plays M3U links' },
      { name: 'MyIPTV Player', note: 'Windows Store app with EPG support' },
    ],
    steps: [
      { title: 'Install a player', body: 'Download IPTV Smarters Pro or VLC from the official website.' },
      { title: 'Open your playlist', body: 'In VLC, go to Media → Open Network Stream. In Smarters, choose "Login with Xtream Codes".' },
      { title: 'Paste your link', body: 'Paste the M3U URL or enter your Xtream login details.' },
      { title: 'Browse & play', body: 'Open the playlist view, pick a category and double-click any channel to start.' },
    ],
    tip: 'Use a wired connection and close heavy background downloads for smooth 4K.',
  },
  {
    id: 'mag-apple-tv',
    label: 'MAG / Apple TV',
    shortLabel: 'MAG / Apple TV',
    icon: 'box',
    intro:
      'Dedicated set-top boxes deliver a traditional cable-box feel, with a remote-first interface the whole family can use.',
    setupTime: '5 minutes',
    apps: [
      { name: 'Built-in MAG portal', note: 'No app needed — we activate your MAC address', recommended: true },
      { name: 'IPTVX (Apple TV)', note: 'Beautiful native tvOS interface' },
      { name: 'iPlayTV (Apple TV)', note: 'Fast zapping with full EPG' },
    ],
    steps: [
      { title: 'Find your MAC / install app', body: 'MAG: the MAC address is on the sticker under the box. Apple TV: install IPTVX from the App Store.' },
      { title: 'Send us your details', body: 'Message support with your MAG MAC address, or note the Apple TV app ID if requested.' },
      { title: 'Add the portal', body: 'MAG: go to Settings → Servers → Portals and enter the portal URL we send. Apple TV: add your M3U/Xtream login.' },
      { title: 'Reboot & enjoy', body: 'Restart the box or relaunch the app — your full lineup loads with the TV guide.' },
    ],
    tip: 'MAG 524/544 and Apple TV 4K (2nd gen or newer) are recommended for HEVC 4K content.',
  },
];
