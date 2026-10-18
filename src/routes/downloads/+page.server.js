export async function load({
    fetch
}) {
    /*
    const res = await fetch(
		'https://github.com/Knockerr/mcPanelComplete/releases/latest/download/latest.json'
	);
	if (!res.ok) throw new Error('Impossible to fetch latest.json');
	const data = await res.json();
	return { version: data.version };
    */

    return {
        version: '0.0.1'
    }
}