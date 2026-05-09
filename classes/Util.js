/**
 * Utility class with static methods for formatting durations and timestamps.
 */
module.exports = class Util {
    /**
     * Returns an object with days, hours, minutes and seconds from a duration in milliseconds.
     * Example: 90061000ms => { days: 1, hours: 1, minutes: 1, seconds: 1 }
     * @param {Number} duration Duration in milliseconds
     * @returns {{ days: Number, hours: Number, minutes: Number, seconds: Number }}
     */
    static formatDuration(duration) {
        const seconds = Math.floor((duration / 1000) % 60);
        const minutes = Math.floor((duration / (1000 * 60)) % 60);
        const hours = Math.floor((duration / (1000 * 60 * 60)) % 24);
        const days = Math.floor(duration / (1000 * 60 * 60 * 24));
        const parts = {
            days: days ? days : 0,
            hours: hours ? hours : 0,
            minutes: minutes ? minutes : 0,
            seconds: seconds ? seconds : 0
        };
        return parts;
    }

    /**
     * Formats a duration in milliseconds into a timestamp string (HH:MM:SS).
     * Example: 90061000ms => "01:01:01"
     * @param {Number} duration Duration in milliseconds
     * @returns {String}
     */
    static formatTimestamp(duration) {
        const parts = this.formatDuration(duration);
        const time = [];
        if (parts.days) time.push(parts.days.toString().padStart(2, '0'));
        if (parts.hours || parts.days) time.push(parts.hours.toString().padStart(2, '0'));
        time.push(parts.minutes.toString().padStart(2, '0'));
        time.push(parts.seconds.toString().padStart(2, '0'));
        return time.join(':');
    }

    /**
     * Converts a duration in milliseconds into a readable string.
     * Example: 90061000ms => "1 day, 1 hour, 1 minute and 1 second"
     * @param {Number} duration Duration in milliseconds
     * @param {String} separator Text to add in between the time parts
     * @returns {String}
     */
    static toReadableDuration(duration, separator = ' ') {
        const parts = this.formatDuration(duration);
        const time = [];
        if (parts.days) time.push(`${parts.days} day${parts.days > 1 ? 's' : ''}`);
        if (parts.hours) time.push(`${parts.hours} hour${parts.hours > 1 ? 's' : ''}`);
        if (parts.minutes) time.push(`${parts.minutes} minute${parts.minutes > 1 ? 's' : ''}`);
        if (parts.seconds) time.push(`${parts.seconds} second${parts.seconds > 1 ? 's' : ''}`);
        return time.join(separator);
    }
}