// Variabelen
let level = 1;
let gekozenPokemon = '';
let exp = 0;
const maxExp = 100;
let rareCandy = 0;
let vijandHP = 100;
let jouwHP = 100;
let hpInterval;

// Variabelen voor de namen van de middel en laatste evoluties
const middelEvoluties = ['charmeleon', 'ivysaur', 'wartortle'];
const laatsteEvoluties = ['charizard', 'venusaur', 'blastoise'];

// Function voor het verwisselen van schermen
function wisselScherm(idVanNieuwScherm) {

  // Verberg alle schermen die niet zichtbaar moeten zijn
  // querySelectorAll selecteerd alles met class 'scherm'
  // Schermen zonder class 'actief' zijn niet zichtbaar doordat deze display:none in CSS heeft
  document.querySelectorAll('.scherm').forEach(scherm => {
    scherm.classList.remove('actief');
  });

  // Toont alleen het scherm dat zichtbaar moet zijn door middel van het toevoegen van class 'actief'
  document.getElementById(idVanNieuwScherm).classList.add('actief');
}

// Function om melding te laten zien
function toonMelding(tekst) {
  const meldingDiv = document.getElementById('melding');
  const meldingTekst = document.getElementById('meldingTekst');

  meldingTekst.textContent = tekst;
  meldingDiv.style.display = 'block';

  // De melding verdwijnt hierdoor na 2 seconden
  setTimeout(() => {
    meldingDiv.style.display = 'none';
  }, 2000);
}

// Pokémon namen
const pokemonNamen = {
  bulbasaur: 'Bulbasaur',
  ivysaur: 'Ivysaur',
  venusaur: 'Venusaur',
  charmander: 'Charmander',
  charmeleon: 'Charmeleon',
  charizard: 'Charizard',
  squirtle: 'Squirtle',
  wartortle: 'Wartortle',
  blastoise: 'Blastoise'
};

function bepaalNaam(naam) {
  return pokemonNamen[naam];
}

// Function om naam van je gekozen Pokémon weer te geven
function kiesPokemon(pokemonNaam) {
  gekozenPokemon = pokemonNaam;

  document.querySelector('#pokemonNaam').textContent = bepaalNaam(pokemonNaam);
  const img = document.createElement('img');

  // Door `` en $ te gebruiken kan ik de variabelen als het waren omzetten in tekst
  img.src = `images/${pokemonNaam}.png`;
  img.alt = pokemonNaam;

  if (middelEvoluties.includes(pokemonNaam)) {
    img.classList.add('middel');
  }

  if (laatsteEvoluties.includes(pokemonNaam)) {
    img.classList.add('groot');
  }

  const pokemonDiv = document.querySelector('#pokemon');
  pokemonDiv.textContent = '';
  pokemonDiv.appendChild(img);

  speelCry(pokemonNaam);

  wisselScherm('homeScherm');
}


// Function om EXP te verhogen of melding te geven als de snoepjes opzijn. 
function voerPokemon() {
  if (rareCandy <= 0) {
    toonMelding("Je hebt geen Rare Candy meer! Vecht om meer te verdienen.");
    return;
  }

  if (exp < maxExp) {
    rareCandy -= 1;
    updateRareCandy();

    exp += 25;
    if (exp >= maxExp) {
      level += 1;
      exp = 0;
      document.querySelector('#levelNummer').textContent = level;

      // Evolutie starten op level 5 en 15
      // De if met de && zorgt dat startEvolutie pas word uitgevoerd als de Pokémon level 5 of 15 word EN een evolutie op de lijst heeft staan
      if ((level === 5 || level === 15) && evoluties[gekozenPokemon]) {
        startEvolutie();
        return;
      }
    }

    // Updaten van de exp bar
    const bar = document.querySelector('#expBar');
    bar.style.width = (exp / maxExp) * 100 + '%';
    document.querySelector('#expPunten').textContent = exp;
  }
}

// EventListener voor het kiezen van je Pokémon

document.querySelector('#keusBulbasaur').addEventListener('click', () => {
  kiesPokemon('bulbasaur');
});

document.querySelector('#keusCharmander').addEventListener('click', () => {
  kiesPokemon('charmander');
});

document.querySelector('#keusSquirtle').addEventListener('click', () => {
  kiesPokemon('squirtle');
});

// EventListener voor het voeren van je Pokémon door de knop te klikken
document.querySelector('#voerKnop').addEventListener('click', voerPokemon);

// EventListener voor het gevecht te starten door de knop te klikken
document.querySelector('#vechtKnop').addEventListener('click', () => {
  toonVechtScherm();
});

