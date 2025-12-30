# PostHog post-wizard report

The wizard has completed a deep integration of your DevEvent Next.js project. PostHog has been configured using the modern `instrumentation-client.ts` approach (recommended for Next.js 15.3+), with a reverse proxy setup for improved tracking reliability. The integration includes automatic pageview capture, exception tracking, and custom event tracking for key user interactions throughout the application.

## Integration Summary

### Files Created
- **`instrumentation-client.ts`** - Client-side PostHog initialization with exception capture enabled
- **`.env`** - Environment variables for PostHog API key and host
- **`posthog-setup-report.md`** - This report file

### Files Modified
- **`next.config.ts`** - Added reverse proxy rewrites to route PostHog requests through `/ingest` path
- **`components/ExploreBtn.tsx`** - Added event tracking for explore button clicks
- **`components/EventCard.tsx`** - Added event tracking for event card clicks with detailed properties
- **`components/navBar.tsx`** - Added event tracking for all navigation link clicks

## Events Tracked

| Event Name | Description | File |
|------------|-------------|------|
| `explore_events_clicked` | User clicked the 'Explore Events' button on the homepage, indicating interest in discovering events | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicked on an event card to view more details about a specific event | `components/EventCard.tsx` |
| `nav_home_clicked` | User clicked the Home link in navigation | `components/navBar.tsx` |
| `nav_events_clicked` | User clicked the Events link in navigation | `components/navBar.tsx` |
| `nav_create_event_clicked` | User clicked the Create Event link in navigation, indicating interest in creating an event | `components/navBar.tsx` |
| `nav_logo_clicked` | User clicked the logo/brand in navigation to go home | `components/navBar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard
- [Analytics basics](https://us.posthog.com/project/274850/dashboard/953811) - Core analytics dashboard for DevEvent

### Insights
- [Event Engagement Over Time](https://us.posthog.com/project/274850/insights/QLCz0UvG) - Tracks user engagement with explore button and event cards over time
- [Navigation Usage](https://us.posthog.com/project/274850/insights/olb1sjR3) - Tracks how users navigate through the app using nav links
- [Explore to Event Card Funnel](https://us.posthog.com/project/274850/insights/jDkfuRFn) - Conversion funnel from exploring events to clicking on a specific event
- [Most Clicked Events](https://us.posthog.com/project/274850/insights/OEcLhTkd) - Shows which events receive the most clicks, broken down by event title
- [Create Event Interest](https://us.posthog.com/project/274850/insights/A6EhB1DF) - Tracks clicks on Create Event navigation link as an indicator of user intent to contribute

## Configuration Details

### Environment Variables
Make sure the following environment variables are set in your deployment environment:
- `NEXT_PUBLIC_POSTHOG_KEY` - Your PostHog project API key
- `NEXT_PUBLIC_POSTHOG_HOST` - PostHog host URL (https://us.i.posthog.com)

### Features Enabled
- **Automatic Pageview Capture** - Via `defaults: '2025-05-24'` configuration
- **Exception Tracking** - Unhandled exceptions are automatically captured
- **Reverse Proxy** - Requests are routed through `/ingest` to avoid ad blockers
- **Debug Mode** - Enabled in development environment for easier debugging
