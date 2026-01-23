# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BaziWidget is a fork of Florus - a JavaScript widget for iOS Scriptable app that displays comprehensive information including date, lunar calendar, weather, events, Chinese financial data, and motivational quotes. This fork is intended for significant modifications and enhancements.

## Architecture

Single-file JavaScript widget (`florus.js`) designed for Scriptable app with no external dependencies.

### Code Structure

1. **Configuration Section** (lines 3-15): User settings
   - `loc`: Weather location (e.g., 'Shanghai', 'Los+Angeles')
   - `EM`: Event mode (0=custom events, 1=calendar integration)
   - `Events`: Custom event array
   - `FF`: Finance mode (0=off, 1=funds, 2=stocks)
   - `Fcodes`: Fund/stock codes
   - `cs`: Color scheme (0=dark, 1=light, 2=auto)

2. **Main Entry**: `createWidget()` function builds the widget UI

3. **Core Functions**:
   - `getDates()`: Formats date, lunar calendar, weekday, year progress
   - `getWeather(loc)`: Fetches weather from wttr.in API
   - `procEvents()`/`procCal()`: Handles custom/calendar events
   - `getFunds()`: Chinese fund valuations via api.doctorxiong.club
   - `getStocks()`: Chinese stock quotes via qt.gtimg.cn
   - `getMotto()`: Random quotes from v1.hitokoto.cn
   - `getLD()`: Lunar calendar calculations (hardcoded 2025-2027)
   - `getST()`: Sunrise/sunset calculations for auto theme

4. **Widget Sizes**: Supports small, medium, large, and iOS 16+ lock screen widgets

## Development

No build process - development is done directly in the JavaScript file:
1. Edit `florus.js`
2. Copy entire file content
3. Paste into Scriptable app on iOS device
4. Test as widget or within Scriptable

## Key Technical Details

- Uses Scriptable's `ListWidget` API
- All HTTP requests use Scriptable's `Request` object
- Chinese market focus: Shanghai (sh), Shenzhen (sz), Beijing (bj) exchanges
- Trading hours detection: 9:10-11:35, 12:55-15:05 (weekdays)
- Auto theme switching based on calculated sunrise/sunset times
- Lunar calendar data hardcoded - needs update post-2027
- Widget layout adapts based on `size` variable (0-6)

## API Endpoints

- Weather: `http://wttr.in/{location}?format=j1`
- Funds: `https://api.doctorxiong.club/v1/fund?code={codes}`
- Stocks: `https://qt.gtimg.cn/q={codes}`
- Quotes: `https://v1.hitokoto.cn/?encode=json`