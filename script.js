let form = document.querySelector("form");
let input = document.querySelectorAll("input");
let main = document.querySelector("main");

form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    let view1 = document.createElement("section");
    view1.classList.add("view1");

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.setAttribute("src", input[0].value);

    let h2 = document.createElement("h2");
    h2.textContent = input[1].value;
    let h5 = document.createElement("h5");
    h5.textContent = input[2].value;
    let p1 = document.createElement("p");
    p1.textContent = input[3].value;
    let p2 = document.createElement("p");
    p2.textContent = input[4].value;

    profile.appendChild(img);
    card.appendChild(profile);
    view1.appendChild(card);

    card.appendChild(h2);
    card.appendChild(h5);
    card.appendChild(p1);
    card.appendChild(p2);

    main.appendChild(view1);

    input.forEach(function (inp) {
        if (inp.type !== "submit") {

            inp.value = "";
        }
    });
});

