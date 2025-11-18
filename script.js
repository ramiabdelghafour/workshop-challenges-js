
// 1-Afficher tous les noms dans la console.
const showAllNames = () => personnes.forEach(p => console.log(`${p.nom}`));

showAllNames()

// Utilisant map()
function showAllNames() {
        personnes.map(p => console.log(p.nom))
}

// 2-Afficher uniquement les nationalités (sans doublons).
const showUniqueNationalities = () => {
    const uniques = new Set();
    personnes.forEach(p => {
        uniques.add(p.nationalite); 
    });
    uniques.forEach(u => console.log(u));
}
showUniqueNationalities();


// 3-Compter combien de personnes sont Marocaines et loguer le résultat.
const countMoroccan = () => {
    let count = 0;
    personnes.forEach(p => {
        if(p.nationalite === 'Marocaine'){
            count++;
        }
    });
    console.log(`Il y a ${count} de personnes`);
}

countMoroccan();


// 4-Créer un bouton qui supprime toutes les cartes des Tunisiennes.
const deleteBtn = document.createElement('button');

deleteBtn.innerHTML = 'delete';

document.body.appendChild(deleteBtn);

function removeTunisians() {
  const cards = document.querySelectorAll(".card");

  for (let i = personnes.length - 1; i >= 0; i--) {
    if (personnes[i].nationalite === "Tunisienne") {
      cards[i].remove();        
    }
  }
}

deleteBtn.addEventListener('click', removeTunisians)


// 5-Créer un bouton qui colore en vert toutes les cartes des Marocains.
const Btn = document.createElement('button');
Btn.innerHTML = 'color';
document.body.appendChild(Btn);

const highlightMoroccan = () => {
    const cards = document.querySelectorAll('.card');
    
    for(let i = personnes.length - 1; i >= 0; i--){
        if(personnes[i].nationalite === 'Marocaine'){
            cards[i].style.backgroundColor = 'green';
        }
    }
}

Btn.addEventListener('click' , highlightMoroccan)


// 6-Créer un bouton qui trie les cartes par nom et logue l’ordre dans la console.
const Btn = document.createElement('button');
Btn.innerHTML = 'sort';
document.body.appendChild(Btn);

const sortByName = () => {
    personnes.sort((a, b) => a.nom.localeCompare(b.nom));//sort for sting alphabique
    personnes.forEach(p => console.log(p.nom + '' + p.prenom));
    
    const container = document.getElementById('cards-container');
    container.innerHTML = '';
    
    personnes.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-info">
            <h3>${p.nom} ${p.prenom}</h3>
            </div>
            `;
        container.appendChild(card);
    })
}

Btn.addEventListener('click' , sortByName)


// 7-Créer un bouton qui filtre les Marocains seulement et logue leurs noms.
const Btn = document.createElement('button');
Btn.innerHTML = 'filter les marocain';
document.body.appendChild(Btn);

const filterMoroccan = () => {
    const container = document.getElementById('cards-container');
    container.innerHTML = '';
    personnes.forEach(p =>{
        if(p.nationalite === 'Marocaine'){
            console.log(p.nom + '' + p.prenom);
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
            <div class="card-info">
                <h3>${p.nom} ${p.prenom}</h3>
            </div>
            `;
            container.appendChild(card);
        }
    })
}
Btn.addEventListener('click' , filterMoroccan)

// 8-Afficher dans la console toutes les personnes dont le prénom commence par "A".
const showNamesStartingWithA = () => {
    personnes.forEach(p => {
        if(p.prenom.startsWith("A")){
            console.log(p); //show the object
        }else {
            console.log('il n y a aucune personne a prenom commence avec a');
        }
    })
}
showNamesStartingWithA()


// 9-Créer un champ de recherche qui logue les cartes correspondant au texte saisi.
const input = document.createElement("input");
input.id = "search";
document.body.appendChild(input);

const btn = document.createElement("button");
btn.id = "searchBtn";
btn.innerText = "submit";
document.body.appendChild(btn);

function searchCards(text) {
	const search = text.toLowerCase();
	const cards = document.querySelectorAll(".card");
	let found = false;
	
	personnes.forEach(p => {
	    const fullName = (p.nom + " " + p.prenom).toLowerCase();
	
	    if (fullName.includes(search)) {
			console.log(fullName);
			found = true;
	    }
  });
	if (!found) {
	console.log("il n'y a aucun");
	}
}

btn.addEventListener("click", () => {
  searchCards(input.value);
});


// 10-Créer un bouton qui affiche le nombre de cartes visibles dans la console.
const Btn = document.createElement('button');
Btn.innerHTML = 'count';
document.body.appendChild(Btn);

function countVisibleCards() {
  const cards = document.querySelectorAll(".card");
  let count = 0;
    cards.forEach(card => {
	    if (card.style.display !== "none") {
		    count++;
    }
     })

  console.log("Nombre de carte:", count);
}
Btn.addEventListener('click' , countVisibleCards)


// 13-Calculer la moyenne d’âge des personnes et afficher le résultat dans la console.
function averageAge() {
  const today = new Date();
  let total = 0;

  personnes.forEach(p => {
    const birthday = new Date(p.date);
    const age = today.getFullYear() - birthday.getFullYear();
    total += age;
  });

  const avg = total / personnes.length;
  console.log("Moyenne:", avg.toFixed(2));
}

// 14-Créer un select/dropdown pour filtrer par nationalité et afficher les résultats dans la console.
const select = document.createElement('select');

document.body.appendChild(select);

['Marocaine','Tunisienne','Algérienne','Française'].forEach(o => {
    const option = document.createElement('option');
    option.value = o;
    option.textContent = o;
    select.appendChild(option);
})

const filterByNationality = (nationality) => {
    personnes.forEach(p => {
        if(p.nationalite === nationality){
            console.log(`${p.nom} ${p.prenom}`);
        }
    })
}

select.addEventListener('change', () =>{
         filterByNationality(select.value);
})

// 15-Permettre d’éditer le nom et prénom des cartes via un prompt ou champ inline et loguer la 

const Btn = document.createElement('button');
Btn.innerHTML = 'change';
document.body.appendChild(Btn);

Btn.addEventListener('click', () => {
    const cardId = prompt('enter id of card');
    editName(cardId);
})

const editName = (cardId) => {
    const card = document.querySelectorAll('.card');
    const newNom = prompt("nouveau nom:");
    personnes[cardId].nom = newNom;

    const newPrenom = prompt("nouveau prenom: ");
    personnes[cardId].prenom = newPrenom;

    card[cardId].querySelector('h3').innerHTML = newNom + " " + newPrenom;
    console.log(`${newNom} ${newPrenom}`);
}

console.log(personnes)