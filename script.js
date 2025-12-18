const appData = {
    "Фрукти": {
        "class": "cat-fruits",
        "items": {
            "Яблука": {
                desc: "Яблука — це популярний і корисний фрукт, який містить багато вітамінів і мікроелементів та має безліч сортів. Вони також є основним інгредієнтом у багатьох стравах та десертах.",
                img: "images (яблуко).jpg"
            },
            "Ананас": {
                desc: "Ананас (Ananas comosus) — це тропічна рослина з їстівними плодами, яка належить до родини бромелієвих.",
                img: "images(ананас).jpg"
            },
            "Абрикос": {
                desc: "Абрикос (Prunus armeniaca) — це плодове дерево родини розових, відоме своїми соковитими помаранчевими плодами.",
                img: "images (абрикос).jpg"
            },
            "Груша": {
                desc: "Груша — це популярний солодкий фрукт, який росте на дереві роду Pyrus, що належить до родини розових (Rosaceae). Існує понад 5000 різновидів груш.",
                img: "images (груша).jpg"
            },
            "Лимон": {
                desc: "Лимон (Citrus × limon) — це популярний цитрусовий фрукт, відомий своїм кислим смаком, високим вмістом вітаміну С та широким застосуванням.",
                img: "images (лимон).jpg"
            }
        }
    },
    "Овочі": {
        "class": "cat-vegetables",
        "items": {
            "Картопля": {
                desc: "Картопля (лат. Solanum tuberosum) — це популярна трав'яниста рослина з їстівними бульбами, які є важливим продуктом харчування, багатим на крохмаль.",
                img: "kar-moloda.jpg"
            },
            "Буряк": {
                desc: "Буряк — це популярний коренеплід, який є незамінною складовою української кухні.",
                img: "buryak-scaled-1.jpg"
            },
            "Морква": {
                desc: "Морква — це популярний коренеплід, який цінується за високий вміст вітамінів та універсальність у кулінарії.",
                img: "images (морква).jpg"
            },
            "Капуста": {
                desc: "Капуста — це рід рослин родини капустяних, що налічує десятки видів, які використовуються в їжу, медицині та сільському господарстві.",
                img: "images (капуста).jpg"
            }
        }
    }
};

const treeContainer = document.getElementById('hierarchy-tree');
const detailsView = document.getElementById('details-view');

function initTree() {
    const mainUl = document.createElement('ul');

    for (const catName in appData) {
        const catLi = document.createElement('li');
        const categoryInfo = appData[catName];

        const catHeader = document.createElement('div');
        catHeader.className = `category-node ${categoryInfo.class}`;
        catHeader.innerHTML = `<i class="fas fa-chevron-right"></i> ${catName}`;
        
        const subUl = document.createElement('ul');
        subUl.className = 'hidden';

        for (const itemName in categoryInfo.items) {
            const itemLi = document.createElement('li');
            itemLi.className = 'item-node';
            itemLi.textContent = itemName;
            itemLi.onclick = () => showDetails(catName, itemName);
            subUl.appendChild(itemLi);
        }

        catHeader.onclick = () => {
            const icon = catHeader.querySelector('i');
            subUl.classList.toggle('hidden');
            icon.classList.toggle('fa-chevron-right');
            icon.classList.toggle('fa-chevron-down');
        };

        catLi.appendChild(catHeader);
        catLi.appendChild(subUl);
        mainUl.appendChild(catLi);
    }
    treeContainer.appendChild(mainUl);
}

function showDetails(catName, itemName) {
    const data = appData[catName].items[itemName];
    const accentColor = catName === "Фрукти" ? "var(--fruit-color)" : "var(--veggie-color)";

    detailsView.innerHTML = `
        <div class="info-card">
            <div class="info-card-image">
                <img src="${data.img}" alt="${itemName}">
            </div>
            <div class="info-card-content">
                <h2 style="color: ${accentColor}">${itemName}</h2>
                <p>${data.desc}</p>
            </div>
        </div>
    `;
}

initTree();