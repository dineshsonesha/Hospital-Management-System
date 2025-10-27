export function formatEnumLabel(value) {
    if (!value) return '';
    try {
        const raw = value.toString();
        const formatted = raw.replace(/_/g, ' ').toLowerCase().split(' ').map(s => s.charAt(0).toUpperCase()+s.slice(1)).join(' ');
        return formatted;
    } catch (e) {
        return value;
    }
}
