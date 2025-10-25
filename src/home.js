// src/home.js
import heroImgSrc from "../public/hero_image.png";

export function onHomeBtnClick() {
    let contentDiv = document.querySelector("#content");
    // hero section
    const heroDiv = document.createElement("div");
    heroDiv.className = "hero";
    const heroLeftDiv = document.createElement("div");
    heroLeftDiv.className = "hero-left"
    const heroRightDiv = document.createElement("div");
    heroRightDiv.classList.add("hero-right", "reveal");
    heroDiv.append(heroLeftDiv, heroRightDiv);

    const heroHeadingOne = document.createElement("h1");
    heroHeadingOne.textContent = "Iron & Fire Grill";
    const heroHr = document.createElement("hr");
    const heroHeadingThree = document.createElement("h3");
    heroHeadingThree.textContent = "Afro-Caribbean flavor. Serious protein.";
    const heroParagraph = document.createElement("p");
    heroParagraph.textContent = "We char-grill marinated meats, fish, and veg over live flame, then plate them with vibrant sides like rice & peas, plantain, and citrus slaw.Macros without the monotony, spice that hits, portions that satisfy.";
    const heroBtn = document.createElement("button");
    heroBtn.textContent = "Order for pickup →";
    heroLeftDiv.append(heroHeadingOne, heroHr, heroHeadingThree, heroParagraph, heroBtn);

    const heroImg = document.createElement("img");
    heroImg.src = heroImgSrc;
    heroImg.alt = "Cast-iron grill with jerk-marinated chicken thighs flaming over charcoal, side bowls of rice & peas and fried plantain.";
    heroRightDiv.append(heroImg);

    // highlights section
    const highlightsDiv = document.createElement("div");
    const highlightsHeadingOne = document.createElement("h1");
    const highlightCardsDiv = document.createElement("div");
    const cardOneDiv = document.createElement("div");
    const cardTwoDiv = document.createElement("div");
    const cardThreeDiv = document.createElement("div");
    const cardOneImg = document.createElement("img");
    const cardTwoImg = document.createElement("img");
    const cardThreeImg = document.createElement("img");
    const cardOneParagraph = document.createElement("p");
    const cardTwoParagraph = document.createElement("p");
    const cardThreeParagraph = document.createElement("p");

    // Daily Board section
    const dailyBoardDiv = document.createElement("div");
    const chalkboardDiv = document.createElement("div");
    const chalkIconsDiv = document.createElement("div");
    const chalkIconOneImg = document.createElement("img");
    const chalkIconTwoImg = document.createElement("img");
    const chalkIconThreeImg = document.createElement("img");
    const chalkIconFourImg = document.createElement("img");
    const chalkboardHeadingTwo = document.createElement("h2");
    const specialsUl = document.createElement("ul");
    const specialOneLi = document.createElement("li");
    const specialTwoLi = document.createElement("li");
    const specialThreeLi = document.createElement("li");
    const specialOneItemSpan = document.createElement("span");
    const specialTwoItemSpan = document.createElement("span");
    const specialThreeItemSpan = document.createElement("span");
    const specialOnePriceSpan = document.createElement("span");
    const specialTwoPriceSpan = document.createElement("span");
    const specialThreePriceSpan = document.createElement("span");
    const specialNoteParagraph = document.createElement("p");


    contentDiv.append(heroDiv, highlightsDiv, dailyBoardDiv);
}
