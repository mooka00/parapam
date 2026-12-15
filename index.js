const filter1 = document.getElementById('filter1')
const filter2 = document.getElementById('filter2')
const filter3 = document.getElementById('filter3')
const Ot = document.getElementById('ot')
const Do = document.getElementById('do')
const search = document.getElementById('search')
const games = document.getElementById('games')

const gamelist = [
    { name : "gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
    { name : "Gta 6", scr : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : " сюжетка ", price: 3000, korz : false},
]






function Render() {
    games.textContent = ""
    gamelist.forEach((el) => {
        const li = document.createElement('li')
        li.className = 'game'

        const text = document.createElement('text')
        text.textContent = `${el.name} — ${el.categori} — ${el.price}`

        const images = document.createElement('img')
        images.src = el.scr
        images.width = 150
        

        li.append(images, text)

        games.append(li)
    });

    
}


filter1.addEventListener('change', () => { Render()
}); filter2.addEventListener('change', () => { Render()
}); filter3.addEventListener('change', () => { Render()
}); Ot.addEventListener('change', () => { Render()
}); Do.addEventListener('change', () => { Render()
}); search.addEventListener('change', () => { Render()
})

Render()