const demoFrame = document.querySelector(".demo-frame");

demoFrame.querySelector(".demo-play").addEventListener(
	"click",
	() => {
		const iframe = document.createElement("iframe");
		iframe.className = "demo-iframe";
		iframe.src = demoFrame.dataset.demoSrc;
		iframe.title = "Mythology: Medusa demo";
		iframe.allow = "fullscreen; autoplay";
		iframe.allowFullscreen = true;
		demoFrame.replaceChildren(iframe);
	},
	{ once: true },
);
