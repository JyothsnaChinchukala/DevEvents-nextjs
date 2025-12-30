'use client';

import Link from "next/link";
import Image from "next/image";
import posthog from 'posthog-js';

const NavBar = () => {
    const handleLogoClick = () => {
        posthog.capture('nav_logo_clicked', {
            nav_location: 'header',
        });
    };

    const handleHomeClick = () => {
        posthog.capture('nav_home_clicked', {
            nav_location: 'header',
        });
    };

    const handleEventsClick = () => {
        posthog.capture('nav_events_clicked', {
            nav_location: 'header',
        });
    };

    const handleCreateEventClick = () => {
        posthog.capture('nav_create_event_clicked', {
            nav_location: 'header',
        });
    };

    return (
        <header>
            <nav>
                <Link href="/" className="logo" onClick={handleLogoClick}>
                    <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
                    <p>DevEvent</p>
                </Link>
                <ul>
                    <Link href="/" onClick={handleHomeClick}>Home</Link>
                    <Link href="/" onClick={handleEventsClick}>Events</Link>
                    <Link href="/" onClick={handleCreateEventClick}>Create Event</Link>
                </ul>
            </nav>
        </header>
    )
}
export default NavBar
