import { useState, useEffect } from 'react';
import styles from './DigitalClock.module.scss';

interface DigitalClockProps {
    showSeconds?: boolean;
    format24Hour?: boolean;
    showDate?: boolean;
}

export default function DigitalClock({
    showSeconds = true,
    format24Hour = false,
    showDate = true,
}: DigitalClockProps) {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = () => {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        let period = '';

        if (!format24Hour) {
            period = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
        }

        const formattedHours = String(hours).padStart(2, '0');
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');

        let timeString = `${formattedHours}:${formattedMinutes}`;
        if (showSeconds) {
            timeString += `:${formattedSeconds}`;
        }
        if (!format24Hour) {
            timeString += ` ${period}`;
        }

        return timeString;
    };

    const formatDate = () => {
        const options: Intl.DateTimeFormatOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        };
        return time.toLocaleDateString(undefined, options);
    };

    return (
        <div className={styles.container}>
            <div className={styles.clockCard}>
                <div className={styles.timeDisplay}>{formatTime()}</div>
                {showDate && <div className={styles.dateDisplay}>{formatDate()}</div>}
            </div>
        </div>
    );
}
