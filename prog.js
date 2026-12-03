
const games = 
[
    {                                                        //1
        name: "Balatro",
        price: 20,
        genre: ["strategy", "indie", "roguelike", "deck-builder", "card game", "single player"],
        image: "img/Balatro.webp",
        stock: 45,
        description: "A poker-themed roguelike deck-building game focused on playing illegal poker hands and acquiring game-changing jokers."
    },

    {                                                        //2
        name: "City Skylines",
        price: 50,
        genre: ["strategy", "simulator", "city-builder", "management", "sandbox", "single player"],
        image: "img/City Skylines.jpg",
        stock: 12,
        description: "A comprehensive city-building simulator where players design, manage, and expand road networks, zones, and public services."
    },

    {                                                        //3
        name: "Lethal Company",
        price: 20,
        genre: ["horror", "indie", "co-op", "multiplayer", "survival", "first-person"],
        image: "img/Lethal Company.webp",
        stock: 85,
        description: "A co-op horror game where players scavenge industrial scrap moons while evading terrifying monsters to meet a corporate quota."
    },

    {                                                         //4
        name: "Phasmophobia",
        price: 30,
        genre: ["puzzle", "indie", "tactical", "horror", "co-op", "multiplayer", "first-person"],
        image: "img/Phas.webp",
        stock: 30,
        description: "A psychological ghost-hunting co-op game where investigators use specialized equipment to identify paranormal entities."
    },

    {                                                        //5
        name: "Microsoft Flight Simulator",
        price: 180,
        genre: ["simulator", "aviation", "open world", "single player", "multiplayer"],
        image: "img/Mflightsim.webp",
        stock: 5,
        description: "An ultra-realistic flight simulation game featuring a globally scaled map powered by real satellite imagery and weather data."
    },

    {                                                        //6
        name: "DOTA 2",
        price: 0,
        genre: ["strategy", "multiplayer", "moba", "action", "tactical", "competitive"],
        image: "img/dota2.jpg",
        stock: 500,
        description: "A classic multiplayer online battle arena (MOBA) game where two teams of five compete to destroy the opposing base's Ancient."
    },

    {                                                        //7
        name: "CSGO",
        price: 0,
        genre: ["strategy", "multiplayer", "shooter", "fps", "tactical", "action", "competitive"],
        image: "img/csgo.avif",
        stock: 450,
        description: "A tactical multiplayer first-person shooter pitting teams of terrorists and counter-terrorists against each other in objective-based rounds."
    },

    {                                                        //8
        name: "Dead by Daylight",
        price: 7.99,
        genre: ["survival", "horror", "action", "multiplayer", "asymmetrical", "stealth"],
        image: "img/dbd.jpeg",
        stock: 25,
        description: "An asymmetrical multiplayer survival horror game where one ruthless killer hunts down four survivors trying to escape."
    },

    {                                                        //9
        name: "Red Dead Redemption 2",
        price: 60,
        genre: ["action", "adventure", "open world", "western", "shooter", "story-driven", "single player", "multiplayer"],
        image: "img/reddead.jpg",
        stock: 18,
        description: "An epic open-world Western adventure following outlaw Arthur Morgan and the Van der Linde gang at the dawn of the modern age."
    },

    {                                                        //10
        name: "HELLDIVERS",
        price: 35,
        genre: ["co-op shooter", "shooter", "action", "multiplayer", "co-op", "sci-fi", "tactical"],
        image: "img/helldiver.jpg",
        stock: 40,
        description: "A chaotic co-op shooter focused on fighting galactic alien threats across hostile planets with heavy firepower."
    },

    {                                                        //11
        name: "Stardew Valley",
        price: 15,
        genre: ["strategy", "indie", "adventure", "simulator", "rpg", "farming sim", "co-op", "single player"],
        image: "img/stardew.jpg",
        stock: 60,
        description: "A relaxing farming life sim where players cultivate land, raise animals, fish, mine, and befriend local villagers."
    },

    {                                                        //12
        name: "Overwatch",
        price: 0,
        genre: ["shooter", "fps", "multiplayer", "hero shooter", "action", "competitive"],
        image: "img/ow2.webp",
        stock: 300,
        description: "A vibrant hero-based team shooter featuring diverse characters with unique roles and abilities."
    },

    {                                                        //13
        name: "Maple Story 2",
        price: 0,
        genre: ["mmorpg", "rpg", "multiplayer", "adventure", "sandbox", "fantasy"],
        image: "img/maplestory.png",
        stock: 150,
        description: "A 3D block-based MMORPG offering social gameplay, custom housing, exploration, and dungeon crawling."
    },

    {                                                        //14
        name: "Cyberpunk 2077",
        price: 60,
        genre: ["open world", "action", "rpg", "fps", "shooter", "sci-fi", "story-driven", "single player"],
        image: "img/cyberp.jpg_large",
        stock: 22,
        description: "An open-world action RPG set in a dystopian futuristic metropolis centering on a mercenary tangled up in a cybernetic conspiracy."
    },

    {                                                        //15
        name: "The Elder Scrolls",
        price: 30,
        genre: ["rpg", "fantasy", "open world", "action", "adventure", "single player"],
        image: "img/elderR.webp",
        stock: 35,
        description: "A grand fantasy role-playing franchise known for massive open worlds, deep lore, and absolute character freedom."
    },

    {                                                        //16
        name: "Baldur's Gate 3",
        price: 60,
        genre: ["rpg", "strategy", "fantasy", "turn-based", "tactical", "adventure", "story-driven", "co-op", "single player"],
        image: "img/bald.jpg",
        stock: 50,
        description: "A critically acclaimed story-driven Dungeons & Dragons RPG featuring tactical turn-based combat and immense narrative choice."
    },

    {                                                        //17
        name: "Forza Horizon 6",
        price: 70,
        genre: ["racing", "multiplayer", "open world", "sports", "arcade", "single player"],
        image: "img/forza.jpg",
        stock: 14,
        description: "An open-world arcade racing game focused on high-speed exploration, dynamic weather, and diverse car collections."
    },

    {                                                        //18
        name: "NBA 2k26",
        price: 40,
        genre: ["single player", "multiplayer", "co-op", "sports", "simulator", "basketball", "competitive"],
        image: "img/nba2k26.jpg",
        stock: 28,
        description: "A premier basketball simulation game featuring realistic player mechanics, career modes, and online league competitions."
    },

    {                                                        //19
        name: "Unturned",
        price: 5,
        genre: ["survival", "multiplayer", "sandbox", "open world", "zombie", "action", "indie", "shooter"],
        image: "img/unturned.png",
        stock: 200,
        description: "A sandbox zombie survival game where players scavenge supplies, build bases, and cooperate or fight in open multiplayer servers."
    },

    {                                                        //20
        name: "No Man's Sky",
        price: 60,
        genre: ["open world", "single player", "multiplayer", "sci-fi", "survival", "exploration", "sandbox", "adventure"],
        image: "img/noman.jpg",
        stock: 24,
        description: "A sci-fi exploration game set in a procedurally generated universe featuring space combat, planetary base-building, and discovery."
    }
];




