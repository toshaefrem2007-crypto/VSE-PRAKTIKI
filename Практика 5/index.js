const examplePrompts = [
    "A magic forest with glowing plants and fairy homes among giant mushrooms",
    "An old steampunk airship floating through golden clouds at sunset",
    "A future Mars colony with glass domes and gardens against red mountains",
    "A dragon sleeping on gold coins in a crystal cave",
    "An underwater kingdom with merepeople and glowing coral buildings",
    "A floating island with waterfalls pouring into clouds below",
    "A witch's cottage in fall with magic herbs in the garden",
    "A robot painting in a sunny studio with art supplies around it",
    "A magical library with floating glowing books and spiral staircases",
    "A Japanese shrine during cherry blossom season with lanterns and misty mountains",
];

const promptInput = document.querySelector(".prompt-input");
const promptBtn = document.querySelector(".prompt-btn");
const generatedBtn = document.querySelector(".generate-btn");

const themeToggle = document.querySelector(".theme-toggle");

const form = document.querySelector(".prompt-form");
const imageCard = document.querySelector(".img-card");
const resultImg = document.querySelector(".result-img");

const setClassToThemeIcon = (isDarkTheme) => {
    themeToggle.querySelector("i").className = isDarkTheme
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
};

themeToggle.addEventListener("click", () => {
    const isDarkTheme = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
    setClassToThemeIcon(isDarkTheme);
});

const initStartTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    const isDarkTheme = savedTheme === "dark";
    if (isDarkTheme) {
        document.body.classList.add("dark-theme");
    }
    setClassToThemeIcon(isDarkTheme);
};

const startLoading = () => {
    imageCard.classList.add("loading");
    generatedBtn.disabled = true;
};

const endLoading = () => {
    imageCard.classList.remove("loading");
    generatedBtn.disabled = false;
};

initStartTheme();

promptBtn.addEventListener("click", () => {
    const prompt =
        examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
    promptInput.value = prompt;
    promptInput.focus();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Сработало");
    const formData = new FormData(e.target);
    const objData = Object.fromEntries(formData.entries());
    console.log(objData);
    handleGenerateImage(objData);
});

const handleGenerateImage = async (objFormData) => {
    const text = Object.entries(objFormData)
        .map(([key, value]) => `${key}: ${value}`)
        .join(". ");
    console.log(text);
    startLoading();
    console.log(axios);
    const response = await axios.get(
        `https://gen.pollinations.ai/image/${encodeURIComponent(text)}?model=black-forest-labs/flux.1-schnell`,
        {
            headers: {
                Authorization: "Bearer sk_smfSOCPFnZbfG9mgBIgNe9atem68JIfq",
            },
            responseType: "blob",
        },
    );
    const newImageUrl = URL.createObjectURL(response.data);
    resultImg.src = newImageUrl;
    endLoading();
};
