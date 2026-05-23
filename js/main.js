const pages = [
	{ name: "Internet", url: "pages/internet.html", desc: "Globální síť počítačů" },
	{ name: "Hardware", url: "pages/hardware.html", desc: "Fyzické součásti počítače" },
	{ name: "Software", url: "pages/software.html", desc: "Programy a aplikace" },
	{ name: "Databáze", url: "pages/databaze.html", desc: "Organizované datové soubory" },
	{ name: "Algoritmus", url: "pages/algoritmus.html", desc: "Postup řešení problému" },
];

function doSearch() {
	const q = document.getElementById("search-input")?.value.trim().toLowerCase();
	const resultsDiv = document.getElementById("search-results");
	if (!resultsDiv) return;

	if (!q) {
		resultsDiv.innerHTML = "";
		return;
	}

	const found = pages.filter(p =>
		p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
	);

	if (found.length === 0) {
		resultsDiv.innerHTML = '<span style="color:#ccc">Žádné výsledky.</span>';
	} else {
		resultsDiv.innerHTML = "Nalezeno: " + found.map(p =>
			`<a href="${p.url}">${p.name}</a>`
		).join("");
	}
}

document.addEventListener("DOMContentLoaded", () => {
	const btn = document.getElementById("search-btn");
	if (btn) btn.addEventListener("click", doSearch);

	const inp = document.getElementById("search-input");
	if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter") doSearch(); });

	const current = window.location.pathname.split("/").pop();
	document.querySelectorAll("nav ul li a").forEach(a => {
		if (a.getAttribute("href") && a.getAttribute("href").endsWith(current)) {
			a.classList.add("active");
		}
	});

	document.querySelectorAll("nav ul li a").forEach(a => {
		a.addEventListener("mousedown", () => {
			a.style.transform = "scale(0.93)";
		});
		a.addEventListener("mouseup", () => {
			a.style.transform = "";
		});
	});
});