discountCodes = [
    {
        code:"ACTION1010",
        discount: .85,
    },
    {
        code: "CHRISTMAZZ",
        discount: .70,
    },
    {
        code:"neegy",
        discount: .2,
    },
    {
        code: "hemmyboy",
        discount: .8,
    },
    {
        code:"ANDYWENGSUCKS",
        discount:2
    }
]

const genres = [
  "strategy",
  "indie",
  "simulator",
  "horror",
  "shooter",
  "rpg",
  "open world",
  "survival",
  "sports",
  "multiplayer",
  "roguelike",
  "deck-builder",
  "card game",
  "single player",
  "city-builder",
  "management",
  "sandbox",
  "co-op",
  "first-person",
  "puzzle",
  "tactical",
  "aviation",
  "moba",
  "action",
  "competitive",
  "fps",
  "asymmetrical",
  "stealth",
  "adventure",
  "western",
  "story-driven",
  "co-op shooter",
  "sci-fi",
  "farming sim",
  "hero shooter",
  "mmorpg",
  "fantasy",
  "turn-based",
  "racing",
  "arcade",
  "basketball",
  "zombie",
  "exploration"
];

const Usercart = {}
let total = 0
const htmltotal = document.querySelector(".total")




function rbg(thing){

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    thing.style.borderColor = `rgb(${r}, ${g}, ${b})`;
}


function coupon(inputcode){
    let discount = 1
    let diddy = discountCodes.length;
    discountCodes.forEach((workcode) =>{
        
        if(workcode.code == inputcode){
            discount = workcode.discount
        }
        else{
            diddy -= 1;
        }
    }
)
    if(diddy != 0){
     return discount;
    }
    else{ return false}
}


function calctotal(carttotal){
    let cart = Object.keys(Usercart)
    let total = carttotal;
    cart.forEach((key) =>{
        total += Usercart[key].price * Usercart[key].stock
    })

    htmltotal.querySelector('p').textContent = `$${total}`
    return total
}
function inject(item,ind){
    const container = document.querySelector(".container");
    container.insertAdjacentHTML("beforeend",
    `<div class = "card" data-item = ${ind} data-genre = ${item.genre}>
           <h1>${item.name}</h1>
           <img  class = "card-img" src="${item.image}" alt="${item.name}">
           <div class ="carddesc">${item.description} </div>
           <p class= "card.stocky">STOCK = ${item.stock}</p>
           <p>${item.price}$</p>
           <button class = "cBTN">Add to Cart</button>
    </div>`
    
    );
}