// Evoluties lijst
const evoluties = {
  charmander: { naam: 'Charmeleon', afbeelding: 'charmeleon.png' },
  bulbasaur: { naam: 'Ivysaur', afbeelding: 'ivysaur.png' },
  squirtle: { naam: 'Wartortle', afbeelding: 'wartortle.png' },
  charmeleon: { naam: 'Charizard', afbeelding: 'charizard.png' },
  ivysaur: { naam: 'Venusaur', afbeelding: 'venusaur.png' },
  wartortle: { naam: 'Blastoise', afbeelding: 'blastoise.png' }
};


// Function om de evolutie te starten. De afbeelding en naam van de geevolueerde Pokémon worden weergegeven.
function startEvolutie() {
  const evolutie = evoluties[gekozenPokemon];
  document.querySelector('#evolutieAfbeelding').src = `images/${evolutie.afbeelding}`;
  document.querySelector('#evolutieNaam').textContent = `Je ${bepaalNaam(gekozenPokemon)} word ${evolutie.naam}!`;
  document.querySelector('#pokemonNaam').textContent = evolutie.naam;

  wisselScherm('evolutieScherm');

  speelEvolutie()

  setTimeout(() => {
    // De toLowerCase zorgt dat de afbeeldingen gevonden kunnen worden omdat deze bestandsnamen zonder hoofdletters zijn
    gekozenPokemon = evolutie.naam.toLowerCase();
    kiesPokemon(gekozenPokemon);
  }, 3000);
}

// Audio afspelen functies
function speelCry(pokemonNaam) {
  const audio = new Audio(`audio/${pokemonNaam}.mp3`);
  audio.play();
}

function speelEvolutie() {
  const audio = new Audio(`audio/pokemonevolve.mp3`);
  audio.play();
}

// Functies in het vecht scherm
function toonVechtScherm() {

  // Levens van vijand en jouw Pokémon
  vijandHP = 100;
  jouwHP = 100;

  // Geeft afbeelding, naam en healthbar van jouw gekozen Pokémon weer
  document.querySelector('#jouwPokemon').src = `images/${gekozenPokemon}.png`;
  document.querySelector('#jouwPokemon').alt = gekozenPokemon;
  document.querySelector('#hpBar').style.width = jouwHP + '%';

  // Random Pokémon als tegenstander elk gevecht
  // Math.floor zorgt dat het getal naar beneden word afgerond
  // Math.random zogt dat er een random getal tussen het aantal vijanden word gekozen
  const vijanden = ['rattata', 'pidgey', 'pikachu'];
  const random = vijanden[Math.floor(Math.random() * vijanden.length)];

  // Geeft afbeelding, naam en healthbar van vijand Pokémon weer
  document.querySelector('#vijandPokemon').src = `images/${random}.png`;
  document.querySelector('#vijandPokemon').alt = random;
  document.querySelector('#vijandHpBar').style.width = vijandHP + '%';

  wisselScherm('vechtScherm');

  // Het interval zorgt dat er elke seconden 10 hp van mijn Pokémon word afgehaald
  hpInterval = setInterval(() => {
    jouwHP -= 10;
    if (jouwHP < 0) jouwHP = 0;
    document.querySelector('#hpBar').style.width = jouwHP + '%';

    // Als je Pokémon geen levens meer heeft krijg je een melding dat je hebt verloren
    if (jouwHP === 0) {
      // Zorgt dat de levens niet meer dalen elke seconden
      clearInterval(hpInterval);
      
      // De timeout gebeurt maar eenmalig en niet elke 2 seconden als bij een interval
      toonMelding('Je hebt verloren :(');
      setTimeout(() => {
        wisselScherm('homeScherm');
    }, 2000); 
    }
  }, 1000);
}

// Rare Candy aantal updaten
function updateRareCandy() {
  document.querySelector('#rareCandyAantal').textContent = `Rare Candy: ${rareCandy}`;
}

// Eventlistener voor het aanvallen van de vijand
document.querySelector('#aanvalKnop').addEventListener('click', () => {
  vijandHP -= 5;
  if (vijandHP < 0) vijandHP = 0;

  document.querySelector('#vijandHpBar').style.width = vijandHP + '%';

  // Melding ontvangen bij een overwinning en er worden 10 snoepjes toegevoegd
  if (vijandHP === 0) {
    clearInterval(hpInterval);

    toonMelding('Je hebt de vijand verslagen! :)');
    setTimeout(() => {
        wisselScherm('homeScherm');
    }, 2000);

    rareCandy += 10;
    updateRareCandy();
  }
});

