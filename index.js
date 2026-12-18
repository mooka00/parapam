const filter1 = document.getElementById('filter1')
const filter2 = document.getElementById('filter2')
const filter3 = document.getElementById('filter3')
const Ot = document.getElementById('ot')
const Do = document.getElementById('do')
const search = document.getElementById('search')
const games = document.getElementById('games')
const korz = document.getElementById('korz')

const gamelist = [
    { name : "gta 6", src : "https://avatars.mds.yandex.net/i?id=2ce5b1be6fbe8acfeebee493fc457ab0_l-7086169-images-thumbs&n=13", categori : "Cюжетка", price: 8000, korz : false},
    { name : "Dead Cells", src : "https://avatars.mds.yandex.net/i?id=4fc5fc16713131bdcb11f10470fcc904_l-5221784-images-thumbs&n=13", categori : "Платформер", price: 700, korz : false},
    { name : "Detroit", src : "https://avatars.mds.yandex.net/i?id=558b1b29fecb169ee5ba52fe3488576d1dd2f2fc-5236397-images-thumbs&n=13", categori : "Cюжетка", price: 3000, korz : false},
    { name : "Factorio", src : "https://avatars.mds.yandex.net/i?id=40cf8afb39d75f7d2a120429e96f5099269de8d3-5170695-images-thumbs&n=13", categori : "Cимулятор", price: 1200, korz : false},
    { name : "War thunder", src : "https://avatars.mds.yandex.net/i?id=2d978660b9d42ca78242270254af3bad3d175667-5686671-images-thumbs&n=13", categori : "Cимулятор", price: 0, korz : false},
    { name : "Hades", src : "https://avatars.mds.yandex.net/get-mpic/5098271/2a00000195f29eee72ef0885c60f757e1076/orig", categori : "Платформер", price: 900, korz : false},
    { name : "Hollow Knight", src : "https://avatars.mds.yandex.net/i?id=8c95c24e443dbce4f8db975e2af224e6_l-12649328-images-thumbs&n=13", categori : "Платформер", price: 600, korz : false},
    { name : "Cyberpunk 2077", src : "https://avatars.mds.yandex.net/i?id=c56f33481304e45f10c658ac702e4c03c58eae21-5233330-images-thumbs&n=13", categori : "Cюжетка", price: 2500, korz : false},
    { name : "Stardew Valley", src : "https://avatars.mds.yandex.net/i?id=32c57744725055b9ac29487b408411ddbb4855d2-4889074-images-thumbs&n=13", categori : "Cимулятор", price: 450, korz : false},
    { name : "Terraria", src : "https://avatars.mds.yandex.net/i?id=fb1d167f8e6462a7170e63bce2ea7e972a6a7b6f-10640382-images-thumbs&n=13", categori : "Платформер", price: 400, korz : false},
    { name : "Elden Ring", src : "https://avatars.mds.yandex.net/i?id=cecce4af21f4c2b05e6a8fb3f60ad28e0a32fdf8-5092559-images-thumbs&n=13", categori : "Cюжетка", price: 4000, korz : false},
    { name : "Minecraft", src : "https://avatars.mds.yandex.net/i?id=1648656d1ff9b33249e6bd328efeb74ffe612126-10105039-images-thumbs&n=13", categori : "Cимулятор", price: 2000, korz : false}
]






function Render() {
    games.textContent = ""
    korz.textContent = ""
    gamelist.forEach((el) => {
        if (el.price > Do.value && Do.value != 0){return}
        if (el.price < Ot.value && Ot.value != 0){return}
        if (!filter1.checked){if (el.categori === "Платформер"){return}}
        if (!filter2.checked){if (el.categori === "Cюжетка"){return}}
        if (!filter3.checked){if (el.categori === "Cимулятор"){return}}

        const li = document.createElement('li')
        li.className = 'game'


        const data = document.createElement('data')
        data.textContent = `${el.name} - ${el.categori} - ${el.price}`

        const images = document.createElement('img')
        images.src = el.src
        images.width = 200
        images.height = 100
        
        
        li.append(images, data)
        if (el.korz) {
            korz.append(li)
        } else{
            games.append(li)
        }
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