# arkaone-audioOS — Complete User Manual

**Product:** arkaone-audioOS (Version 2.0 — Kernel 6.18 PREEMPT_RT Appliance Build)  
**Supported Devices:** Raspberry Pi (Zero 2 W, 3B+, CM3+, 4B, CM4, 5, CM5), Radxa Cubie A5E, FriendlyElec NanoPi NEO3, Cubietruck, and Compatible ARM64 / x86_64 Media Streamers  
**Website & Support:** `https://www.arkaone.net` • `contact@arkaone.net`  

---

## Table of Contents

1. [Welcome to arkaone-audioOS](#1-welcome-to-arkaone-audioos)
2. [Supported Devices & Feature Availability](#2-supported-devices--feature-availability)
3. [Flashing arkaone-audioOS to an SD Card or USB Drive](#3-flashing-arkaone-audioos-to-an-sd-card-or-usb-drive)
4. [Quick Start & First-Boot Setup](#4-quick-start--first-boot-setup)
5. [Playback Controls & the arkaone-audioOS Player](#5-playback-controls--the-arkaone-audioos-player)
6. [Music Library, Network Storage & Discovery](#6-music-library-network-storage--discovery)
7. [Bit-Perfect Output, Sound Voicing & Room Correction](#7-bit-perfect-output-sound-voicing--room-correction)
8. [Audio Quality Guard & Analog Vinyl Restorer](#8-audio-quality-guard--analog-vinyl-restorer)
9. [Display Studio & Calibrated Analog VU Meter](#9-display-studio--calibrated-analog-vu-meter)
10. [Voice Command Assistant ("Arka")](#10-voice-command-assistant-arka)
11. [Plugins & AI Assistant Integration (MCP)](#11-plugins--ai-assistant-integration-mcp)
12. [System Settings, Kernel 6.18 Stabilization, Backups & Power](#12-system-settings-kernel-618-stabilization-backups--power)
13. [Licensing Model: Free Core vs. Audiophile Pro](#13-licensing-model-free-core-vs-audiophile-pro)
14. [Quick Verification Checklist](#14-quick-verification-checklist)
15. [Troubleshooting & Quick Help](#15-troubleshooting--quick-help)

---

## 1. Welcome to arkaone-audioOS

**arkaone-audioOS v2** is a dedicated, headless audiophile music streamer and digital signal processing (DSP) operating system built on **Linux Kernel 6.18 PREEMPT_RT**, designed for 24/7 appliance reliability and pure, uninterrupted sound reproduction.

* **Bit-Perfect Direct DAC Output:** Delivers uncolored, bit-exact PCM (up to 768 kHz / 32-bit) and native DSD (up to DSD512) directly to your USB or I2S DAC without software mixers or unwanted resampling.
* **Memory-First Quiet Playback:** The operating system runs cleanly in memory and preloads upcoming tracks into a smart RAM buffer so USB drives, SD cards, and network shares remain completely quiet during playback.
* **Universal Auto-Adaptive UI:** Automatically detects 7"/10" touchscreens (`?kiosk=1`), phones (portrait/landscape), tablets/iPads, desktops, and 10-foot TVs (`useAdaptiveLayout`) without manual configuration.
* **100% Offline AI Smart DJ & Voice Control:** Custom local NLU engine compiles natural-language prompts and voice commands in `< 5 ms` using `< 5 MB` RAM with zero cloud dependencies.
* **Transparent Licensing:** Essential playback, streaming receivers, library indexing, and touch controls are **Forever Free**, while studio-grade DSP, forensic restoration, room correction, and cloud drives are unlocked via **Audiophile Pro**.

---

## 2. Supported Devices & Feature Availability

arkaone-audioOS automatically adapts to your hardware's memory and processing capacity upon startup:

| Device | Memory | Supported Features |
| :--- | :--- | :--- |
| **Raspberry Pi Zero 2 W** | 512 MB | Bit-perfect PCM & DSD playback, Parametric EQ, Audio Quality Guard DSP, AirPlay, UPnP/DLNA, Voice Assistant ("Arka"), and Web UI control *(Personalized Recommendations disabled below 900 MB RAM)* |
| **Raspberry Pi 3B+ / CM3+** | 1 GB | Full bit-perfect & DSP playback, Room Correction FIR filters, Analog Vinyl Restorer, Smart Mixes & Recommendations, Voice Assistant ("Arka"), and AI Assistant (MCP) |
| **Raspberry Pi 4B / CM4** | 2 - 8 GB | Full DSP suite, high-tap Room Correction, expanded RAM Track Preload, Voice Assistant ("Arka"), and Forensic Audio Explainer *(available on 4 GB+ models)* |
| **Raspberry Pi 5 / CM5** | 4 - 8 GB | Full DSP suite, high-rate upsampling, Forensic Audio Explainer, Voice Assistant ("Arka"), and ultra-fast library indexing |
| **Radxa Cubie A5E** | 2 - 4 GB | Octa-core ARM64 (`sun55i-a527`), bit-perfect PCM & DSD playback, Parametric EQ, Phone-Mic & REW Room Correction, Quality Guard, AirPlay, Voice Assistant ("Arka"), and AI Assistant (MCP) |
| **FriendlyElec NanoPi NEO3** | 1 - 2 GB | Quad-core ARM64 (`rk3328`), compact headless bit-perfect PCM & DSD streamer, Parametric EQ, Room Correction, Quality Guard, AirPlay, Voice Assistant ("Arka"), and Smart Mixes |
| **Cubietruck** | 2 GB | Bit-perfect PCM & DSD playback, Parametric EQ, Room Correction, Quality Guard, AirPlay, Voice Assistant ("Arka"), and AI Assistant (MCP) |
| **x86_64 Mini PC / NUC** | 4 - 32 GB | Full studio headroom for DSD512, 768 kHz PCM, multi-band EQ, Room Correction, Voice Assistant ("Arka"), and Forensic Audio Explainer |

---

## 3. Flashing arkaone-audioOS to an SD Card or USB Drive

Before powering on your streamer for the first time, write the **arkaone-audioOS** image file (`.img.xz` or `.img`) for your specific board onto a microSD card or bootable USB drive.

### What You Need
* **Storage Media:** An **8 GB or larger** microSD card (Class 10 / A1 / U1 or faster recommended) or a bootable USB drive / NVMe SSD (for x86_64 Mini PCs or USB-bootable Raspberry Pi 4/5 models). *(All existing data on the card or drive will be erased.)*
* **Card Reader:** A built-in or USB SD card reader connected to your Windows, macOS, or Linux computer.
* **Image File:** The downloaded `arkaone-audioos-<board>.img.xz` file matching your device. You do **not** need to extract `.img.xz` manually—all recommended flashing tools decompress it automatically.

---

### Option A: balenaEtcher (Windows, macOS & Linux — Recommended)
balenaEtcher provides a simple three-step workflow and automatically verifies the written image:

1. **Install & Open balenaEtcher:** Download balenaEtcher from `https://etcher.balena.io`, install it, and launch the application.
2. **Select Image:** Click **Flash from file** and choose your downloaded `arkaone-audioos-<board>.img.xz` file.
3. **Select Target:** Insert your microSD card or USB drive, click **Select target**, and check the box next to your removable drive *(double-check the drive name and capacity so you do not select an external backup disk)*.
4. **Flash & Verify:** Click **Flash!** and enter your computer's administrator password if prompted. Wait for both the **Flashing** and **Validating** stages to complete (`Flash Complete!`).

---

### Option B: Raspberry Pi Imager (Windows, macOS & Linux)
If you already use Raspberry Pi Imager for Raspberry Pi boards:

1. **Open Raspberry Pi Imager:** Download it from `https://www.raspberrypi.com/software/` and launch it.
2. **Choose Device (Optional):** Select your Raspberry Pi model (or choose **No filtering**).
3. **Choose Custom Image:** Click **Choose OS**, scroll to the very bottom of the list, select **Use custom**, and pick your `arkaone-audioos-<board>.img.xz` file.
4. **Choose Storage:** Click **Choose Storage** and select your microSD card or USB drive.
5. **Write Without OS Customisation:** Click **Next** / **Write**. If prompted to apply Raspberry Pi OS Customisation settings, select **No** *(arkaone-audioOS configures network, hostname, and audio settings through its own Setup Wizard on first boot)*. Confirm the erase prompt and wait for writing and verification to finish.

---

### Option C: Rufus (Windows)
Rufus is a fast, lightweight Windows utility for writing `.img.xz` and `.img` images:

1. **Launch Rufus:** Download Rufus from `https://rufus.ie` and run it (no installation required).
2. **Select Target Drive:** Under **Device**, choose your microSD card or USB drive from the dropdown menu.
3. **Select Image File:** Under **Boot selection**, click **SELECT** and open your `arkaone-audioos-<board>.img.xz` file. Rufus automatically sets the partition scheme and target system from the image.
4. **Start Writing:** Click **START**, confirm the warning that all data on the target device will be destroyed, and wait until the status bar turns green and displays **READY**.

---

### Option D: Command Line (`dd` on macOS & Linux)
For advanced users who prefer terminal flashing:

1. **Identify the Target Disk (Do Not Pick Your System Drive):**
   * **macOS:** Run `diskutil list` to find your SD card identifier (e.g., `/dev/disk4`), then unmount it with `diskutil unmountDisk /dev/disk4`.
   * **Linux:** Run `lsblk` to identify your SD card device (e.g., `/dev/sdb` or `/dev/mmcblk0`) and unmount any auto-mounted partitions (`sudo umount /dev/sdb*`).
2. **Write the Compressed Image:**
   * **macOS:**
     ```bash
     xzcat arkaone-audioos-<board>.img.xz | sudo dd of=/dev/rdisk4 bs=4m status=progress
     diskutil eject /dev/disk4
     ```
   * **Linux:**
     ```bash
     xzcat arkaone-audioos-<board>.img.xz | sudo dd of=/dev/sdb bs=4M conv=fsync status=progress
     sudo sync && sudo eject /dev/sdb
     ```

> **Important Post-Flash Note (Windows Users):** As soon as flashing finishes, Windows may pop up a message saying *"You need to format the disk in drive X: before you can use it."* Always click **Cancel**—Windows cannot read Linux partitions, and formatting the card would erase **arkaone-audioOS**. Safely eject the card and insert it into your streamer.

---

## 4. Quick Start & First-Boot Setup

1. **Connect Your Hardware:** Insert the flashed microSD card (or bootable USB drive) into your streamer, plug in your USB Audio Class 2.0 DAC (or attach your I2S DAC HAT), and optionally connect an Ethernet cable before powering on.
2. **Connect to the Setup Hotspot (if no Ethernet is connected):**
   * On first boot without a wired LAN connection, the streamer automatically starts a Wi-Fi setup hotspot:
     * **Wi-Fi SSID:** `arkaone`
     * **Wi-Fi Password:** `arkaoneaudio`
     * **Setup URL:** `http://10.42.0.1` or `http://arkaone.local`
   * *(If `arkaone` cannot start on a given adapter, it falls back to an open `ArkaOne-Setup` SSID at `http://10.42.0.1`.)*
3. **Open the Control Interface:** On any phone, tablet, or computer connected to the same network (or to the `arkaone` hotspot), open a web browser and go to:
   * `http://arkaone-audioos.local` *(over LAN)*, or `http://10.42.0.1` / `http://arkaone.local` *(over the setup hotspot)*, or enter the IP address shown on an attached HDMI screen.
4. **Complete the Setup Wizard:**
   * **Step 1 — Terms & Hardware Disclaimer:** Scroll through and accept the bit-perfect 0 dBFS safety notice.
   * **Step 2 — Welcome / Display Name:** Enter your name or call sign for dashboard greetings and voice interactions.
   * **Step 3 — Network & Device Hostname:** Choose `LAN Only`, `Wi-Fi Only`, or `LAN + Wi-Fi`, select your local Wi-Fi network and password, and set your device hostname (e.g., `http://<hostname>.local`).
   * **Step 4 — Music Storage Path:** Enable local/USB drives or connect SMB/CIFS, NFS, or Cloud (Rclone) music shares.
   * **Step 5 — DAC / I2S HAT & Voicing:** Select your USB DAC or I2S HAT overlay and preferred sound voicing (`Bit-Perfect Pure`, `NOS / Min-Phase`, `Analog Triode Warmth`, or `DSD Analog Tape`).
   * **Step 6 — Timezone & License:** Choose your local timezone and click **Save & Launch Player**.
   * *Note:* If you configured Wi-Fi over the `arkaone` hotspot, the hotspot turns off after saving and the streamer joins your home Wi-Fi automatically (no reboot required unless an I2S HAT overlay was added). Reconnect your phone/computer to your home Wi-Fi and open `http://<hostname>.local`.

---

## 5. Playback Controls & the arkaone-audioOS Player

### Top Player Bar & Auto-Adaptive Layouts
The compact player bar stays accessible at the top of every screen, displaying album cover art, track title, artist, album, live audio resolution & bitrate badge (`Format`, `kbps`, `Sample Rate`, `Bit Depth`, and `Bit-Perfect` or `DSP` indicator), track progress, Microphone voice button, and Play/Pause. Click anywhere on the track info strip to open the full **arkaone-audioOS** player.

**Automatic Device Detection (`useAdaptiveLayout`):**
* **7"/10" Touchscreen Kiosk (`?kiosk=1`):** Compact `48 px` header, side-by-side Now Playing stage, `>= 48×48 px` touch targets, Wayland `cage` + RAM-adaptive browser (`cog` on 1 GB boards, `chromium` on 2 GB+ boards) pinned to system cores (`0–1`), and built-in `TouchKeyboard`.
* **Phone Portrait & Landscape:** Dynamic `100dvh` viewport with safe-area support, 5-tab bottom navigation bar, and swipeable bottom sheets for Queue, EQ, and Lyrics.
* **Tablet / iPad:** Collision-free 3-column CSS Grid header, split-stage Now Playing view, touch-visible action controls, and pointer-driven `VerticalEqSlider` faders.
* **Desktop & 10-Foot TV:** Full macOS glass dock, draggable/resizable viewport-clamped windows, Winamp & JetAudio classic skins, and D-pad-ready 10-foot TV typography.

### Full-Screen Player Controls

| Control | What It Does |
| :--- | :--- |
| **Playback Transport** | **Shuffle**, **Previous Track**, **Rewind 10s**, **Play / Pause**, **Forward 10s**, **Next Track**, and **Repeat** (`Off`, `All`, `One`). |
| **Volume & Bit-Perfect Lock** | Smooth audiophile volume curve (`0-100`). Keeping volume at `100` with ReplayGain off engages pure bit-exact pass-through. |
| **Voice ("Arka")** | Toggles hands-free voice command listening directly from your browser microphone *(requires HTTPS on port `:8443`)*. |
| **Lyrics** | Opens a movable, time-synced `.lrc` Live Lyrics window *(off by default on boot until opened)*. |
| **Vinyl / Neural** | Opens the **Audio Quality Guard & Analog Vinyl Restorer** panel. |
| **EQ** | Opens the real-time **Parametric Equalizer** for custom frequency adjustments. |
| **Queue** | Opens your active playback queue to reorder songs, remove items, clear the queue, or save a `.m3u` playlist. |
| **arkaPath** | Opens the live **Signal Path & Latency Inspector**, confirming your DAC's locked hardware clock rate, bit depth, zero-drop buffer health, and end-to-end signal status. |

---

## 6. Music Library, Network Storage & Discovery

Open **Library** from the navigation dock to explore and organize your music:

* **Folders & Network Shares:** Browse local USB storage and connected NAS folders. Click **Update** to index newly added albums or **Rescan** to refresh your entire catalog without interrupting active playback.
* **Supported Audio Formats:** `FLAC`, `WAV`, `AIFF/AIF`, `DSF`, `DFF` (DSD64 to DSD512), `MP3`, `AAC`, `M4A`, `OGG`, `OPUS`, `WavPack (.wv)`, and `APE`.
* **Internet Radio:** Listen to curated audiophile radio streams or add your own custom stream URLs.
* **Smart Search, Offline AI Smart DJ & Mood Categories:** Search by artist, composer, album, language, or mood/style category (`Sad`, `Romantic`, `Melody`, `Rock`, `Dance`, `Acoustic`, `Classical`, `Devotional`, `Chill`, `Jazz`, `Folk`, `Instrumental`, `Pop`, `Retro`, `Ghazal`, `Sufi`). The 100% local NLU engine compiles natural-language prompts (*"top 15 90s Malayalam melodies without dance"*, *"make it slower"*, *"only lossless"*) in `< 5 ms` with `< 5 MB` RAM and zero cloud API keys.
* **Mixes, For You & Contextual Shelves *(Devices with 1 GB+ RAM)*:** Listener-driven telemetry (`Most Played`, `Top Singers`, `Top Singers Mix`, `Moods & Prompt`) responds in `< 50 ms` and adapts to your listening sessions and time of day.
* **Seamless Multi-Source Connectivity & Cookie-Free YouTube:** Starting playback over **Bluetooth**, **AirPlay (`shairport-sync`)**, **Spotify Connect (`librespot`)**, or **UPnP/DLNA (`upmpdcli`)** automatically releases the hardware DAC from `arkaoned` with zero device-busy conflicts. Cast directly from official iOS/Android YouTube apps via AirPlay, Bluetooth, or TV Lounge pairing code without browser-cookie exports.

---

## 7. Bit-Perfect Output, Sound Voicing & Room Correction

Open **DSP & DAC** from the dock to tailor your sound or keep the signal completely untouched:

1. **Bit-Perfect Mode (Default):** Sends audio samples directly to your DAC at their native sample rate and bit depth with zero digital attenuation, resampling, or filtering.
2. **Re-Voiced Analog Sound Modes (Loudness-Matched ±0.2 dB @ 1 kHz):**
   Engages immediately across FLAC, WAV, AIFF, MP3, and DSD formats with contours audible across the 60 Hz – 6 kHz musical band:
   * **Bit-Perfect Pure:** Untouched native PCM/DSD pass-through.
   * **Analog Triode Warmth:** `+2.5 dB` low shelf (`120 Hz`), `-1.5 dB` presence smoothing (`3.0 kHz`), and even-order 2nd-harmonic saturation.
   * **15 IPS Master Tape:** `+2.2 dB` NAB head-bump (`65 Hz`), soft magnetic saturation, and gentle `14.5 kHz` roll-off (available on both PCM and DSD DACs).
   * **Holographic 3D:** `+2.8 dB` Side width above `220 Hz` (with sub-180 Hz locked mono) and 18% low-pass-filtered interaural crosstalk cancellation.
   * **NOS / Minimum-Phase & Studio Precision:** Authentic R-2R sinc top-end roll-off (`7 kHz+`) and phase-coherent vocal/center focus.
3. **Live Parametric Equalizer (PEQ) & Auto-Headroom Preamp:**
   * Real-time WebSocket synchronization across **Flat**, **Harman**, **Vocal Warmth**, **HD650**, **Planar**, and **5M–50M** precision modes using 64-bit double biquad math.
   * **Automatic Headroom Preamp:** Positive EQ boosts automatically apply matching negative preamp attenuation before filtering so tracks never hard-clip the DAC. **Flat Reference (`0.0 dB`)** automatically preserves the bit-perfect integer fast-path.
4. **EBU R128 / ReplayGain 2.0 Volume Normalization:**
   * Measures ITU-R BS.1770-4 K-weighted integrated loudness (`LUFS`) and 4× oversampled True Peak (`dBTP`).
   * Supports **Off (Bit-Perfect)**, **Auto (Adaptive Album/Track switching)**, **Track**, and **Album** modes at `-14`, `-16`, or `-18 LUFS` targets with peak-safe gain clamping and smooth `10 ms` gapless gain ramps.
5. **Room Correction (FIR Convolution):** Load stereo or mono `.wav` room correction filters (generated by Room EQ Wizard / REW or Dirac) to correct speaker and room acoustics automatically across all sample rates.
6. **RAM Preload Cache:** Configure track preloading (`Auto` or `1–8` upcoming tracks) so entire albums play directly from silent system memory.

---

## 8. Audio Quality Guard & Analog Vinyl Restorer

Open **Vinyl / Neural** from the player to inspect recording quality and restore flawed or analog-sourced tracks in real time.

### Forensic Library Audit
Run **Library Audit** to scan your collection and identify recordings that can benefit from restoration:

| Quality Verdict | What Was Detected | Recommended Action |
| :--- | :--- | :--- |
| **Genuine Lossless** | Full high-frequency extension and true bit depth (`VERIFIED LOSSLESS`, Trust 100/100) | Keep in Bit-Perfect mode |
| **Low-Bitrate Lossy** | Compressed lossy container (`MP3`, `AAC`, `OGG`, `OPUS`) with reduced bitrate (`LOSSY_LOW_BITRATE`) | Enable **Bandwidth Extension** |
| **Transcoded Lossy** | Lossless file (`FLAC`/`WAV`) created from a compressed MP3/AAC source | Enable **Bandwidth Extension** |
| **Fake Hi-Res** | High-sample-rate file upsampled from a standard CD master | Keep in Bit-Perfect mode |
| **Padded 16-in-24** | 24-bit file containing standard 16-bit audio data | Keep in Bit-Perfect mode |
| **Clipped Master** | Loudness-war digital peak clipping distortion | Enable **Soft De-Clipper** |
| **Vinyl Clicks** | Turntable surface pops, ticks, and dust impulses | Enable **Vinyl De-Clicker** |
| **Subsonic Rumble** | Low-frequency turntable motor or tonearm rumble (`< 25 Hz`) | Enable **20 Hz Rumble Filter** |

### Real-Time Restoration & Verification Tools
* **Quality Guard Modes:** Choose **Off (Bit-Perfect Bypass)**, **Propose** (notifies you when a track has detected flaws), or **Auto Enhance** (engages the appropriate restorer automatically).
* **Bandwidth Extension (BWE):** Naturally reconstructs upper harmonics above a lossy transcode cutoff (`Subtle`, `Natural`, or `Crisp`).
* **Soft De-Clipper:** Smooths harsh flat-topped digital peaks and restores dynamic headroom.
* **Surgical Vinyl De-Clicker:** Removes turntable clicks and pops while protecting snare hits and vocal transients (`Light`, `Normal`, or `Aggressive` sensitivity), paired with a **20 Hz Subsonic Rumble Filter**.
* **Instant A/B Bypass:** Switch instantaneously between the untouched original recording and the restored output to compare by ear.
* **Hear Removed Clicks (Delta Monitor):** Isolates *only* the clicks and artifacts being removed so you can verify that the music itself remains untouched.
* **Export Cleaned Vinyl Rip:** Saves a permanently cleaned copy of a vinyl rip to your storage drive without overwriting your original file.
* **Forensic Audio Explainer *(4 GB+ RAM models)*:** Explains each track's technical findings in plain language and applies the recommended restoration preset in one click.

---

## 9. Display Studio & Calibrated Analog VU Meter

Open **Studio** from the dock to customize the visual experience:

* **Themes & OLED Mode:** Choose between **arkaone Glass**, **OLED Pure Black** (ideal for OLED screens and dark listening rooms), and **Winamp Classic**, with custom accent colors and text scaling.
* **Persistent Wallpapers:** Select curated **Audiophile**, **Albums**, or **Band** wallpapers, or upload your own custom backgrounds.
* **Calibrated Analog VU & Spectrum Display:**
  * Switch between **Calibrated Analog VU Meter**, **16-Band Spectrum Analyzer**, **Dual VU & Spectrum**, or **Off**.
  * Choose from four classic meter faces (**OLED Pure Minimal**, **Warm Tube Amber**, **McIntosh Blue**, and **Studio Daylight White**), set your `0 VU` reference level (`-18`, `-14`, or `-12 dBFS`), and select needle ballistics (**Fast Hi-Fi**, **Peak VU**, or **Broadcast**).

---

## 10. Voice Command Assistant ("Arka")

**arkaone-audioOS** features a built-in hands-free voice command assistant triggered by the wake word **"Arka"** or by tapping the **Microphone** button in the web interface. Because the streamer itself is headless and has no built-in microphone, voice commands use the microphone on your phone, tablet, or laptop browser.

### One-Time HTTPS Setup (Required for Browser Microphone Access)
Modern web browsers require an encrypted HTTPS connection before granting microphone permission:

1. **Enable HTTPS on Your Streamer:** Open **System -> Security** and turn on **Dual-Port HTTPS (`:8443`)**.
2. **Download & Trust the Local Certificate:** Click **Download Root Certificate (`arkaone-root-ca.crt`)** and install/trust it on your device:
   * **iPhone / iPad:** Open the downloaded profile in **Settings -> General -> VPN & Device Management**, install it, then enable full trust under **Settings -> General -> About -> Certificate Trust Settings**.
   * **macOS:** Double-click `arkaone-root-ca.crt` to add it to **Keychain Access**, open its info panel, and set **When using this certificate** to **Always Trust**.
   * **Windows / Android:** Import `arkaone-root-ca.crt` into **Trusted Root Certification Authorities** (Windows) or **Settings -> Security -> Encryption & credentials -> Install a certificate -> CA certificate** (Android).
3. **Open the Secure Interface:** Navigate to `https://arkaone-audioos.local:8443` in a supported browser (**Chrome**, **Edge**, or **Safari**).
4. **Activate Voice Listening:** Click the **Microphone** icon in the top bar or expanded player, grant microphone permission when prompted, and speak **"Arka"** followed by your command.

### Supported Voice Commands

| Category | Example Voice Commands | Action Performed |
| :--- | :--- | :--- |
| **Playback Transport** | *"Arka, play"*, *"Arka, pause"*, *"Arka, resume"*, *"Arka, stop"* | Controls active playback state |
| **Track Navigation** | *"Arka, next track"*, *"Arka, skip"*, *"Arka, previous track"*, *"Arka, restart song"* | Jumps forward or backward in the queue |
| **Seeking & Modes** | *"Arka, forward 15 seconds"*, *"Arka, rewind 10 seconds"*, *"Arka, shuffle on"*, *"Arka, repeat one"* | Seeks within the track or toggles Shuffle/Repeat |
| **Volume & Mute** | *"Arka, volume 45"*, *"Arka, volume up"*, *"Arka, volume down"*, *"Arka, mute"*, *"Arka, unmute"* | Adjusts playback volume smoothly |
| **Bit-Perfect Lock** | *"Arka, bit-perfect volume"* or *"Arka, full volume"* | Sets volume to `100` for bit-exact pass-through |
| **Search & Play Music** | *"Arka, play [Song Title]"*, *"Arka, play songs by [Artist]"*, *"Arka, play [Album Name]"* | Searches your indexed library and starts playback |
| **Mood & Language Mixes** | *"Arka, play acoustic music"*, *"Arka, play classical"*, *"Arka, play Malayalam songs"* | Queues matching tracks by mood, genre, or language |
| **Internet Radio** | *"Arka, play radio [Station Name]"* | Starts streaming a saved radio station |
| **DSP & Sound Profiles** | *"Arka, bit-perfect mode"*, *"Arka, switch to analog warm"*, *"Arka, turn on room correction"* | Switches voicing profiles or toggles FIR filters |
| **Audio Quality Guard** | *"Arka, turn on vinyl de-clicker"*, *"Arka, enable auto enhance"*, *"Arka, toggle A/B bypass"* | Controls real-time restoration or compares original vs. restored audio |
| **Queue & Sleep Timer** | *"Arka, clear queue"*, *"Arka, set sleep timer for 30 minutes"*, *"Arka, cancel sleep timer"* | Manages the queue or schedules automatic playback stop |

> **Tip for Best Accuracy:** Keep your device's microphone unobstructed and pause slightly after saying **"Arka"** before speaking your command. Voice listening remains completely off until you explicitly tap the Microphone button in the browser.

---

## 11. Plugins & AI Assistant Integration (MCP)

### Built-In & Drop-In `.aop` Streaming Plugins
Open **Plugins** from the dock to enable **AirPlay 1 Lossless**, **AirPlay 2**, **Spotify Connect**, **UPnP/DLNA**, **Bluetooth Audio Receiver**, **Last.fm Scrobbler**, and **Sleep Timer**, or drop in self-contained `.aop` plugin packages (such as **YouTube Music**, **TIDAL HiRes**, and **Qobuz Studio**):

* **Zero-OS-Modification Persistence:** Third-party `.aop` packages install into `/mnt/persist/persist/arkaoned/plugins/` and survive reboots and OS updates without modifying the read-only system image.
* **1-Click OAuth2 & Token Login:** Streaming plugins use OAuth2 return-URL / Device Code popups (or token sign-in) so your access & refresh tokens are stored persistently and never require developer API keys in user settings.
* **Bit-Perfect External Source Handoff:** Active streaming plugins feed `arkaoned` through `arkaone-ext-hook` with automatic per-track sample-rate/bit-depth metadata and clean preemption when switching sources.

### AI Library & DSP Assistant (MCP Server)
Open **System -> MCP Server** to connect desktop AI assistants (such as Claude) to your streamer over your private home network:

* **Access Levels:** Keep it **Off** (default), set to **Read-Only + Playback** (search library, audit audio quality, check signal health, build playlists, and control playback), or enable **Full Library & DSP** (clean up missing album/artist tags and adjust EQ presets).
* **Built-In Safety Protections:**
  * Protected by a revocable per-device security token.
  * Your original audio files on USB or NAS drives are **never altered**—tag improvements are saved safely in your library catalog and protected from being overwritten during future rescans.
  * Bulk tag updates always show a preview diff for your approval before applying and include one-click Undo rollback.

---

## 12. System Settings, Kernel 6.18 Stabilization, Backups & Power

* **24/7 Kernel 6.18 PREEMPT_RT & Appliance Stabilization:**
  * **Hardware Watchdog & Auto-Recovery (`S05watchdog`):** `CONFIG_BCM2835_WDT` and BusyBox watchdog supervision (`/dev/watchdog0`) automatically recover from any kernel or USB bus stall while disarming cleanly on intentional reboots/shutdowns.
  * **Persistent Flight Recorder (`S98flightrec`):** Lightweight, log-rotated telemetry daemon recording RAM, `tmpfs`, SoC temperature, throttle flags, and process RSS to persistent storage (`flightrec.log`) for deterministic diagnostics.
  * **Network & USB Bus Hardening:** Energy-Efficient Ethernet disabled (`dtparam=eee=off`) and USB autosuspend disabled (`usbcore.autosuspend=-1`) to prevent idle network drops and DAC wake glitches, alongside soft NFS mount timeouts (`soft,timeo=30,retrans=2`).
  * **Real-Time Engine & Memory Bounds:** `PTHREAD_PRIO_INHERIT` on shared audio mutexes (`state_lock`, `stream_mtx`) prevents priority inversion against `SCHED_FIFO 98` output threads; `SIGCHLD` reaping, 2 MB log rotation, ALSA error backoff, and bounded artwork (`16 MB / 64-entry`) and forensic (`64-entry`) caches keep 1 GB RAM appliances rock-solid 24/7.
* **Logs:** View live playback, system, and DAC connection logs directly in your browser.
* **HTTPS & Local Security Certificate (`System -> Security`):** Enable encrypted HTTPS access (`https://<hostname>.local:8443`) and download the local trust certificate for seamless access across iOS, Android, macOS, and Windows.
* **Portable Backup & Restore (`System -> Backup & Restore`):** Export a single `.zip` backup containing your music catalog, playlists, room correction filters, EQ presets, wallpapers, and settings—and restore them easily when upgrading hardware or software versions.
* **Clean Reboot & Shutdown (`System -> Power`):** Safely saves your playback queue, flushes library changes, and powers down the streamer cleanly before you switch off your power supply.

---

## 13. Licensing Model: Free Core vs. Audiophile Pro

**arkaone-audioOS v2** follows a transparent, audiophile-friendly licensing model:

* **Forever-Free Core:** Essential playback, streaming receivers (Bluetooth, AirPlay 1/2, Spotify Connect, UPnP/DLNA), **drop-in `.aop` plugin loader & community streaming plugins** (YouTube Music, TIDAL, Qobuz), library indexing, 5-band PEQ, RAM Preload, Core Isolation Telemetry, OTA/Backup, and touch/responsive UI controls are **free forever**.
* **Audiophile Pro:** Studio-grade DSP, forensic restoration, room correction, cloud storage mounts, and local AI curation are unlocked with a one-time **Lifetime License** (bound to your board's hardware serial—no recurring subscription) or an optional annual plan.
* **Graceful 14-Day Pro Trial → Core Fallback:** Every new installation includes a 14-day full-featured Pro Trial. When the trial ends, **core music playback continues uninterrupted forever** (`ArkaOne Core` mode)—only Pro DSP, Forensic, Cloud Drive, and AI endpoints gently lock until activated.

### Feature Comparison Matrix

| Feature Category | ArkaOne Core (Forever Free) | ArkaOne Audiophile Pro (Paid License) |
| :--- | :--- | :--- |
| Bit-Perfect Local, USB & NAS (SMB/NFS) Playback | Included | Included |
| Native PCM (up to 768 kHz/32-bit) & DSD (Native / DoP) | Included | Included |
| Fast Multi-Threaded Library Scanner & Instant Search | Included | Included |
| Touch Screen Kiosk Support & Now Playing UI | Included | Included |
| Responsive Web UI (Phone, Tablet, Desktop, TV & Winamp Skin) | Included | Included |
| Bluetooth Audio Receiver & Pairing (Auto DAC Arbitration) | Included | Included |
| AirPlay 1/2, Spotify Connect & UPnP / DLNA Renderer | Included | Included |
| Drop-In `.aop` Plugin Loader (YouTube Music, TIDAL, Qobuz) | Included | Included |
| Curated & Custom Audiophile Web Radio + Live Lyrics | Included | Included |
| Zero-Bus RAM Preload Drive & Core Isolation Telemetry | Included | Included |
| System OTA Updates, Backup & Restore | Included | Included |
| Parametric Equalizer (5-Band & Presets) | Included | Included |
| Extended Precision PEQ (10 / 20 / 30 / 40 / 50-Band) | — | **Pro** |
| Analog Sound Voicing Modes (Triode, Tape, NOS, 3D Stage) | — | **Pro** |
| EBU R128 / ReplayGain 2.0 Auto Volume Normalization | — | **Pro** |
| Deterministic Forensic Quality Guard (Fake FLAC / Hi-Res / ISP Audit) | — | **Pro** |
| Real-Time Vinyl Restorer (AR De-Click, De-Pop, 20Hz Rumble & Hum Notch) | — | **Pro** |
| Offline Cleaned 24-Bit FLAC Vinyl Restoration Export | — | **Pro** |
| REW Auto-Calibration & Partitioned FIR Room Correction | — | **Pro** |
| Cloud Music Drives (pCloud, Google Drive, OneDrive, Dropbox, S3, WebDAV) | — | **Pro** |
| Offline AI Smart DJ, Conversational Refinement & Arka Voice Assistant | — | **Pro** |
| Smart Listening Mixes, Adaptive Recommendations & Multi-Room Sync | — | **Pro** |

### License Plans & Activation

| Plan | Pricing | Details |
| :--- | :--- | :--- |
| **ArkaOne Core** | `$0` — Free Forever | No account or credit card required. Full bit-perfect streamer functionality with zero time limits. |
| **14-Day Pro Trial** | `$0` — Included at First Boot | Full access to all Pro DSP, Forensic Quality Guard, Vinyl Restoration, and AI features. Automatically downgrades to ArkaOne Core at day 14 without interrupting playback. |
| **Audiophile Pro (Lifetime)** | To be decided (One-Time) | Permanent offline/online license cryptographically bound to your board's hardware serial (`System → License & Activation`), including all v2.x Pro updates. |
| **Audiophile Pro (Annual)** | To be decided (Annual) | Full Pro feature access with transferable hardware activation. |
| **OEM / Hardware Partner** | Custom Volume Licensing | White-label UI branding, custom boot splash, and pre-activated Pro firmware for DAC, amplifier, and streamer manufacturers. |

### How to Purchase & Activate a License

1. Open **System → License & Activation** in the AudioOS web interface and copy your **Board Hardware Serial / Hardware ID**.
2. Contact **arkaone** with your Hardware ID and preferred plan (**Lifetime** or **Annual**):
   * **Email:** [`contact@arkaone.net`](mailto:contact@arkaone.net)
   * **Phone / WhatsApp:** `+91 7907157650`
   * **Website:** [https://www.arkaone.net](https://www.arkaone.net)
3. You will receive your signed license key/file. Paste the token or upload the `.key` file in **System → License & Activation** to unlock all **Audiophile Pro** features immediately (works completely offline once activated).

---

## 14. Quick Verification Checklist

* **Kernel 6.18 & Watchdog:** Verify `S05watchdog` and `S98flightrec` are active and `flightrec.log` records clean memory/thermal metrics.
* **DSP & Volume Leveling:** Enable **Vocal Warmth** EQ or **Analog Triode Warmth** voicing during FLAC/WAV/MP3 playback and confirm immediate, distortion-free tonal change and live `kbps` badge display.
* **Touch & Mobile Responsiveness:** Open the UI on a 7-inch touchscreen (`?kiosk=1`), phone, or iPad and verify automatic layout switching and full-screen Now Playing controls.
* **License Panel:** Open `System → License & Activation` to view your board serial, active tier status (`Free Core`, `Pro Trial`, or `Pro Lifetime`), and one-click license key activation.

---

## 15. Troubleshooting & Quick Help

| Issue | Common Cause | Solution |
| :--- | :--- | :--- |
| **Streamer does not boot after flashing** | Corrupted write, undersized SD card, or insufficient power supply | Re-flash with **balenaEtcher** (ensuring validation succeeds), use an 8 GB+ Class 10/A1 card, and verify a 5V/3A power supply for Pi 4/5. |
| **Windows asks to format the SD card** | Windows cannot read Linux partitions | Click **Cancel** immediately—do not format the card. Safely eject and insert into your streamer. |
| **No Ethernet / cannot find device on first boot** | Streamer is in first-boot Wi-Fi hotspot mode | Connect your phone or laptop to Wi-Fi SSID **`arkaone`** using password **`arkaoneaudio`**, then open `http://10.42.0.1` or `http://arkaone.local` to run the Setup Wizard. |
| **No sound from DAC** | Wrong audio output selected (e.g., HDMI instead of USB DAC) | Open **DSP & DAC**, select your USB or I2S DAC from the output list, and click **Apply**. |
| **Occasional clicks or dropouts** | Loose USB cable, hub contention, or slow network share | Connect your DAC directly to a main USB port on the streamer and ensure **RAM Preload Cache** is enabled. |
| **Voice assistant ("Arka") unavailable** | Browser requires HTTPS and a trusted certificate for microphone access | Install `arkaone-root-ca.crt` from **System -> Security**, open `https://arkaone-audioos.local:8443`, and tap the **Microphone** icon. |
| **New albums not showing in Library** | Network share offline or scan not yet triggered | Verify your storage connection in **Library -> Folders** and click **Update**. |

---

## Company & Contact

**Company:** arkaone ([https://arkaone.net](https://arkaone.net))  
**Contact:** `contact@arkaone.net` | `+91 7907157650`  

© 2026 arkaone. All rights reserved.