function addtocart(item, index){
    const stock = document.querySelector(`[data-item = "${index}"]`)

    if(games[index].stock>0){
    if(Usercart[item.name]){
        Usercart[item.name].stock ++;
        games[index].stock --;
    stock.querySelector('p').textContent =`STOCK = ${games[index].stock}`
    }
    else{
        Usercart[item.name] = {...item};
        Usercart[item.name].stock = 1;
        games[index].stock --;
        stock.querySelector('p').textContent =`STOCK = ${games[index].stock}`
    }
}

}

function removefromcart(index, gameName){
    let gameind = 0;
    const stock1 = document.querySelector(`[data-item = "${index}c"]`)
    const actstock = document.querySelector(`[data-item = "${index}"]`)
    console.log(Usercart)
    games.forEach((game, i) => {
        if(game.name === gameName){
            gameind = i;
        }
    
    });
        if(Usercart[gameName].stock > 1){
        Usercart[gameName].stock --;
        games[gameind].stock ++;
        stock1.querySelector('p').textContent =`STOCK = ${Usercart[gameName].stock}`
        actstock.querySelector('p').textContent = `STOCK = ${games[gameind].stock}`
            
        }
        else if(Usercart[gameName].stock === 1){
                Usercart[gameName].stock --;
                games[gameind].stock ++;
                stock1.remove()
                delete Usercart[gameName]
                actstock.querySelector('p').textContent =  `STOCK = ${games[gameind].stock}`
                
        }
    calctotal(total);

}
function filterbymoney(gamelist, maxprice){
    for(let i = 0 ; i <gamelist.length; i++)
        {
            if(gamelist[i].price <= maxprice)
                console.log(gamelist[i].name);

        }
}  
function cartinject(dataa){
    const cartcontainer = document.querySelector(".cartcontainer");
    
    let x = Object.keys(Usercart).some(key => Usercart[key].name === games[dataa].name);
    console.log(x);
    
        if(x && Usercart[games[dataa].name].stock == 1){
            cartcontainer.insertAdjacentHTML("beforeend",
                `<div class = "cartcard" data-item = ${dataa}c>
                    <h1>${games[dataa].name}</h1>
                    <img  class = "card-img" src="${games[dataa].image}" alt="${games[dataa].name}">
                    <p class= "card.stocky">STOCK = 1</p>
                    <p>${games[dataa].price}$</p>
                    <button class = "RBTN">Remove from Cart</button>
                </div>`         );
                const removefromcartbuttons = document.querySelectorAll(".RBTN");
                removefromcartbuttons.forEach((button) => button.addEventListener("click", function(event){
                let Rdata = event.target.closest(".cartcard").getAttribute("data-item").replace("c", "");
                let Rdataname = event.target.closest(".cartcard").querySelector("h1").textContent;
                removefromcart(Rdata,Rdataname);
        }
)
    )
            }
        else{
            let cardstock = document.querySelector(`[data-item = "${dataa}c"]` )
            cardstock.querySelector('p').textContent =`STOCK = ${Usercart[games[dataa].name].stock}`
        }
        calctotal(total);
}   

function filterbygenre(x){
    cardss = document.querySelectorAll(".card");
    for(const i of cardss){
        i.style.display = "flex";
    }
    for(let i = 0; i < games.length; i++){
        card = document.querySelector(`[data-item = "${i}"]`)
        let list = card.getAttribute("data-genre").split(",")
        if(!(list.includes(x.value))){
            card.style.display = "none"

        }
        if(x.value === ""){
            card.style.display = "flex";
        }
    }
}
 
function genrepush(x){
    const options = document.querySelector(".goptions")
        options.insertAdjacentHTML("beforeend", `<p> ${x} </p>` )
    }

function buy(){
    Usercart.forEach((game) => {
        delete game
    })
}

for(let i = 0; i<games.length;i++){
    
    inject(games[i],i);
}
for(const i of genres){
    genrepush(i);
}


const addtocartbuttons = document.querySelectorAll(".cBTN");
        addtocartbuttons.forEach((button) => button.addEventListener("click", function(event){
        let data = event.target.closest(".card").getAttribute("data-item");
        console.log(data);
        addtocart(games[data], data);
        cartinject(data);
        
    }
    )
)   

document.querySelector(".filter").addEventListener("submit", function (event) {
    event.preventDefault();
    let x = document.querySelector("#genreSearch");
    filterbygenre(x);
    console.log(x.value);
    x.value = ""
    console.log(games[17].genre.includes(x));
    
 });
document.querySelector(".coupon").addEventListener("submit", function(event){
    event.preventDefault();
    valids = document.querySelector(".valid");
    valids.style.display = "none";
    let x = document.querySelector("#couponcode");
    if(coupon(x.value) === false){
        console.log("sus");
        valids.style.display = "flex";
    }
    else{
        totals = calctotal(total) * coupon(x.value);
        console.log(totals);
        htmltotal.querySelector('p').textContent = `$${totals}`

    }
})