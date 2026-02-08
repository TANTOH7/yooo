const citations = [
    "La seule facon de faire un bon travail est d aimer ce que vous faites.",
    "hbd to you "
];

function generer() {
    const texte = document.getElementById("citation");
    texte.classList.remove("animation-active");
    void texte.offsetWidth;
    const hasard = Math.floor(Math.random() * citations.length);
    document.body.style.backgroundColor = "hsl(" + Math.random() * 360 + ", 70%, 80%)";
    texte.innerText = citations[hasard];
    texte.classList.add("animation-active");
}