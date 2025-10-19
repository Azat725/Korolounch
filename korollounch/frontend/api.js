const API_BASE = "http://localhost/3001/api";

export async function getMenu() {
    const res = await fetch(`${API_BASE}/menu`);
    return res.json();
}