---
title: RuneRing
label: "Solo · Desktop app"
seoTitle: "RuneRing: Radial File & Action Menu for Desktop | Ar7al"
description: "A free desktop app inspired by Luma Ring that opens a circular menu under your cursor to compress photos, trim videos, merge PDFs, remove backgrounds, and organize files offline."
seoDescription: "Free cross-platform desktop radial menu for macOS, Windows, and Linux. Drop any photo, video, PDF, or file onto a circular wheel under your cursor and run everyday tools offline."
applicationCategory: UtilitiesApplication
operatingSystem: "macOS, Windows, Linux"
seoKeywords:
  - RuneRing
  - Luma Ring alternative
  - desktop radial menu
  - offline file converter
  - image compressor desktop app
  - PDF tools desktop app
  - cross-platform file utility
tech:
  - name: Rust
    use: "Fast native desktop app on macOS, Windows, and Linux"
  - name: Rune
    use: "Circular wheel interface with native glass styles"
  - name: SQLite
    use: "Built-in one-click undo history"
  - name: FFmpeg
    use: "Offline video and audio conversion, trimming, and compression"
  - name: ONNX
    use: "Private offline background removal and text recognition"
badges:
  - macOS
  - Windows
  - Linux
  - 100% Offline
  - Free & open source
icon: ./images/runering-icon.png
image: ./images/RuneRing.png
imageAlt: "RuneRing's marketing homepage hero showing the app icon, headline 'One ring for every file. Zero dialogs. Zero uploads.', supported file categories, and download buttons"
web: https://ring.ar7al.dev
webLabel: Website
github: https://github.com/AbdelilahOu/RuneRing
createdAt: "2026-12-28"
updatedAt: "2026-12-29"
published: true
relatedProjects:
  - mahalli
  - juryrigg
---

RuneRing is a free desktop app for macOS, Windows, and Linux that I built as a cross-platform alternative to [Luma Ring](https://lumaring.app/). Press a shortcut or drag a file under your cursor and a circular menu pops up right where you're pointing. From there you can shrink photos, trim videos, merge PDFs, remove backgrounds, or tidy up folders without uploading anything to a website.

## What it does

### Options live inside the wheel

Clicking an action like Compress, Convert, or Resize turns the wheel itself into the options for that action instead of opening a separate dialog. Hover over a choice to see the estimated output size, then click once to run it.

### Different tools depending on the file

Drop a file onto the wheel and RuneRing shows the actions for that file type.

Photos get compression with a live size preview, PNG/JPG/WebP conversion, resizing, cropping, collages, QR decoding, and background removal. Share Safely also strips location data and blurs private details before you send a screenshot.

Video and audio files can be compressed, trimmed, sped up or slowed down, turned into GIFs, converted between MP3, M4A, WAV, and FLAC, or have their audio stripped and extracted. PDFs support merging, splitting, compression, exporting pages as images, password protection, and reading text from scans.

Regular files and folders can be zipped, renamed in place, sorted by file type, or pinned to a floating File Shelf so you can drag them into another app or browser tab later. Opening the wheel with nothing selected brings up screenshots, a screen color picker, and clipboard history.

### Runs offline with one-click undo

Everything runs locally on your computer, so your photos and documents stay on your machine. Optional tools like background removal, text recognition, and screenshot redaction download once and work offline after that. RuneRing doesn't overwrite your original files either: it saves a new copy next to the source and keeps an Undo button if you want to revert an action.
