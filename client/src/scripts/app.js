const BASE_URL_API = import.meta.env.VITE_URL_API;
export default async function fetchData(endpoint, method = 'GET', body) {
    const option = {
        method,
        credentials: 'include'
    }

    if (body) {
        option.headers = { 'Content-Type': 'application/json' }
        option.body = JSON.stringify(body)
    }

    let response;
    try {
        response = await fetch(`${BASE_URL_API}${endpoint}`, option);
    } catch {
        throw new Error('Internal server error');
    }

    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error(`Invalid server response (HTTP ${response.status}).`);
    }
    if (!response.ok || !data.status) {
        throw new Error(data.message || `Request Failed (HTTP ${response.status})`);
    }
    return data;
}
