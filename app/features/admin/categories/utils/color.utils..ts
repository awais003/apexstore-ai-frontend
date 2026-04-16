// utils/categoryThemes.ts

const THEME_HUELAYERS = [
    { bg: "#eff6ff", icon: "#1d4ed8" }, // Blue
    { bg: "#f0fdf4", icon: "#15803d" }, // Green
    { bg: "#fff7ed", icon: "#c2410c" }, // Orange
    { bg: "#fdf2f8", icon: "#be185d" }, // Pink
    { bg: "#faf5ff", icon: "#7e22ce" }, // Purple
    { bg: "#f0fdfa", icon: "#0f766e" }, // Teal
];

export const getCategoryTheme = (name: string) => {
    if (!name) return THEME_HUELAYERS[0];

    // Simple deterministic hash
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    const index = Math.abs(hash) % THEME_HUELAYERS.length;
    return THEME_HUELAYERS[index];
};