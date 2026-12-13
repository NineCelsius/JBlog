"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.escapeText = escapeText;
exports.foldLine = foldLine;
exports.buildCalendar = buildCalendar;
const subscription_domain_1 = require("@tixxin/subscription-domain");
function escapeText(value) {
    return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}
function foldLine(line) {
    const encoder = new TextEncoder();
    const parts = [];
    let current = '', bytes = 0;
    for (const character of line) {
        const size = encoder.encode(character).length;
        const limit = parts.length ? 74 : 75;
        if (bytes + size > limit) {
            parts.push(current);
            current = '';
            bytes = 0;
        }
        current += character;
        bytes += size;
    }
    parts.push(current);
    return parts.join('\r\n ');
}
const compactDate = (date) => date.replace(/-/g, '');
function nextDay(date) {
    const value = new Date(`${date}T00:00:00.000Z`);
    value.setUTCDate(value.getUTCDate() + 1);
    return value.toISOString().slice(0, 10);
}
function eventLines(record, date, stamp, host) {
    const amount = (0, subscription_domain_1.formatAmount)(record.amount, record.currency);
    const summary = record.subscriptionStatus === 'trial' ? `试用转正：${record.name} ${amount}` : `续费：${record.name} ${amount}`;
    return [
        'BEGIN:VEVENT',
        `UID:subscription-${record.id}-${compactDate(date)}@${host}`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${compactDate(date)}`,
        `DTEND;VALUE=DATE:${compactDate(nextDay(date))}`,
        `SUMMARY:${escapeText(summary)}`,
        ...(record.description ? [`DESCRIPTION:${escapeText(record.description.slice(0, 500))}`] : []),
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeText(summary)}`,
        'TRIGGER:-P1D',
        'END:VALARM',
        'END:VEVENT',
    ];
}
function buildCalendar(records, today, now, host) {
    const stamp = now
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}/, '');
    const events = records
        .flatMap((record) => (0, subscription_domain_1.scheduleDates)(record, today).map((date) => ({ record, date })))
        .sort((a, b) => a.date.localeCompare(b.date) || String(a.record.id).localeCompare(String(b.record.id)));
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        `PRODID:-//${host}//subscriptions//ZH`,
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        `X-WR-CALNAME:${escapeText('订阅续费')}`,
        ...events.flatMap(({ record, date }) => eventLines(record, date, stamp, host)),
        'END:VCALENDAR',
    ];
    return lines.map(foldLine).join('\r\n') + '\r\n';
}
//# sourceMappingURL=subscription-calendar.js.map