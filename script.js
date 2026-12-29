const BASE_URL = 'https://media.githubusercontent.com/media/pumpkinhead11yo-ops/oboi/main';

function mediaUrl(...segments) {
return BASE_URL + '/' + segments
.flatMap(segment => String(segment).split('/'))
.filter(Boolean)
.map(part => encodeURIComponent(part))
.join('/');
}

function titleFromFilename(filename) {
return filename
.replace(/-wallpaper\.(jpe?g|png|webp|gif)$/i, '')
.replace(/[_.]+/g, ' ')
.replace(/\b\w/g, char => char.toUpperCase());
}

function inferMobileTags(filename) {
const base = filename.toLowerCase();
const tags = ['телефон', 'мобильные'];
const keywords = {
rick: 'аниме',
morty: 'аниме',
yoda: 'фэнтези',
vader: 'фэнтези',
lightsaber: 'фэнтези',
venom: 'фэнтези',
subaru: 'авто',
toyota: 'авто',
supra: 'авто',
impreza: 'авто',
pixel: 'эстетика',
ocean: 'природа',
fruit: 'эстетика',
multiverse: 'космос'
};
Object.entries(keywords).forEach(([key, tag]) => {
if (base.includes(key) && !tags.includes(tag)) tags.push(tag);
});
return tags;
}

function inferMobileColors(filename) {
const base = filename.toLowerCase();
if (base.includes('blue') || base.includes('ocean') || base.includes('sky')) return ['blue', 'cyan'];
if (base.includes('red') || base.includes('fire') || base.includes('vader')) return ['red', 'black'];
if (base.includes('green') || base.includes('lightsaber')) return ['green', 'black'];
if (base.includes('sunset') || base.includes('drift')) return ['orange', 'purple'];
return ['purple', 'blue'];
}

const wallpapers = [
{ id: 1, src: BASE_URL + '/cute-pikachu-yellow-desktop-wallpaper-4k.jpg', tags: ['аниме', 'пикачу', 'желтый', 'милый'], colors: ['yellow', 'green'], title: 'Pikachu', type: 'static' },
{ id: 2, src: BASE_URL + '/cute-pikachu-wink-desktop-wallpaper-4k.jpg', tags: ['аниме', 'пикачу', 'милый', 'желтый'], colors: ['yellow'], title: 'Pikachu Wink' },
{ id: 3, src: BASE_URL + '/cute-pikachu-flowers-pokemon-desktop-wallpaper.jpg', tags: ['аниме', 'пикачу', 'природа', 'цветы'], colors: ['yellow', 'green'], title: 'Pikachu Flowers' },
{ id: 4, src: BASE_URL + '/cute-cat-4k-wallpaper-uhdpaper.com-674@0@j.jpg', tags: ['аниме', 'кошка', 'милый', 'животные'], colors: ['white', 'orange'], title: 'Cute Cat' },
{ id: 5, src: BASE_URL + '/anime-girl-loli-pink-hair-sky-wallpaper-8a74eedd9b0017e6d271fd7eecc7e0c5.jpg', tags: ['аниме', 'девушка', 'розовый', 'небо'], colors: ['pink', 'blue'], title: 'Anime Girl' },
{ id: 7, src: BASE_URL + '/cyberpunk-ninja-katana-sci-fi-8k-wallpaper-uhdpaper.com-618@0@j.jpg', tags: ['киберпанк', 'ниндзя', 'катана', 'sci-fi'], colors: ['blue', 'purple'], title: 'Cyberpunk Ninja' },
{ id: 8, src: BASE_URL + '/cyberpunk-girl-digital-art-mask-uhdpaper.com-4K-8.3165.jpg', tags: ['киберпанк', 'девушка', 'маска', 'арт'], colors: ['purple', 'pink'], title: 'Cyberpunk Girl' },
{ id: 9, src: BASE_URL + '/cyberpunk-pirate-flag-digital-art-4k-wallpaper-uhdpaper.com-67@1@o.jpg', tags: ['киберпанк', 'пираты', 'Флаг', 'арт'], colors: ['purple', 'red'], title: 'Cyberpunk Pirate' },
{ id: 10, src: BASE_URL + '/astronaut-uhdpaper.com-4K-4.34.jpg', tags: ['космос', 'астронавт', 'технологии'], colors: ['blue', 'white'], title: 'Astronaut' },
{ id: 11, src: BASE_URL + '/astronaut-space-33-4k.jpg', tags: ['космос', 'астронавт', 'звезды'], colors: ['blue', 'white'], title: 'Space Astronaut' },
{ id: 12, src: BASE_URL + '/ash-lake.png', tags: ['природа', 'озеро', 'пейзаж'], colors: ['green', 'blue'], title: 'Ash Lake' },
{ id: 13, src: BASE_URL + '/couple-sunset-scenery-4k-wallpaper-uhdpaper.com-234@0@k.jpg', tags: ['природа', 'закат', 'пара', 'романтика'], colors: ['orange', 'yellow'], title: 'Sunset Couple' },
{ id: 14, src: BASE_URL + '/anime-lucky-clover-girl-desktop-wallpaper.jpg', tags: ['аниме', 'девушка', 'клевер', 'удача'], colors: ['green', 'white'], title: 'Lucky Clover' },
{ id: 15, src: BASE_URL + '/adventure-time-finn-the-human-jake-the-dog-bmo-wallpaper-f910480d11aa7dfb16b738af2051069d.jpg', tags: ['аниме', 'приключения', 'время приключений', 'мульт'], colors: ['green', 'blue'], title: 'Adventure Time' },
{ id: 16, src: BASE_URL + '/balls-tree-new-year-christmas-christmas-hd-wallpaper-15a17157b4dcc6b5847b9950cb4f7f33.jpg', tags: ['праздник', 'рождество', 'елка', 'шары'], colors: ['red', 'green'], title: 'Christmas Tree' },
{ id: 17, src: BASE_URL + '/all-i-want-for-christmas-is-you-wallpaper-91456314e17dae3bdcd99ebc57ddf0ad.jpg', tags: ['праздник', 'рождество', 'музыка'], colors: ['red', 'green'], title: 'Christmas Music' },
{ id: 18, src: BASE_URL + '/aesthetic-smoke-dark-desktop-wallpaper.jpg', tags: ['эстетика', 'дым', 'темный'], colors: ['purple', 'blue'], title: 'Aesthetic Smoke' },
{ id: 19, src: BASE_URL + '/aesthetic-my-neighbor-totoro-with-umbrella-desktop-wallpaper.jpg', tags: ['аниме', 'Тоторо', 'эстетика', 'дождь'], colors: ['green', 'blue'], title: 'My Neighbor Totoro' },
{ id: 20, src: BASE_URL + '/among-us-space-background-4k-wallpaper-uhdpaper.com-923@0@f.jpg', tags: ['игры', 'among us', 'космос'], colors: ['blue', 'red'], title: 'Among Us Space' },
{ id: 21, src: BASE_URL + '/angelic-crewmate-among-us-halo-floating-desktop-wallpaper-4k.jpg', tags: ['игры', 'among us', 'ангел'], colors: ['white', 'blue'], title: 'Angelic Crewmate' },
{ id: 22, src: BASE_URL + '/anime-boy-hoodie-digital-art-4k-wallpaper-uhdpaper.com-196@1@n.jpg', tags: ['аниме', 'парень', 'худи', 'арт'], colors: ['blue', 'white'], title: 'Anime Boy Hoodie' },
{ id: 23, src: BASE_URL + '/anime-boy-chill-digital-art-4k-wallpaper-uhdpaper.com-284@0@j.jpg', tags: ['аниме', 'парень', 'чиill', 'арт'], colors: ['purple', 'blue'], title: 'Anime Boy Chill' },
{ id: 24, src: BASE_URL + '/artwork-movies-joker-heath-ledger-joaquin-phoenix-hd-wallpaper-4bb6fc7d5381ffb9c5147bf92d4c1c00.jpg', tags: ['кино', 'Джокер', 'хаос'], colors: ['purple', 'red'], title: 'Joker' },
{ id: 25, src: BASE_URL + '/anime-girl-galsses-tongue-out-4k-wallpaper-uhdpaper.com-728@3@a.jpg', tags: ['аниме', 'девушка', 'очки'], colors: ['pink', 'white'], title: 'Anime Girl Glasses' },
{ id: 26, src: BASE_URL + '/anime-girl-christmas-pink-hair-semi-realistic-wallpaper-f89ed4f0b6df540ccd55c372517f7d68.jpg', tags: ['аниме', 'девушка', 'рождество', 'розовый'], colors: ['pink', 'red'], title: 'Christmas Anime Girl' },
{ id: 27, src: BASE_URL + '/american-flag-waving-patriotic-desktop-wallpaper.jpg', tags: ['патриотизм', 'америка', 'Флаг'], colors: ['red', 'blue', 'white'], title: 'American Flag' },
{ id: 28, src: BASE_URL + '/abstract-colorful-opera-digital-art-4k-wallpaper-uhdpaper.com-423@0@f.jpg', tags: ['абстракция', 'опера', 'цветной'], colors: ['red', 'yellow', 'blue'], title: 'Abstract Opera' },
{ id: 29, src: BASE_URL + '/8k-snowman-winter-snow-wallpaper-98a20b2f89f138cb93419d4e9a4d6a2b.jpg', tags: ['зима', 'снеговик', 'снег'], colors: ['white', 'blue'], title: 'Snowman' },
{ id: 30, src: BASE_URL + '/5c1c8af585e04-wallpaper-270f02449f15df7a6fd2f481a1c13745.jpg', tags: ['авто', 'машина', 'lexus'], colors: ['blue', 'white'], title: 'Lexus Car' },
{ id: 31, src: BASE_URL + '/4k-lexus-lc-500-art-supercars-japanese-cars.jpg', tags: ['авто', 'машина', 'lexus', 'спорткар'], colors: ['white', 'red'], title: 'Lexus LC 500' },
{ id: 32, src: BASE_URL + '/123123123123.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 1' },
{ id: 33, src: BASE_URL + '/768787878.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 2' },
{ id: 34, src: BASE_URL + '/55555555.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 3' },
{ id: 35, src: BASE_URL + '/12.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 4' },
{ id: 36, src: BASE_URL + '/1.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Image 1' },
{ id: 37, src: BASE_URL + '/13660.jpg', tags: ['аниме', 'девушка'], colors: ['pink', 'white'], title: 'Anime Girl 1' },
{ id: 38, src: BASE_URL + '/466168.jpg', tags: ['аниме', 'девушка'], colors: ['pink', 'purple'], title: 'Anime Girl 2' },
{ id: 39, src: BASE_URL + '/549206.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 5' },
{ id: 40, src: BASE_URL + '/555666.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 6' },
{ id: 41, src: BASE_URL + '/594860.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 7' },
{ id: 42, src: BASE_URL + '/710940.png', tags: ['аниме', 'девушка'], colors: ['pink', 'white'], title: 'Anime Girl 3' },
{ id: 43, src: BASE_URL + '/865098.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'purple'], title: 'Art 8' },
{ id: 44, src: BASE_URL + '/902379.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 9' },
{ id: 45, src: BASE_URL + '/910923.png', tags: ['аниме', 'девушка'], colors: ['pink', 'blue'], title: 'Anime Girl 4' },
{ id: 46, src: BASE_URL + '/941956.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 10' },
{ id: 47, src: BASE_URL + '/950811.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 11' },
{ id: 48, src: BASE_URL + '/971686.jpg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 12' },
{ id: 49, src: BASE_URL + '/975999_optimized.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 13' },
{ id: 50, src: BASE_URL + '/990411.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 14' },
{ id: 51, src: BASE_URL + '/1012090.jpg', tags: ['аниме', 'девушка'], colors: ['pink', 'white'], title: 'Anime Girl 5' },
{ id: 52, src: BASE_URL + '/1033549.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'purple'], title: 'Art 15' },
{ id: 53, src: BASE_URL + '/1037695.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 16' },
{ id: 54, src: BASE_URL + '/1069099_optimized.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 17' },
{ id: 55, src: BASE_URL + '/1078661.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 18' },
{ id: 56, src: BASE_URL + '/1082090.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 19' },
{ id: 57, src: BASE_URL + '/1139781.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'purple'], title: 'Art 20' },
{ id: 58, src: BASE_URL + '/1194463.jpg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 21' },
{ id: 59, src: BASE_URL + '/1243465.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 22' },
{ id: 60, src: BASE_URL + '/1248314.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 23' },
{ id: 61, src: BASE_URL + '/1253868.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 24' },
{ id: 62, src: BASE_URL + '/1281070.jpg', tags: ['аниме', 'девушка'], colors: ['pink', 'purple'], title: 'Anime Girl 6' },
{ id: 63, src: BASE_URL + '/1315631.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 25' },
{ id: 64, src: BASE_URL + '/1323416.jpeg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 26' },
{ id: 65, src: BASE_URL + '/1324258.jpeg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 27' },
{ id: 66, src: BASE_URL + '/1324457.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 28' },
{ id: 67, src: BASE_URL + '/1324832.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 29' },
{ id: 68, src: BASE_URL + '/1329610.jpeg', tags: ['аниме', 'арт'], colors: ['blue', 'purple'], title: 'Art 30' },
{ id: 69, src: BASE_URL + '/1330453.jpeg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 31' },
{ id: 70, src: BASE_URL + '/1330522.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 32' },
{ id: 71, src: BASE_URL + '/1333587.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 33' },
{ id: 72, src: BASE_URL + '/1342575.jpeg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 34' },
{ id: 73, src: BASE_URL + '/1344566.jpeg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 35' },
{ id: 74, src: BASE_URL + '/1348243.jpeg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 36' },
{ id: 75, src: BASE_URL + '/1354625.jpeg', tags: ['аниме', 'арт'], colors: ['blue', 'purple'], title: 'Art 37' },
{ id: 76, src: BASE_URL + '/1360647.jpeg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 38' },
{ id: 77, src: BASE_URL + '/1371681.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 39' },
{ id: 78, src: BASE_URL + '/53t8gkcmwosd1.jpeg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 40' },
{ id: 79, src: BASE_URL + '/558d2581d31cdfd9ef54dc4d871a399c.jpeg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 41' },
{ id: 80, src: BASE_URL + '/wallpapersden.com_77228-4087x2178.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 42' },
{ id: 81, src: BASE_URL + '/wallpapersden.com_ai-magical-sunset-orange-x-blue_1952x1120.jpg', tags: ['природа', 'закат', 'абстракция'], colors: ['orange', 'blue'], title: 'Magical Sunset' },
{ id: 82, src: BASE_URL + '/wallpapersden.com_alone-in-armageddon_4096x2304.jpg', tags: ['космос', 'апокалипсис', 'арт'], colors: ['purple', 'blue'], title: 'Alone in Armageddon' },
{ id: 83, src: BASE_URL + '/wallpapersden.com_among-us_3840x2160.jpg', tags: ['игры', 'among us'], colors: ['blue', 'red'], title: 'Among Us' },
{ id: 84, src: BASE_URL + '/wallpapersden.com_animal-cat-cool-amoled-art_2184x1224.jpg', tags: ['животные', 'кошка', 'абстракция'], colors: ['white', 'blue'], title: 'Cool Cat' },
{ id: 85, src: BASE_URL + '/wallpapersden.com_anime-landscape-mountains-peak_1952x1120.jpg', tags: ['аниме', 'пейзаж', 'горы'], colors: ['blue', 'green'], title: 'Anime Mountains' },
{ id: 86, src: BASE_URL + '/wallpapersden.com_anonymous-4k-rain-design_3840x2160.jpg', tags: ['абстракция', 'дождь', 'аноним'], colors: ['blue', 'white'], title: 'Anonymous Rain' },
{ id: 87, src: BASE_URL + '/wallpapersden.com_anonymous-with-orange-eyes_3840x2160.jpg', tags: ['абстракция', 'аноним', 'арт'], colors: ['orange', 'white'], title: 'Anonymous Orange' },
{ id: 88, src: BASE_URL + '/wallpapersden.com_artistic-glitch-4k-ultra-hd_5240x3000.jpg', tags: ['абстракция', 'глитч', 'арт'], colors: ['purple', 'pink'], title: 'Glitch Art' },
{ id: 89, src: BASE_URL + '/wallpapersden.com_astro-jack-fortnite_3840x2160_optimized.jpg', tags: ['игры', 'fortnite'], colors: ['blue', 'white'], title: 'Astro Jack' },
{ id: 90, src: BASE_URL + '/wallpapersden.com_boy-4k-cool-2021-hd-anime-art_3840x2160.jpg', tags: ['аниме', 'парень', 'арт'], colors: ['blue', 'white'], title: 'Cool Boy' },
{ id: 91, src: BASE_URL + '/wallpapersden.com_colorful-dots-space_3840x2160.jpg', tags: ['космос', 'абстракция', 'цветной'], colors: ['purple', 'pink'], title: 'Colorful Dots' },
{ id: 92, src: BASE_URL + '/wallpapersden.com_cool-lonely-house-art_3840x2160.jpg', tags: ['абстракция', 'дом', 'арт'], colors: ['purple', 'blue'], title: 'Lonely House' },
{ id: 93, src: BASE_URL + '/wallpapersden.com_cyborg-in-hoodie_3840x2160.jpg', tags: ['киберпанк', 'киборг', 'арт'], colors: ['blue', 'purple'], title: 'Cyborg Hoodie' },
{ id: 94, src: BASE_URL + '/wallpapersden.com_fight-valley-hd-warrior_3840x2160.jpg', tags: ['абстракция', 'война', 'арт'], colors: ['red', 'blue'], title: 'Fight Valley' },
{ id: 95, src: BASE_URL + '/wallpapersden.com_glowing-triangle-pattern_9000x5062.jpg', tags: ['абстракция', 'треугольник', 'свет'], colors: ['blue', 'white'], title: 'Glowing Triangle' },
{ id: 96, src: BASE_URL + '/wallpapersden.com_joker-smoking-monochrome_3840x2160.jpg', tags: ['кино', 'Джокер', 'арт'], colors: ['purple', 'white'], title: 'Joker Smoking' },
{ id: 97, src: BASE_URL + '/wallpapersden.com_jupiter-4k_3840x2160.jpg', tags: ['космос', 'планета', 'юпитер'], colors: ['orange', 'brown'], title: 'Jupiter' },
{ id: 98, src: BASE_URL + '/wallpapersden.com_k-gradient-cool-art_3840x2160.jpg', tags: ['абстракция', 'градиент', 'арт'], colors: ['purple', 'pink'], title: 'K Gradient' },
{ id: 99, src: BASE_URL + '/wallpapersden.com_k-talking-to-the-moon_3840x2160.jpg', tags: ['аниме', 'космос', 'луна'], colors: ['blue', 'white'], title: 'Talking to Moon' },
{ id: 100, src: BASE_URL + '/wallpapersden.com_love-broken-planet_5120x2880.jpg', tags: ['абстракция', 'космос', 'любовь'], colors: ['purple', 'pink'], title: 'Broken Planet' },
{ id: 101, src: BASE_URL + '/wallpapersden.com_milkway_5120x2880.jpg', tags: ['космос', 'млечный путь', 'звезды'], colors: ['blue', 'white'], title: 'Milky Way' },
{ id: 102, src: BASE_URL + '/wallpapersden.com_minimalist-black-digital-blend_3840x2160.jpg', tags: ['абстракция', 'минимализм', 'черный'], colors: ['black', 'white'], title: 'Minimalist Black' },
{ id: 103, src: BASE_URL + '/wallpapersden.com_nebula-amazing_3840x1920.jpg', tags: ['космос', 'туманность', 'звезды'], colors: ['purple', 'blue'], title: 'Nebula' },
{ id: 104, src: BASE_URL + '/wallpapersden.com_planet-4k-blow-glow_4096x3112.jpg', tags: ['космос', 'планета', 'свет'], colors: ['blue', 'purple'], title: 'Planet Glow' },
{ id: 105, src: BASE_URL + '/wallpapersden.com_planet-4k-green-glow_4096x3112.jpg', tags: ['космос', 'планета', 'зеленый'], colors: ['green', 'blue'], title: 'Green Planet' },
{ id: 106, src: BASE_URL + '/wallpapersden.com_purple-whale-away-4k-hd-vaporwave_3840x2160.jpg', tags: ['абстракция', 'кит', 'вапорвейв'], colors: ['purple', 'pink'], title: 'Purple Whale' },
{ id: 107, src: BASE_URL + '/wallpapersden.com_raven-fortnite-battle-royale-4k_3840x2160.jpg', tags: ['игры', 'fortnite', 'ворон'], colors: ['purple', 'blue'], title: 'Raven Fortnite' },
{ id: 108, src: BASE_URL + '/wallpapersden.com_sand-dune-mojave-8k_8000x4500.jpg', tags: ['природа', 'пустыня', 'песок'], colors: ['orange', 'yellow'], title: 'Sand Dune' },
{ id: 109, src: BASE_URL + '/wallpapersden.com_sasuke-uchiha-cool_2174x1223.jpg', tags: ['аниме', 'наруто', 'Саске'], colors: ['blue', 'white'], title: 'Sasuke Uchiha' },
{ id: 110, src: BASE_URL + '/wallpapersden.com_small-memory_3840x2160.jpg', tags: ['абстракция', 'арт', 'воспоминания'], colors: ['purple', 'blue'], title: 'Small Memory' },
{ id: 111, src: BASE_URL + '/wallpapersden.com_space-galaxy_3840x2160.jpg', tags: ['космос', 'галактика', 'звезды'], colors: ['blue', 'purple'], title: 'Space Galaxy' },
{ id: 112, src: BASE_URL + '/wallpapersden.com_windows-11-black_3840x2400.jpg', tags: ['технологии', 'windows', 'минимализм'], colors: ['black', 'white'], title: 'Windows 11 Black' },
{ id: 113, src: BASE_URL + '/wallpapersden.com_women-4k-mystery-hacker_4320x2430_optimized.jpg', tags: ['киберпанк', 'хакер', 'девушка'], colors: ['purple', 'green'], title: 'Mystery Hacker' },
{ id: 114, src: BASE_URL + '/wallpapersden.com_cool-lonely-house-art_3840x2160.jpg', tags: ['абстракция', 'дом', 'арт'], colors: ['purple', 'blue'], title: 'Cool House' },
{ id: 115, src: BASE_URL + '/windows-11-blue-abstract-background-4k-wallpaper-uhdpaper.com-556@0@i.jpg', tags: ['технологии', 'windows', 'абстракция'], colors: ['blue', 'white'], title: 'Windows 11 Blue' },
{ id: 116, src: BASE_URL + '/windows-11-white-abstract-background-4k-wallpaper-uhdpaper.com-558@0@i.jpg', tags: ['технологии', 'windows', 'абстракция'], colors: ['white', 'blue'], title: 'Windows 11 White' },
{ id: 117, src: BASE_URL + '/winter-snow-decoration-balls-wallpaper-fa6431bb993ccbf53347c8b1b9c11fcd.jpg', tags: ['зима', 'праздник', 'шары'], colors: ['red', 'green'], title: 'Winter Balls' },
{ id: 118, src: BASE_URL + '/white-owl-4k-wallpaper-uhdpaper.com-692@0@j.jpg', tags: ['животные', 'сова', 'белая'], colors: ['white', 'blue'], title: 'White Owl' },
{ id: 119, src: BASE_URL + '/white-tiger-digital-art-uhdpaper.com-4K-103.jpg', tags: ['животные', 'тигр', 'белый'], colors: ['white', 'orange'], title: 'White Tiger' },
{ id: 120, src: BASE_URL + '/witcher-3-pixel-art-cozy-bg_optimized.png', tags: ['игры', 'ведьмак', 'пиксель'], colors: ['green', 'blue'], title: 'Witcher 3 Pixel' },
{ id: 121, src: BASE_URL + '/witcher-gosling-from-rivia_optimized.png', tags: ['кино', 'ведьмак', 'арт'], colors: ['green', 'white'], title: 'Witcher Gosling' },
{ id: 122, src: BASE_URL + '/women-biker-girl-helmet-digital-art-uhdpaper.com-4K-6.1260.jpg', tags: ['киберпанк', 'мотоцикл', 'девушка'], colors: ['purple', 'red'], title: 'Biker Girl' },
{ id: 123, src: BASE_URL + '/world-of-warcraft-battle-for-azeroth-video-games-warcraft-alliance-wallpaper-086b954bc6da1845f849d9255fdf6b11.jpg', tags: ['игры', 'wow', 'alliance'], colors: ['blue', 'white'], title: 'WoW Alliance' },
{ id: 124, src: BASE_URL + '/xdsfs3_optimized.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art 43' },
{ id: 125, src: BASE_URL + '/xsa2222.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art 44' },
{ id: 126, src: BASE_URL + '/xxx.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art 45' },
{ id: 127, src: BASE_URL + '/yokai-mask-background-digital-art-8k-wallpaper-uhdpaper.com-942@0@f.jpg', tags: ['аниме', 'японский', 'маска'], colors: ['red', 'white'], title: 'Yokai Mask' },
{ id: 128, src: BASE_URL + '/zero-two_optimized.png', tags: ['аниме', 'Darling', 'розовый'], colors: ['pink', 'blue'], title: 'Zero Two' },
{ id: 129, src: BASE_URL + '/zombie-boy-smoking-digital-art-4k-wallpaper-uhdpaper.com-693@3@a.jpg', tags: ['киберпанк', 'зомби', 'арт'], colors: ['purple', 'green'], title: 'Zombie Boy' },
{ id: 130, src: BASE_URL + '/_1.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Anime Art 1' },
{ id: 131, src: BASE_URL + '/_2.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 2' },
{ id: 132, src: BASE_URL + '/_3.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Anime Art 3' },
{ id: 133, src: BASE_URL + '/_4.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Anime Art 4' },
{ id: 134, src: BASE_URL + '/_5.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 5' },
{ id: 135, src: BASE_URL + '/_6.png', tags: ['аниме', 'арт'], colors: ['pink', 'purple'], title: 'Anime Art 6' },
{ id: 136, src: BASE_URL + '/_7.png', tags: ['аниме', 'арт'], colors: ['white', 'blue'], title: 'Anime Art 7' },
{ id: 137, src: BASE_URL + '/_8.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Anime Art 8' },
{ id: 138, src: BASE_URL + '/_9.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 9' },
{ id: 139, src: BASE_URL + '/_10.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Anime Art 10' },
{ id: 140, src: BASE_URL + '/_11.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Anime Art 11' },
{ id: 141, src: BASE_URL + '/_12.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 12' },
{ id: 142, src: BASE_URL + '/_13.png', tags: ['аниме', 'арт'], colors: ['pink', 'purple'], title: 'Anime Art 13' },
{ id: 143, src: BASE_URL + '/_14.png', tags: ['аниме', 'арт'], colors: ['white', 'blue'], title: 'Anime Art 14' },
{ id: 144, src: BASE_URL + '/_15.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Anime Art 15' },
{ id: 145, src: BASE_URL + '/_16.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 16' },
{ id: 146, src: BASE_URL + '/_17.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Anime Art 17' },
{ id: 147, src: BASE_URL + '/_18.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Anime Art 18' },
{ id: 148, src: BASE_URL + '/_19.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Anime Art 19' },
{ id: 149, src: BASE_URL + '/_20.png', tags: ['аниме', 'арт'], colors: ['pink', 'purple'], title: 'Anime Art 20' },
{ id: 150, src: BASE_URL + '/_21.png', tags: ['аниме', 'арт'], colors: ['white', 'blue'], title: 'Anime Art 21', type: 'static' },
{ id: 151, src: BASE_URL + '/cyberpunk-soldier-sci-fi-4k-wallpaper-uhdpaper.com-684@3@a.jpg', tags: ['киберпанк', 'солдат', 'sci-fi'], colors: ['blue', 'purple'], title: 'Cyberpunk Soldier' },
{ id: 152, src: BASE_URL + '/cyberpunk-warrior-sci-fi-digital-art-4k-wallpaper-uhdpaper.com-225@0@f.jpg', tags: ['киберпанк', 'воин', 'sci-fi'], colors: ['purple', 'red'], title: 'Cyberpunk Warrior' },
{ id: 153, src: BASE_URL + '/dark-fantasy-temple-eclipse-desktop-wallpaper.jpg', tags: ['фэнтези', 'темный', 'храм'], colors: ['purple', 'black'], title: 'Dark Fantasy Temple' },
{ id: 154, src: BASE_URL + '/daryl-dixon-the-walking-dead-uhdpaper.com-4K-4.3287.jpg', tags: ['кино', 'ходившие мертвецы', 'зомби'], colors: ['gray', 'red'], title: 'Daryl Dixon' },
{ id: 155, src: BASE_URL + '/dipper-mabel-lantern-adventure-desktop-wallpaper-4k.jpg', tags: ['аниме', 'приключения', 'фэнтези'], colors: ['blue', 'green'], title: 'Dipper Mabel Lantern' },
{ id: 156, src: BASE_URL + '/dj-marshmello-dabbing-uhdpaper.com-4K-4.3278.jpg', tags: ['музыка', 'dj', 'marshmello'], colors: ['purple', 'white'], title: 'DJ Marshmello' },
{ id: 157, src: BASE_URL + '/dog-puppies-animals-sleeping-wallpaper-c8665c6a3f1cf7f9ce60192262a91bb0.jpg', tags: ['животные', 'собака', 'щенки'], colors: ['brown', 'white'], title: 'Puppies Sleeping' },
{ id: 158, src: BASE_URL + '/dragon-ball-super-anime-hd-dragon-ball-wallpaper-d74f72745f65ff4affe2848131e17795.jpg', tags: ['аниме', 'dragon ball', 'дракон'], colors: ['orange', 'blue'], title: 'Dragon Ball Super' },
{ id: 159, src: BASE_URL + '/futuristic-samurai-fight-desktop-wallpaper.jpg', tags: ['фэнтези', 'самурай', 'боец'], colors: ['blue', 'purple'], title: 'Futuristic Samurai' },
{ id: 160, src: BASE_URL + '/gas-mask-poison-digital-art-4k-wallpaper-uhdpaper.com-282@0@j.jpg', tags: ['киберпанк', 'газовая маска', 'токсин'], colors: ['green', 'black'], title: 'Gas Mask Poison' },
{ id: 161, src: BASE_URL + '/gas-mask-raven-digital-art-uhdpaper.com-4K-6.2644.jpg', tags: ['киберпанк', 'газовая маска', 'ворон'], colors: ['purple', 'black'], title: 'Gas Mask Raven' },
{ id: 162, src: BASE_URL + '/gas-mask-toxic-digital-art-uhdpaper.com-4K-4.1955.jpg', tags: ['киберпанк', 'газовая маска', 'токсичный'], colors: ['green', 'black'], title: 'Gas Mask Toxic' },
{ id: 163, src: BASE_URL + '/geralt-the-witcher-minimalist-moon-night-uhdpaper.com-4K-8.300.jpg', tags: ['игры', 'ведьмак', 'луна'], colors: ['blue', 'white'], title: 'Geralt Witcher Moon' },
{ id: 164, src: BASE_URL + '/geralt-the-witcher-netflix-uhdpaper.com-4K-7.727.jpg', tags: ['игры', 'ведьмак', 'netflix'], colors: ['gray', 'green'], title: 'Geralt Netflix' },
{ id: 165, src: BASE_URL + '/ghost-of-tsushima-samurai-sunset-scene-desktop-wallpaper-4k.jpg', tags: ['игры', 'ghost of tsushima', 'самурай'], colors: ['orange', 'black'], title: 'Ghost of Tsushima' },
{ id: 166, src: BASE_URL + '/gojo-satoru-sakura-anime-pc-desktop-laptop-wallpaper-4k.jpg', tags: ['аниме', 'jujutsu kaisen', 'гоjo'], colors: ['purple', 'white'], title: 'Gojo Satoru' },
{ id: 167, src: BASE_URL + '/goku-desert-moto-adventure-desktop-wallpaper-4k.jpg', tags: ['аниме', 'dragon ball', 'гоку'], colors: ['orange', 'yellow'], title: 'Goku Moto Adventure' },
{ id: 168, src: BASE_URL + '/grinch-stealing-christmas-lights-desktop-wallpaper-4k.jpg', tags: ['праздник', 'рождество', 'гринч'], colors: ['green', 'red'], title: 'Grinch Christmas' },
{ id: 169, src: BASE_URL + '/guweiz-samurai-women-black-hair-fantasy-girl-hd-wallpaper-99e0c8ad914a0d1b7687686f1091d65d.jpg', tags: ['аниме', 'фэнтези', 'девушка'], colors: ['purple', 'black'], title: 'Samurai Fantasy Girl' },
{ id: 170, src: BASE_URL + '/guweiz-women-demon-girl-fruit-face-hd-wallpaper-b8768d58f0f06ce8d04c018e2872e40a.jpg', tags: ['аниме', 'фэнтези', 'демон'], colors: ['purple', 'red'], title: 'Demon Girl' },
{ id: 171, src: BASE_URL + '/guy-in-toxic-mask-green-desktop-wallpaper.jpg', tags: ['киберпанк', 'маска', 'токсин'], colors: ['green', 'black'], title: 'Guy in Toxic Mask' },
{ id: 172, src: BASE_URL + '/h1.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art h1' },
{ id: 173, src: BASE_URL + '/h2.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art h2' },
{ id: 174, src: BASE_URL + '/h3.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art h3' },
{ id: 175, src: BASE_URL + '/h4.png', tags: ['аниме', 'арт'], colors: ['purple', 'blue'], title: 'Art h4' },
{ id: 176, src: BASE_URL + '/h5.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art h5' },
{ id: 177, src: BASE_URL + '/h6.png', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art h6' },
{ id: 178, src: BASE_URL + '/h6 no rain.jpg', tags: ['аниме', 'дождь', 'пейзаж'], colors: ['blue', 'gray'], title: 'No Rain' },
{ id: 179, src: BASE_URL + '/h7 spiral white exclusive.png', tags: ['аниме', 'арт'], colors: ['white', 'purple'], title: 'Spiral White' },
{ id: 180, src: BASE_URL + '/h8.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art h8' },
{ id: 181, src: BASE_URL + '/h8 Subaru.png', tags: ['аниме', 'арт', 'субару'], colors: ['blue', 'white'], title: 'Subaru Art' },
{ id: 182, src: BASE_URL + '/h9.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art h9' },
{ id: 183, src: BASE_URL + '/h10 Samurai.png', tags: ['аниме', 'самурай', 'арт'], colors: ['blue', 'white'], title: 'Samurai h10' },
{ id: 184, src: BASE_URL + '/h11 Nature Green_optimized.png', tags: ['природа', 'зеленый', 'арт'], colors: ['green', 'white'], title: 'Nature Green' },
{ id: 185, src: BASE_URL + '/h12 Chaos of Nature_optimized.png', tags: ['природа', 'хаос', 'арт'], colors: ['green', 'purple'], title: 'Chaos of Nature' },
{ id: 186, src: BASE_URL + '/h13 Night.png', tags: ['аниме', 'ночь', 'арт'], colors: ['blue', 'black'], title: 'Night h13' },
{ id: 187, src: BASE_URL + '/h14 You are Free_optimized.png', tags: ['аниме', 'свобода', 'арт'], colors: ['purple', 'white'], title: 'You are Free' },
{ id: 188, src: BASE_URL + '/h15 Jinx.png', tags: ['аниме', 'jinx', 'арт'], colors: ['pink', 'blue'], title: 'Jinx h15' },
{ id: 189, src: BASE_URL + '/h16 Jinx.png', tags: ['аниме', 'jinx', 'арт'], colors: ['pink', 'blue'], title: 'Jinx h16' },
{ id: 190, src: BASE_URL + '/h17 Why so serious.png', tags: ['кино', 'Джокер', 'арт'], colors: ['purple', 'white'], title: 'Why So Serious' },
{ id: 191, src: BASE_URL + '/h18 Witcher.png', tags: ['игры', 'ведьмак', 'арт'], colors: ['green', 'white'], title: 'Witcher h18' },
{ id: 192, src: BASE_URL + '/heart-colorful-digital-art-4k-wallpaper-uhdpaper.com-200@1@n.jpg', tags: ['абстракция', 'сердце', 'цветной'], colors: ['red', 'pink'], title: 'Heart Colorful' },
{ id: 193, src: BASE_URL + '/hellboy-art-uhdpaper.com-4K-8.47.jpg', tags: ['кино', 'хеллбой', 'арт'], colors: ['red', 'black'], title: 'Hellboy Art' },
{ id: 194, src: BASE_URL + '/hellboy-dramatic-red-stance-desktop-wallpaper.jpg', tags: ['кино', 'хеллбой', 'красный'], colors: ['red', 'black'], title: 'Hellboy Dramatic' },
{ id: 195, src: BASE_URL + '/holiday-picture-lights-christmas-wallpaper-57876abb51042c5cdc1c4dd89efeccf6.jpg', tags: ['праздник', 'рождество', 'огоньки'], colors: ['red', 'green'], title: 'Holiday Lights' },
{ id: 196, src: BASE_URL + '/house-sunset-sky-clouds-scenery-art-4k-wallpaper-uhdpaper.com-219@0@k.jpg', tags: ['природа', 'дом', 'закат'], colors: ['orange', 'blue'], title: 'House Sunset' },
{ id: 197, src: BASE_URL + '/itachi-cat-akatsuki-naruto-funny-desktop-wallpaper-4k.jpg', tags: ['аниме', 'наруто', 'итачи'], colors: ['purple', 'black'], title: 'Itachi Cat' },
{ id: 198, src: BASE_URL + '/itachi-uchiha-full-moon-red-sky-desktop-wallpaper-4k.jpg', tags: ['аниме', 'наруто', 'итачи'], colors: ['red', 'black'], title: 'Itachi Uchiha Moon' },
{ id: 199, src: BASE_URL + '/itzmauuuroo-hackers-anonymous-hd-wallpaper-d36bf36dadd97bc55fd692e7a84ba848.jpg', tags: ['абстракция', 'хакеры', 'аноним'], colors: ['green', 'black'], title: 'Hackers Anonymous' },
{ id: 200, src: BASE_URL + '/japanese-castle-cherry-blossom-mountain-digital-art-scenery-4k-wallpaper-uhdpaper.com-702@1@k.jpg', tags: ['природа', 'япония', 'вишня'], colors: ['pink', 'blue'], title: 'Japanese Castle' },
{ id: 201, src: BASE_URL + '/jinx-arcane-league-of-legends-4k-wallpaper-uhdpaper.com-193@0@k.jpg', tags: ['игры', 'league of legends', 'jinx'], colors: ['pink', 'blue'], title: 'Jinx Arcane' },
{ id: 202, src: BASE_URL + '/jinx-league-of-legends-arcane-hd-wallpaper-737b331d0d991b65ef46e227881ba8f8.jpg', tags: ['игры', 'league of legends', 'jinx'], colors: ['pink', 'blue'], title: 'Jinx LoL' },
{ id: 203, src: BASE_URL + '/jujutsu-kaisen-satoru-gojo-uhdpaper.com-4K-7.3288.jpg', tags: ['аниме', 'jujutsu kaisen', 'гоjo'], colors: ['purple', 'white'], title: 'Jujutsu Kaisen Gojo' },
{ id: 204, src: BASE_URL + '/kaneki-ken-ghoul-mask-anime-desktop-wallpaper-4k.jpg', tags: ['аниме', 'tokyo ghoul', 'канеки'], colors: ['purple', 'red'], title: 'Kaneki Ghoul Mask' },
{ id: 205, src: BASE_URL + '/katana-sword-digital-art-4k-wallpaper-uhdpaper.com-635@0@j.jpg', tags: ['фэнтези', 'катана', 'меч'], colors: ['blue', 'white'], title: 'Katana Sword' },
{ id: 206, src: BASE_URL + '/kaws-art-street-crew-desktop-wallpaper.jpg', tags: ['абстракция', 'kaws', 'арт'], colors: ['brown', 'white'], title: 'KAWS Art' },
{ id: 207, src: BASE_URL + '/ken-kaneki-chibi-tokyo-ghoul-desktop-wallpaper-4k.jpg', tags: ['аниме', 'tokyo ghoul', 'канеки'], colors: ['purple', 'white'], title: 'Kaneki Chibi' },
{ id: 208, src: BASE_URL + '/ken-kaneki-using-his-kagune-desktop-wallpaper.jpg', tags: ['аниме', 'tokyo ghoul', 'канеки'], colors: ['purple', 'red'], title: 'Kaneki Kagune' },
{ id: 209, src: BASE_URL + '/khyzyl-saleem-nsxjapan9.jpg', tags: ['авто', 'машина', 'nsx'], colors: ['red', 'white'], title: 'NSX Japan' },
{ id: 210, src: BASE_URL + '/killua-zoldyck-art-style-studying-desktop-wallpaper-4k.jpg', tags: ['аниме', 'hunter x hunter', 'киллуа'], colors: ['green', 'white'], title: 'Killua Zoldyck' },
{ id: 211, src: BASE_URL + '/lambo.png', tags: ['авто', 'машина', 'lamborghini'], colors: ['yellow', 'black'], title: 'Lamborghini' },
{ id: 212, src: BASE_URL + '/lexus-lc500-car-hugo-silva.jpg', tags: ['авто', 'машина', 'lexus'], colors: ['white', 'blue'], title: 'Lexus LC500 Hugo' },
{ id: 213, src: BASE_URL + '/lgbt-pride-flag-desktop-wallpaper-4K.jpg', tags: ['патриотизм', 'lgbt', 'радуга'], colors: ['red', 'orange'], title: 'LGBT Flag' },
{ id: 214, src: BASE_URL + '/lgbt-pride-flag-flowing-sky-desktop-wallpaper.jpg', tags: ['патриотизм', 'lgbt', 'небо'], colors: ['red', 'blue'], title: 'LGBT Sky' },
{ id: 215, src: BASE_URL + '/lofi-music-finn-adventure-time-digital-art-4k-wallpaper-uhdpaper.com-246@0@f.jpg', tags: ['аниме', 'lofi', 'музыка'], colors: ['purple', 'pink'], title: 'Lofi Music' },
{ id: 216, src: BASE_URL + '/look-girl-pose-christmas-wallpaper-7e5d635972125ecc97f0c371737811a6.jpg', tags: ['аниме', 'девушка', 'рождество'], colors: ['red', 'white'], title: 'Christmas Girl Pose' },
{ id: 217, src: BASE_URL + '/louis-vuitton-pokeball-luxury-desktop-wallpaper.jpg', tags: ['аниме', 'покемон', 'люкс'], colors: ['gold', 'brown'], title: 'Louis Vuitton Pokeball' },
{ id: 218, src: BASE_URL + '/luffy-straw-hat-stormy-sea-desktop-wallpaper-4k.jpg', tags: ['аниме', 'one piece', 'луффи'], colors: ['blue', 'red'], title: 'Luffy Straw Hat' },
{ id: 219, src: BASE_URL + '/matrix-skull-digital-art-4k-wallpaper-3840x2160-uhdpaper.com-618.0_b.jpg', tags: ['киберпанк', 'череп', 'матрица'], colors: ['green', 'black'], title: 'Matrix Skull' },
{ id: 220, src: BASE_URL + '/metal-gear-rising-raiden-cyber-ninja-sleek-robot-desktop-wallpaper.jpg', tags: ['игры', 'metal gear', 'райден'], colors: ['blue', 'white'], title: 'Raiden Metal Gear' },
{ id: 221, src: BASE_URL + '/microsofts-windows-xp-bliss-desktop-wallpaper.jpg', tags: ['технологии', 'windows', 'природа'], colors: ['green', 'blue'], title: 'Windows XP Bliss' },
{ id: 222, src: BASE_URL + '/miles-morales-spider-man-4k-wallpaper-uhdpaper.com-314@0@k.jpg', tags: ['кино', 'человек-паук', 'милес моралес'], colors: ['red', 'blue'], title: 'Miles Morales' },
{ id: 223, src: BASE_URL + '/minecraft-blocky-landscape-desktop-wallpaper.jpg', tags: ['игры', 'minecraft', 'пейзаж'], colors: ['green', 'blue'], title: 'Minecraft Landscape' },
{ id: 224, src: BASE_URL + '/minecraft-creeper-approaching-threat-desktop-wallpaper.jpg', tags: ['игры', 'minecraft', 'крипер'], colors: ['green', 'black'], title: 'Minecraft Creeper' },
{ id: 225, src: BASE_URL + '/minion-digital-art-4k-wallpaper-uhdpaper.com-856@1@m.jpg', tags: ['мульт', 'миньон', 'желтый'], colors: ['yellow', 'blue'], title: 'Minion' },
{ id: 226, src: BASE_URL + '/moon-sports-car-art-uhdpaper.com-4K-8.1383.jpg', tags: ['авто', 'машина', 'луна'], colors: ['blue', 'white'], title: 'Moon Sports Car' },
{ id: 227, src: BASE_URL + '/motorcycle-race-colorful-digital-art-4k-wallpaper-uhdpaper.com-615@1@k.jpg', tags: ['авто', 'мотоцикл', 'гонки'], colors: ['red', 'yellow'], title: 'Motorcycle Race' },
{ id: 228, src: BASE_URL + '/mount-fuji-cherry-blossom-scenery-anime-art-4k-wallpaper-uhdpaper.com-680@1@k.jpg', tags: ['природа', 'гора фудзи', 'вишня'], colors: ['pink', 'blue'], title: 'Mount Fuji' },
{ id: 229, src: BASE_URL + '/mountain-summit-landscape-nature-moon-scenery-4K-175.jpg', tags: ['природа', 'гора', 'луна'], colors: ['blue', 'white'], title: 'Mountain Summit' },
{ id: 230, src: BASE_URL + '/msi-logo-4k-wallpaper-uhdpaper.com-105@1@i.jpg', tags: ['технологии', 'msi', 'лого'], colors: ['black', 'red'], title: 'MSI Logo' },
{ id: 231, src: BASE_URL + '/naruto-itachi-uchiha-crow-genjutsu-desktop-wallpaper.jpg', tags: ['аниме', 'наруто', 'итачи'], colors: ['purple', 'black'], title: 'Itachi Crow' },
{ id: 232, src: BASE_URL + '/naruto-itachi-uchiha-red-desktop-wallpaper.jpg', tags: ['аниме', 'наруто', 'итачи'], colors: ['red', 'black'], title: 'Itachi Red' },
{ id: 233, src: BASE_URL + '/naruto-silhouette-red-energy-style-desktop-wallpaper-4k.jpg', tags: ['аниме', 'наруто', 'силуэт'], colors: ['red', 'orange'], title: 'Naruto Silhouette' },
{ id: 234, src: BASE_URL + '/nature-sunrise-digital-art-river-landscape-mountains-trees-uhdpaper.com-4K-31.jpg', tags: ['природа', 'восход', 'река'], colors: ['orange', 'green'], title: 'Nature Sunrise' },
{ id: 235, src: BASE_URL + '/need-for-speed-need-for-speed-heat-nissan-gt-r-hd-wallpaper-1841b467193fdf9d9f9361b126c56696.jpg', tags: ['игры', 'need for speed', 'nissan'], colors: ['orange', 'black'], title: 'Nissan GT-R NFS' },
{ id: 236, src: BASE_URL + '/new-year-christmas-tree-decoration-snow-twigs-berries-wallpaper-28e60c8a1f9c87296e2069c272a9bb10.jpg', tags: ['праздник', 'рождество', 'елка'], colors: ['red', 'green'], title: 'New Year Tree' },
{ id: 237, src: BASE_URL + '/ninja-cyberpunk-katana-mask-digital-art-4k-wallpaper-uhdpaper.com-533@0@i.jpg', tags: ['киберпанк', 'ниндзя', 'катана'], colors: ['blue', 'purple'], title: 'Ninja Cyberpunk' },
{ id: 238, src: BASE_URL + '/no-face-spirited-away-studio-ghibli-desktop-wallpaper-4k.jpg', tags: ['аниме', 'студио джибли', 'безликий'], colors: ['gray', 'white'], title: 'No Face Ghibli' },
{ id: 239, src: BASE_URL + '/ocean-wave-digital-art-4k-wallpaper-uhdpaper.com-229@0@g.jpg', tags: ['природа', 'океан', 'волна'], colors: ['blue', 'white'], title: 'Ocean Wave' },
{ id: 240, src: BASE_URL + '/omantic-anime-couple-rose-embrace-desktop-wallpaper.jpg', tags: ['аниме', 'пара', 'романтика'], colors: ['pink', 'white'], title: 'Romantic Couple' },
{ id: 241, src: BASE_URL + '/one-piece-boa-hancock-and-snake-desktop-wallpaper.jpg', tags: ['аниме', 'one piece', 'боа ханкок'], colors: ['purple', 'white'], title: 'Boa Hancock' },
{ id: 242, src: BASE_URL + '/one-punch-man-peaceful-moment-desktop-wallpaper.jpg', tags: ['аниме', 'one punch man', 'герой'], colors: ['yellow', 'blue'], title: 'One Punch Man' },
{ id: 243, src: BASE_URL + '/original-characters-anime-girls-alcohol-the-lm7-wallpaper-e5c3e92d09bd06f9cf35987a131db759.jpg', tags: ['аниме', 'девушки', 'арт'], colors: ['pink', 'purple'], title: 'Original Anime Girls' },
{ id: 244, src: BASE_URL + '/owl-art-4k-wallpaper-uhdpaper.com-331@0@k.jpg', tags: ['животные', 'сова', 'арт'], colors: ['brown', 'white'], title: 'Owl Art' },
{ id: 245, src: BASE_URL + '/owl-bird-background-ai-art-4k-wallpaper-uhdpaper.com-17@0@i.jpg', tags: ['животные', 'сова', 'птица'], colors: ['brown', 'orange'], title: 'Owl Bird AI' },
{ id: 246, src: BASE_URL + '/pastel-clouds-rainbow-hues-desktop-wallpaper.jpg', tags: ['эстетика', 'облака', 'радуга'], colors: ['pink', 'blue'], title: 'Pastel Clouds' },
{ id: 247, src: BASE_URL + '/peakpx 2.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Peakpx 2' },
{ id: 248, src: BASE_URL + '/peakpx.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Peakpx' },
{ id: 249, src: BASE_URL + '/pikachu-water-well-art-style-desktop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'пикачу'], colors: ['yellow', 'blue'], title: 'Pikachu Water Well' },
{ id: 250, src: BASE_URL + '/playstation-logo-background-4k-wallpaper-uhdpaper.com-118@0@e.jpg', tags: ['технологии', 'playstation', 'лого'], colors: ['blue', 'white'], title: 'PlayStation Logo' },
{ id: 251, src: BASE_URL + '/pokeball-glow-black-background-minimal-pokemon-desktop-wallpaper-4K.jpg', tags: ['аниме', 'покемон', 'покебол'], colors: ['red', 'black'], title: 'Pokeball Glow' },
{ id: 252, src: BASE_URL + '/pokemon-ash-pikachu-forest-desktop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'аш'], colors: ['green', 'yellow'], title: 'Ash Pikachu Forest' },
{ id: 253, src: BASE_URL + '/pokemon-ball-house-anime-digital-art-4k-wallpaper-uhdpaper.com-68@1@o.jpg', tags: ['аниме', 'покемон', 'дом'], colors: ['red', 'white'], title: 'Pokeball House' },
{ id: 254, src: BASE_URL + '/pokemon-christmas-pikachu-santa-hat-wallpaper-882a280aacbb952cf8ea55365c4c8d3e.jpg', tags: ['аниме', 'покемон', 'рождество'], colors: ['red', 'green'], title: 'Christmas Pikachu' },
{ id: 255, src: BASE_URL + '/pokemon-classic-pokeball-desktop-wallpaper.jpg', tags: ['аниме', 'покемон', 'покебол'], colors: ['red', 'white'], title: 'Classic Pokeball' },
{ id: 256, src: BASE_URL + '/pokemon-pals-under-tree-desktop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'природа'], colors: ['green', 'blue'], title: 'Pokemon Pals Tree' },
{ id: 257, src: BASE_URL + '/pokemon-pikachu-happy-love-hearts-kawaii-desktop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'пикачу'], colors: ['yellow', 'pink'], title: 'Pikachu Love' },
{ id: 258, src: BASE_URL + '/pokemon-pikachu-surfing-wave-desktop-wallpaper.jpg', tags: ['аниме', 'покемон', 'пикачу'], colors: ['yellow', 'blue'], title: 'Pikachu Surfing' },
{ id: 259, src: BASE_URL + '/pokemon-snorlax-aesthetic-desktop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'сон'], colors: ['purple', 'blue'], title: 'Snorlax Aesthetic' },
{ id: 260, src: BASE_URL + '/portada_jujutsu-kaisen_188.jpg', tags: ['аниме', 'jujutsu kaisen', 'арт'], colors: ['purple', 'blue'], title: 'Jujutsu Kaisen Cover' },
{ id: 261, src: BASE_URL + '/pretty-anime-gril-desktop-wallpaper-4k.jpg', tags: ['аниме', 'девушка', 'милый'], colors: ['pink', 'white'], title: 'Pretty Anime Girl' },
{ id: 262, src: BASE_URL + '/princess-peach-sky-background-desktop-wallpaper-4k.jpg', tags: ['игры', 'марио', 'принцесса'], colors: ['pink', 'blue'], title: 'Princess Peach' },
{ id: 263, src: BASE_URL + '/purple-blue-liquid-desktop-wallpaper.jpg', tags: ['абстракция', 'жидкость', 'фиолетовый'], colors: ['purple', 'blue'], title: 'Purple Liquid' },
{ id: 264, src: BASE_URL + '/purple-electric-bolts-aesthetic-desktop-wallpaper-4k.jpg', tags: ['абстракция', 'молния', 'фиолетовый'], colors: ['purple', 'white'], title: 'Electric Bolts' },
{ id: 265, src: BASE_URL + '/purple-space-portal-galaxy-desktop-wallpaper.jpg', tags: ['космос', 'портал', 'галактика'], colors: ['purple', 'blue'], title: 'Space Portal' },
{ id: 266, src: BASE_URL + '/rayquaza-soaring-through-the-sky-desktop-wallpaper.jpg', tags: ['аниме', 'покемон', 'рейкваза'], colors: ['green', 'blue'], title: 'Rayquaza' },
{ id: 267, src: BASE_URL + '/reaper.png', tags: ['абстракция', 'жнец', 'арт'], colors: ['purple', 'black'], title: 'Reaper' },
{ id: 268, src: BASE_URL + '/rick-and-morty-interdimensional-chaos-desktop-wallpaper.jpg', tags: ['мульт', 'рик и морти', 'хаос'], colors: ['green', 'purple'], title: 'Rick and Morty' },
{ id: 269, src: BASE_URL + '/ryzen-logo-koi-fish-uhdpaper.com-4K-8.302.jpg', tags: ['технологии', 'ryzen', 'рыба'], colors: ['red', 'white'], title: 'Ryzen Logo Koi' },
{ id: 270, src: BASE_URL + '/samurai-sci-fi-city-moon-digital-art-4k-wallpaper-uhdpaper.com-239@0@k.jpg', tags: ['фэнтези', 'самурай', 'город'], colors: ['blue', 'purple'], title: 'Samurai Sci-Fi City' },
{ id: 271, src: BASE_URL + '/satoru-gojo-jujutsu-2880x1800-10828.png', tags: ['аниме', 'jujutsu kaisen', 'гоjo'], colors: ['purple', 'white'], title: 'Gojo Satoru PNG' },
{ id: 272, src: BASE_URL + '/satoru-gojo-jujutsu-kaisen-79-3840x2160.jpg', tags: ['аниме', 'jujutsu kaisen', 'гоjo'], colors: ['purple', 'white'], title: 'Gojo Jujutsu' },
{ id: 273, src: BASE_URL + '/serene-japanese-castle-ghibli-ultrawide-wallpaper-4k.jpg', tags: ['аниме', 'студио джибли', 'замок'], colors: ['blue', 'white'], title: 'Japanese Castle Ghibli' },
{ id: 274, src: BASE_URL + '/serpent-snake-fantasy-art-4k-wallpaper-844a.jpg', tags: ['фэнтези', 'змея', 'арт'], colors: ['green', 'black'], title: 'Serpent Fantasy' },
{ id: 275, src: BASE_URL + '/shark-fish-ocean-underwater-4k-wallpaper-uhdpaper.com-330@0@k.jpg', tags: ['животные', 'акула', 'океан'], colors: ['blue', 'gray'], title: 'Shark Ocean' },
{ id: 276, src: BASE_URL + '/shark-ocean-depth-digital-art-4k-wallpaper-uhdpaper.com-437@0@h.jpg', tags: ['животные', 'акула', 'глубина'], colors: ['blue', 'black'], title: 'Shark Depth' },
{ id: 277, src: BASE_URL + '/silhouette-sus-mystery-desktop-wallpaper.jpg', tags: ['абстракция', 'силуэт', 'таинственный'], colors: ['purple', 'black'], title: 'Sus Mystery' },
{ id: 278, src: BASE_URL + '/smiley-x-face-emoji-digital-art-4k-wallpaper-uhdpaper.com-652@0@j.jpg', tags: ['абстракция', 'смайлик', 'эмодзи'], colors: ['yellow', 'white'], title: 'Smiley Face' },
{ id: 279, src: BASE_URL + '/snow-decoration-balls-tree-wallpaper-46b2303415c69cf97596a5060803b2d0.jpg', tags: ['праздник', 'зима', 'шары'], colors: ['red', 'white'], title: 'Snow Balls' },
{ id: 280, 'src': BASE_URL + '/soldier-gas-mask-flower-digital-art-4k-wallpaper-uhdpaper.com-13@0@j.jpg', tags: ['киберпанк', 'солдат', 'цветок'], colors: ['green', 'black'], title: 'Soldier Gas Mask' },
{ id: 281, src: BASE_URL + '/space-planet-art-4k-wallpaper-uhdpaper.com-13@0@h.jpg', tags: ['космос', 'планета', 'арт'], colors: ['blue', 'purple'], title: 'Space Planet Art' },
{ id: 282, src: BASE_URL + '/space-portal-galaxy-desktop-wallpaper.jpg', tags: ['космос', 'портал', 'галактика'], colors: ['purple', 'blue'], title: 'Space Portal Galaxy' },
{ id: 283, src: BASE_URL + '/starry-night-sky-scenery-silhouette-uhdpaper.com-4K-8.293.jpg', tags: ['природа', 'звезды', 'ночь'], colors: ['blue', 'black'], title: 'Starry Night' },
{ id: 284, src: BASE_URL + '/stars-clouds-sky-digital-art-4k-wallpaper-uhdpaper.com-149@3@a.jpg', tags: ['космос', 'звезды', 'облака'], colors: ['blue', 'purple'], title: 'Stars Clouds' },
{ id: 285, src: BASE_URL + '/studio-ghibli-countryside-background-4k.jpg', tags: ['аниме', 'студио джибли', 'деревня'], colors: ['green', 'blue'], title: 'Ghibli Countryside' },
{ id: 286, src: BASE_URL + '/studio-ghibli-majestic-tree-meadow-ultrawide-wallpaper-4k.jpg', tags: ['аниме', 'студио джибли', 'дерево'], colors: ['green', 'blue'], title: 'Ghibli Tree Meadow' },
{ id: 287, src: BASE_URL + '/studio-ghibli-valley-background-4k.jpg', tags: ['аниме', 'студио джибли', 'долина'], colors: ['green', 'blue'], title: 'Ghibli Valley' },
{ id: 288, src: BASE_URL + '/sunrise-mountain-river-landscape-scenery-digital-art-4k-wallpaper-uhdpaper.com-267@0@j.jpg', tags: ['природа', 'восход', 'гора'], colors: ['orange', 'blue'], title: 'Sunrise Mountain River' },
{ id: 289, src: BASE_URL + '/sunrise-scenery-chill-coffee-bart-simpson-digital-art-4k-wallpaper-uhdpaper.com-783@0@g.jpg', tags: ['мульт', 'симпсоны', 'кофе'], colors: ['yellow', 'brown'], title: 'Bart Simpson Coffee' },
{ id: 290, src: BASE_URL + '/sunset-clouds-anime-scenery-4k-wallpaper-uhdpaper.com-647@0@j.jpg', tags: ['аниме', 'закат', 'облака'], colors: ['orange', 'purple'], title: 'Sunset Clouds Anime' },
{ id: 291, src: BASE_URL + '/super-mario-running-forward-desktop-wallpaper.jpg', tags: ['игры', 'марио', 'супер марио'], colors: ['red', 'blue'], title: 'Super Mario' },
{ id: 292, src: BASE_URL + '/supreme-red-black-hoodie-aesthetic-wallpaper-4k.jpg', tags: ['эстетика', 'худи', 'черный'], colors: ['red', 'black'], title: 'Supreme Hoodie' },
{ id: 293, src: BASE_URL + '/supreme-red-hoodie-pc-wallpaper-4k.jpg', tags: ['эстетика', 'худи', 'красный'], colors: ['red', 'white'], title: 'Supreme Red Hoodie' },
{ id: 294, src: BASE_URL + '/tiger-digital-art-4k-wallpaper-uhdpaper.com-190@1@n.jpg', tags: ['животные', 'тигр', 'арт'], colors: ['orange', 'black'], title: 'Tiger Digital' },
{ id: 295, src: BASE_URL + '/tokyo-ghoul-kaneki-ken-dark-art-desktop-wallpaper.jpg', tags: ['аниме', 'tokyo ghoul', 'канеки'], colors: ['purple', 'black'], title: 'Tokyo Ghoul Dark' },
{ id: 296, src: BASE_URL + '/totoro-autumn-forest-aesthetic-desktop-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'осень'], colors: ['orange', 'green'], title: 'Totoro Autumn' },
{ id: 297, src: BASE_URL + '/totoro-chilling-under-tree-summer-day-pc-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'лето'], colors: ['green', 'blue'], title: 'Totoro Summer' },
{ id: 298, src: BASE_URL + '/totoro-forest-ghibli-desktop-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'лес'], colors: ['green', 'blue'], title: 'Totoro Forest' },
{ id: 299, src: BASE_URL + '/totoro-on-rock-ghibli-style-pc-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'скала'], colors: ['green', 'gray'], title: 'Totoro on Rock' },
{ id: 300, src: BASE_URL + '/totoro-studio-ghibli-close-up-desktop-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'студио джибли'], colors: ['green', 'gray'], title: 'Totoro Close Up' },
{ id: 301, src: BASE_URL + '/totoro-tree-anime-desktop-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'дерево'], colors: ['green', 'blue'], title: 'Totoro Tree' },
{ id: 302, src: BASE_URL + '/totoro-umbrella-rainy-bus-stop-desktop-wallpaper-4k.jpg', tags: ['аниме', 'тоторо', 'дождь'], colors: ['green', 'blue'], title: 'Totoro Umbrella' },
{ id: 303, src: BASE_URL + '/toyota-ae86-retro-car-pink-background-pc-wallpaper-4k.jpg', tags: ['авто', 'машина', 'toyota'], colors: ['white', 'pink'], title: 'Toyota AE86' },
{ id: 304, src: BASE_URL + '/video-game-cyberpunk-2077-keanu-reeves-hd-wallpaper-ce2c9666db28a884e254960524a045db.jpg', tags: ['игры', 'cyberpunk 2077', 'киану ривз'], colors: ['yellow', 'black'], title: 'Cyberpunk 2077 Keanu' },
{ id: 305, src: BASE_URL + '/vintage-girl-illustration-desktop-wallpaper-4k.jpg', tags: ['аниме', 'девушка', 'винтаж'], colors: ['brown', 'white'], title: 'Vintage Girl' },
{ id: 306, src: BASE_URL + '/wallhaven-0p92ye.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 0p92ye' },
{ id: 307, src: BASE_URL + '/wallhaven-0p985e.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'white'], title: 'Wallhaven 0p985e' },
{ id: 308, src: BASE_URL + '/wallhaven-0wg61x.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 0wg61x' },
{ id: 309, src: BASE_URL + '/wallhaven-1p5kj3.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'purple'], title: 'Wallhaven 1p5kj3' },
{ id: 310, src: BASE_URL + '/wallhaven-1peepw.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 1peepw' },
{ id: 311, src: BASE_URL + '/wallhaven-1pwez3.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 1pwez3' },
{ id: 312, src: BASE_URL + '/wallhaven-2em38y.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 2em38y' },
{ id: 313, src: BASE_URL + '/wallhaven-2y53dy.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'white'], title: 'Wallhaven 2y53dy' },
{ id: 314, src: BASE_URL + '/wallhaven-3k65e6.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 3k65e6' },
{ id: 315, src: BASE_URL + '/wallhaven-4g9mo3.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 4g9mo3' },
{ id: 316, src: BASE_URL + '/wallhaven-4lqvpq.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'purple'], title: 'Wallhaven 4lqvpq' },
{ id: 317, src: BASE_URL + '/wallhaven-4o3zkl.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 4o3zkl' },
{ id: 318, src: BASE_URL + '/wallhaven-4omljp.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'white'], title: 'Wallhaven 4omljp' },
{ id: 319, src: BASE_URL + '/wallhaven-4y6pwg.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 4y6pwg' },
{ id: 320, src: BASE_URL + '/wallhaven-5g96j3.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 5g96j3' },
{ id: 321, src: BASE_URL + '/wallhaven-6d6837.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 6d6837' },
{ id: 322, src: BASE_URL + '/wallhaven-6d6vmq.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 6d6vmq' },
{ id: 323, src: BASE_URL + '/wallhaven-6d7xmx.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 6d7xmx' },
{ id: 324, src: BASE_URL + '/wallhaven-6deeqq.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 6deeqq' },
{ id: 325, src: BASE_URL + '/wallhaven-6dgz2l.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 6dgz2l' },
{ id: 326, src: BASE_URL + '/wallhaven-6dz386.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 6dz386' },
{ id: 327, src: BASE_URL + '/wallhaven-6kwzqx.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 6kwzqx' },
{ id: 328, src: BASE_URL + '/wallhaven-73edq9.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'white'], title: 'Wallhaven 73edq9' },
{ id: 329, src: BASE_URL + '/wallhaven-7p7zvo.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 7p7zvo' },
{ id: 330, src: BASE_URL + '/wallhaven-7pxqe9_optimized.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 7pxqe9' },
{ id: 331, src: BASE_URL + '/wallhaven-85pgqk.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 85pgqk' },
{ id: 332, src: BASE_URL + '/wallhaven-85pjk1.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven 85pjk1' },
{ id: 333, src: BASE_URL + '/wallhaven-85wqxo.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 85wqxo' },
{ id: 334, src: BASE_URL + '/wallhaven-8oky1j.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 8oky1j' },
{ id: 335, src: BASE_URL + '/wallhaven-8x8wgj.jpg', tags: ['абстракция', 'арт'], colors: ['blue', 'white'], title: 'Wallhaven 8x8wgj' },
{ id: 336, src: BASE_URL + '/wallhaven-8xyrmj_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 8xyrmj' },
{ id: 337, src: BASE_URL + '/wallhaven-95291d.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven 95291d' },
{ id: 338, src: BASE_URL + '/wallhaven-d63xqo.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven d63xqo' },
{ id: 339, src: BASE_URL + '/wallhaven-d6qwkg.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven d6qwkg' },
{ id: 340, src: BASE_URL + '/wallhaven-d6rx7g_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven d6rx7g' },
{ id: 341, src: BASE_URL + '/wallhaven-exl918.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven exl918' },
{ id: 342, src: BASE_URL + '/wallhaven-exv5vw_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven exv5vw' },
{ id: 343, src: BASE_URL + '/wallhaven-gpeop3.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven gpeop3' },
{ id: 344, src: BASE_URL + '/wallhaven-gpexqd.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven gpexqd' },
{ id: 345, src: BASE_URL + '/wallhaven-gpj86l.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven gpj86l' },
{ id: 346, src: BASE_URL + '/wallhaven-gpxxq7.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven gpxxq7' },
{ id: 347, src: BASE_URL + '/wallhaven-j8o63p.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven j8o63p' },
{ id: 348, src: BASE_URL + '/wallhaven-jxq6wp_optimized.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven jxq6wp' },
{ id: 349, src: BASE_URL + '/wallhaven-jxz6zy.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven jxz6zy' },
{ id: 350, src: BASE_URL + '/wallhaven-kx5v57_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven kx5v57' },
{ id: 351, src: BASE_URL + '/wallhaven-kx6llm.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven kx6llm' },
{ id: 352, src: BASE_URL + '/wallhaven-l3xoor.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven l3xoor' },
{ id: 353, src: BASE_URL + '/wallhaven-l816dy.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven l816dy' },
{ id: 354, src: BASE_URL + '/wallhaven-l8gg1r.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven l8gg1r' },
{ id: 355, src: BASE_URL + '/wallhaven-l8v7kq.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven l8v7kq' },
{ id: 356, src: BASE_URL + '/wallhaven-lm8682.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven lm8682' },
{ id: 357, src: BASE_URL + '/wallhaven-m3e75m.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven m3e75m' },
{ id: 358, src: BASE_URL + '/wallhaven-o577d9.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven o577d9' },
{ id: 359, src: BASE_URL + '/wallhaven-o5re8p.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven o5re8p' },
{ id: 360, src: BASE_URL + '/wallhaven-ox19m9.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven ox19m9' },
{ id: 361, src: BASE_URL + '/wallhaven-p91x2j_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven p91x2j' },
{ id: 362, src: BASE_URL + '/wallhaven-p9dp7p.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven p9dp7p' },
{ id: 363, src: BASE_URL + '/wallhaven-p9dzq3.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven p9dzq3' },
{ id: 364, src: BASE_URL + '/wallhaven-qzeez5.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven qzeez5' },
{ id: 365, src: BASE_URL + '/wallhaven-qzp8dr.png', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven qzp8dr' },
{ id: 366, src: BASE_URL + '/wallhaven-qzpj95.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven qzpj95' },
{ id: 367, src: BASE_URL + '/wallhaven-rd76z1.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven rd76z1' },
{ id: 368, src: BASE_URL + '/wallhaven-rrl8rw.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven rrl8rw' },
{ id: 369, src: BASE_URL + '/wallhaven-rrz76w.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven rrz76w' },
{ id: 370, src: BASE_URL + '/wallhaven-vq1de5.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven vq1de5' },
{ id: 371, src: BASE_URL + '/wallhaven-vq68y8_optimized.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven vq68y8' },
{ id: 372, src: BASE_URL + '/wallhaven-vq6jq8.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven vq6jq8' },
{ id: 373, src: BASE_URL + '/wallhaven-wew59r.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven wew59r' },
{ id: 374, src: BASE_URL + '/wallhaven-xl8yxo.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven xl8yxo' },
{ id: 375, src: BASE_URL + '/wallhaven-y8rrwg_optimized.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven y8rrwg' },
{ id: 376, src: BASE_URL + '/wallhaven-y8xrqk.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven y8xrqk' },
{ id: 377, src: BASE_URL + '/wallhaven-yx651x.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallhaven yx651x' },
{ id: 378, src: BASE_URL + '/wallhaven-yxwj2l.png', tags: ['абстракция', 'арт'], colors: ['purple', 'pink'], title: 'Wallhaven yxwj2l' },
{ id: 379, src: BASE_URL + '/wallpaperflare.com_wallpaper.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallpaperflare' },
{ id: 380, src: BASE_URL + '/wallpapersden.com_77198-3840x2160.jpg', tags: ['абстракция', 'арт'], colors: ['purple', 'blue'], title: 'Wallpapersden 77198' },
{ id: 381, src: BASE_URL + '/daft-punk-digital-art-4k-wallpaper-uhdpaper.com-211@1@n-topaz-upscale-2x-topaz-sharpen_optimized.jpg', tags: ['музыка', 'daft punk', 'арт'], colors: ['gold', 'black'], title: 'Daft Punk' },
{ id: 382, src: BASE_URL + '/fire-vs-ice-dragon-epic-fantasy-battle-desktop-wallpaper-4k.jpg', tags: ['фэнтези', 'дракон', 'битва'], colors: ['red', 'blue'], title: 'Fire vs Ice Dragon' },
{ id: 383, src: BASE_URL + '/dragon-fantasy-scenery-art-sky-clouds-digital-art-4k-wallpaper-uhdpaper.com-931@0@f.jpg', tags: ['фэнтези', 'дракон', 'небо'], colors: ['purple', 'blue'], title: 'Dragon Fantasy' },
{ id: 384, src: BASE_URL + '/epic-charizard-lightning-storm-laptop-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'чаризард'], colors: ['orange', 'yellow'], title: 'Charizard Lightning' },
{ id: 385, src: BASE_URL + '/bulbasaur-spring-meadow-butterflies-desktop-wallpaper.jpg', tags: ['аниме', 'покемон', 'бульбазавр'], colors: ['green', 'blue'], title: 'Bulbasaur' },
{ id: 386, src: BASE_URL + '/fox-forest-nature-scenery-art-uhdpaper.com-4K-8.1452-topaz-enhance-2x-sharpen.jpg', tags: ['животные', 'лиса', 'лес'], colors: ['orange', 'green'], title: 'Fox Forest' },
{ id: 387, src: BASE_URL + '/forest-deer-nature-scenery-digital-art-uhdpaper.com-4K-6.2175.jpg', tags: ['природа', 'олень', 'лес'], colors: ['green', 'blue'], title: 'Forest Deer' },
{ id: 388, src: BASE_URL + '/flower-flora-green-nature-d2b44e5ed4c26f00cb7cea01f98b44b0.jpg', tags: ['природа', 'цветок', 'зеленый'], colors: ['green', 'white'], title: 'Flower Flora' },
{ id: 389, src: BASE_URL + '/fantasy-art-flower-field-4k-wallpaper-424a.jpg', tags: ['фэнтези', 'цветок', 'поле'], colors: ['purple', 'pink'], title: 'Fantasy Flower' },
{ id: 390, src: BASE_URL + '/fate-grand-order-mash-kyrielight-christmas-white-stockings-purple-eyes-hd-wallpaper-4f9fa7bd8fffeb08dff05d4f1a9284eb.jpg', tags: ['аниме', 'fate grand order', 'рождество'], colors: ['white', 'blue'], title: 'Mash Christmas' },
{ id: 391, src: BASE_URL + '/cherry-blossom-mountains-river-nature-scenery-4k-wallpaper-uhdpaper.com-673@0@j.jpg', tags: ['природа', 'вишня', 'гора'], colors: ['pink', 'blue'], title: 'Cherry Blossom' },
{ id: 392, src: BASE_URL + '/cat-sunset-ocean-scenery-art-4k-wallpaper-uhdpaper.com-146@3@a.jpg', tags: ['животные', 'кошка', 'закат'], colors: ['orange', 'blue'], title: 'Cat Sunset' },
{ id: 393, src: BASE_URL + '/cat-sunglasses-gangster-digital-art-animal-4k-wallpaper-uhdpaper.com-241@0@j.jpg', tags: ['животные', 'кошка', 'очки'], colors: ['black', 'white'], title: 'Cat Gangster' },
{ id: 394, src: BASE_URL + '/cats-cat-art-santa-claus-wallpaper-c836ed18e0309c18508c813e2842740a.jpg', tags: ['животные', 'кошка', 'рождество'], colors: ['red', 'white'], title: 'Cat Santa' },
{ id: 395, src: BASE_URL + '/call-of-duty-night-ops-green-smoke-desktop-wallpaper-4k.jpg', tags: ['игры', 'call of duty', 'военный'], colors: ['green', 'black'], title: 'Call of Duty' },
{ id: 396, src: BASE_URL + '/butterfly-insect-animal-abstract-digital-art-4k-wallpaper-uhdpaper.com-99@0@i.jpg', tags: ['животные', 'бабочка', 'насекомое'], colors: ['purple', 'blue'], title: 'Butterfly' },
{ id: 397, src: BASE_URL + '/bloody-bear-red-black-desktop-wallpaper-4k.jpg', tags: ['животные', 'медведь', 'кровавый'], colors: ['red', 'black'], title: 'Bloody Bear' },
{ id: 398, src: BASE_URL + '/biker-digital-art-butterflies-uhdpaper.com-4K-6.1044.jpg', tags: ['киберпанк', 'байкер', 'бабочки'], colors: ['purple', 'pink'], title: 'Biker Butterflies' },
{ id: 399, src: BASE_URL + '/beauty-girl-4k-new-year-wallpaper-be18ec30fd9ad18c73da75056d0142c1.jpg', tags: ['аниме', 'девушка', 'новый год'], colors: ['red', 'white'], title: 'Beauty Girl New Year' },
{ id: 400, src: BASE_URL + '/beautiful-night-sky-sunset-scenery-digital-art-4k-wallpaper-uhdpaper.com-563@0@i.jpg', tags: ['природа', 'ночь', 'закат'], colors: ['purple', 'orange'], title: 'Night Sky Sunset' },
{ id: 401, src: BASE_URL + '/brunette-christmas-anime-girls-anime-wallpaper-2681980d323459691de7cab90519cfb1.jpg', tags: ['аниме', 'девушка', 'рождество'], colors: ['brown', 'red'], title: 'Brunette Christmas' },
{ id: 402, src: BASE_URL + '/black-and-pink-chess-squares-desktop-wallpaper.jpg', tags: ['абстракция', 'шахматы', 'розовый'], colors: ['black', 'pink'], title: 'Chess Squares' },
{ id: 403, src: BASE_URL + '/chika-fujiwara-anime-smiling-desktop-wallpaper-4k.jpg', tags: ['аниме', 'девушка', 'улыбка'], colors: ['green', 'white'], title: 'Chika Fujiwara' },
{ id: 404, src: BASE_URL + '/christmas-anime-anime-girls-kantai-collection-wallpaper-39ed3dd4f2e95a4ae93994e8e38aa396.jpg', tags: ['аниме', 'девушки', 'рождество'], colors: ['red', 'white'], title: 'Kantai Christmas' },
{ id: 405, src: BASE_URL + '/christmas-dog-yellow-labrador-retriever-puppy-wallpaper-98160cfa2fac27597ec0396232697b70.jpg', tags: ['животные', 'собака', 'рождество'], colors: ['yellow', 'red'], title: 'Christmas Dog' },
{ id: 406, src: BASE_URL + '/christmas-new-year-bell-ribbon-wallpaper-18562c5a5fbcf739ee909922c2092b50.jpg', tags: ['праздник', 'рождество', 'колокольчик'], colors: ['red', 'gold'], title: 'Christmas Bell' },
{ id: 407, src: BASE_URL + '/christmas-new-year-cat-animals-wallpaper-18061cda7ffc87d9ced0c9a222197be0.jpg', tags: ['животные', 'кошка', 'рождество'], colors: ['red', 'green'], title: 'Christmas Cat' },
{ id: 408, src: BASE_URL + '/classic-pokeball-white-background-pc-wallpaper-4k.jpg', tags: ['аниме', 'покемон', 'покебол'], colors: ['red', 'white'], title: 'Classic Pokeball' },
{ id: 409, src: BASE_URL + '/colorful-abstract-3d-digital-art-uhdpaper.com-4K-4.311.jpg', tags: ['абстракция', '3d', 'цветной'], colors: ['purple', 'pink'], title: 'Colorful 3D' },
{ id: 410, src: BASE_URL + '/colorful-abstract-ai-art-4k-wallpaper-uhdpaper.com-16@0@i.jpg', tags: ['абстракция', 'ai', 'цветной'], colors: ['purple', 'pink'], title: 'Colorful AI Art' },
{ id: 411, src: BASE_URL + '/colorful-abstract-background-4k-wallpaper-uhdpaper.com-233@0@g.jpg', tags: ['абстракция', 'фон', 'цветной'], colors: ['purple', 'pink'], title: 'Colorful Background' },
{ id: 412, src: BASE_URL + '/decoration-tree-new-year-christmas-cup-hd-wallpaper-9c1ba86b3fe303e0e12779133a81a4fb.jpg', tags: ['праздник', 'рождество', 'елка'], colors: ['red', 'green'], title: 'Decoration Tree' },
{ id: 413, src: BASE_URL + '/digital-art-landscape-city-glowing-wallpaper-835c3f55d99350d70ca46b22a4062bdf.jpg', tags: ['абстракция', 'город', 'свет'], colors: ['purple', 'blue'], title: 'City Glowing' },
{ id: 414, src: BASE_URL + '/333369.jpg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art 333369' },
{ id: 415, src: BASE_URL + '/GR7NlKw.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art GR7NlKw' },
{ id: 416, src: BASE_URL + '/HH4K.png', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art HH4K' },
{ id: 417, src: BASE_URL + '/KpdKpCM.jpg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art KpdKpCM' },
{ id: 418, src: BASE_URL + '/TrnknagWD2.jpg', tags: ['аниме', 'арт'], colors: ['blue', 'white'], title: 'Art TrnknagWD2' },
{ id: 419, src: BASE_URL + '/lzciu4qqjktd1.jpeg', tags: ['аниме', 'арт'], colors: ['pink', 'white'], title: 'Art lzciu4qqjktd1' },
{ id: 420, src: BASE_URL + '/Jinx-1.jpeg', tags: ['игры', 'league of legends', 'jinx'], colors: ['pink', 'blue'], title: 'Jinx 1' },
{ id: 421, src: BASE_URL + '/Jinx-2.jpeg', tags: ['игры', 'league of legends', 'jinx'], colors: ['pink', 'blue'], title: 'Jinx 2' },
{ id: 422, src: BASE_URL + '/d8e0040748cce51d936626d72edf0b93.jpeg', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art d8e004' },
{ id: 423, src: BASE_URL + '/cccc.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art cccc' },
{ id: 424, src: BASE_URL + '/e86b2.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art e86b2' },
{ id: 425, src: BASE_URL + '/e86b68eacc49f7345ff8cd705689da9e_original.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art e86b68e' },
{ id: 426, src: BASE_URL + '/image-pt99kouUZ-transformed_optimized.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art transformed' },
{ id: 427, src: BASE_URL + '/kFXnCn8.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art kFXnCn8' },
{ id: 428, src: BASE_URL + '/o4h0gqnf2ftd1.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art o4h0gqnf2' },
{ id: 429, src: BASE_URL + '/saaaaa.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art saaaaa' },
{ id: 430, src: BASE_URL + '/saasasdas.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art saasasdas' },
{ id: 431, src: BASE_URL + '/sadzxczxc_optimized.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art sadzxczxc' },
{ id: 432, src: BASE_URL + '/saleem-red_optimized.png', tags: ['аниме', 'арт'], colors: ['red', 'white'], title: 'Art saleem red' },
{ id: 433, src: BASE_URL + '/sdvcxvsdfsdf.png', tags: ['аниме', 'арт'], colors: ['purple', 'pink'], title: 'Art sdvcxvsdfsdf' },
{ id: 434, src: BASE_URL + '/1671579130_kalix-club-p-nissan-gtr-oboi-vkontakte-31.jpg', tags: ['авто', 'машина', 'nissan gtr'], colors: ['white', 'red'], title: 'Nissan GTR 31' },
{ id: 435, src: BASE_URL + '/1671579134_kalix-club-p-nissan-gtr-oboi-vkontakte-44.jpg', tags: ['авто', 'машина', 'nissan gtr'], colors: ['white', 'red'], title: 'Nissan GTR 44' },
{ id: 436, src: BASE_URL + '/21762-shhenok-gornyj_relef-sobaka_porody-morda-privlekatelnost-3840x2160.jpg', tags: ['животные', 'собака', 'гора'], colors: ['brown', 'green'], title: 'Mountain Dog' },
{ id: 437, src: BASE_URL + '/Witcher 3 Pixel Art cozy BG_optimized.png', tags: ['игры', 'ведьмак', 'пиксель'], colors: ['green', 'blue'], title: 'Witcher 3 Pixel BG' },
{ id: 438, src: BASE_URL + '/Witcher Gosling from Rivia_optimized.png', tags: ['кино', 'ведьмак', 'арт'], colors: ['green', 'white'], title: 'Witcher Gosling' },
{ id: 439, src: BASE_URL + '/1671579130_kalix-club-p-nissan-gtr-oboi-vkontakte-31.jpg', tags: ['авто', 'машина', 'nissan gtr'], colors: ['white', 'black'], title: 'Nissan GTR' },
{ id: 440, src: BASE_URL + '/1671579134_kalix-club-p-nissan-gtr-oboi-vkontakte-44.jpg', tags: ['авто', 'машина', 'nissan gtr'], colors: ['white', 'black'], title: 'Nissan GTR 2' }
];

const liveWallpapersFolders = [
{ folder: '3333358607_VSTHEMES-ORG', videoFile: '0001-0250-4x-RIFE-RIFE4.0-120fps.mp4', previewFile: 'preview.jpg', title: 'Cyber City', tags: ['киберпанк', 'город', 'неон'], colors: ['purple', 'pink'] },
{ folder: '3680818373_VSTHEMES-ORG', videoFile: 'WallpaperEngine 2.mp4', previewFile: 'preview.gif', title: 'Sunset Beach', tags: ['природа', 'закат', 'пляж'], colors: ['orange', 'yellow'] },
{ folder: '1214148605_VSTHEMES-ORG/1214148605', videoFile: 'Snowfall in Forest   FREE Motion Background Animation - 4K.mp4', previewFile: 'preview.jpg', title: 'Snowfall in Forest', tags: ['природа', 'зима', 'снег', 'лес'], colors: ['white', 'blue'] }
];

let idCounter = 1001;
liveWallpapersFolders.forEach(lw => {
const folderParts = lw.folder.split('/');
wallpapers.push({
id: idCounter++,
folder: lw.folder,
src: mediaUrl(...folderParts, lw.previewFile),
videoSrc: mediaUrl(...folderParts, lw.videoFile),
tags: lw.tags,
colors: lw.colors,
title: lw.title,
type: 'live'
});
});

let mobileWallpapersLoaded = false;

const premiumWallpapers = [
{ id: 7,   price: 20 },
{ id: 82,  price: 20 },
{ id: 113, price: 15 },
{ id: 24,  price: 10 },
{ id: 100, price: 15 },
{ id: 91,  price: 10 },
{ id: 104, price: 20 },
{ id: 8,   price: 15 },
{ id: 18,  price: 10 },
{ id: 106, price: 20 },
];
const premiumIds = new Set(premiumWallpapers.map(p => p.id));

function isPremium(id) { return premiumIds.has(id); }
function getPremiumPrice(id) { return (premiumWallpapers.find(p => p.id === id) || {}).price || 0; }
function isUnlocked(id) {
const unlocked = JSON.parse(localStorage.getItem('wow_unlocked_premium') || '[]');
return unlocked.includes(id);
}
function unlockPremium(id) {
const unlocked = JSON.parse(localStorage.getItem('wow_unlocked_premium') || '[]');
if (!unlocked.includes(id)) { unlocked.push(id); localStorage.setItem('wow_unlocked_premium', JSON.stringify(unlocked)); }
}
function openPremiumModal(wp) {
const modal = document.getElementById('premiumModal');
if (!modal) return;
const body = document.getElementById('premiumModalBody');
const price = getPremiumPrice(wp.id);
const balance = getCubes();
const canBuy = balance >= price;
body.innerHTML = `
<img class="premium-modal-img" src="${wp.src}" alt="${wp.title}">
<div class="premium-modal-info">
    <div style="font-size:18px;font-weight:600">${wp.title}</div>
    <div class="premium-modal-price">⭐ ${price} кубиков</div>
    <div class="premium-modal-balance">Ваш баланс: <b>${balance}</b> кубиков</div>
</div>
<button class="premium-buy-btn" id="premiumBuyBtn" ${canBuy ? '' : 'disabled'}>
    ${canBuy ? `Купить за ${price} кубиков` : 'Недостаточно кубиков'}
</button>
<p style="color:var(--text-secondary);font-size:12px;text-align:center;margin-top:8px">
    ${canBuy ? 'После покупки обои будут разблокированы навсегда' : `Нужно ещё ${price - balance} кубиков — зарабатывайте в викторине!`}
</p>
`;
document.getElementById('premiumBuyBtn')?.addEventListener('click', () => {
const currentCubes = parseInt(localStorage.getItem('wow_cubes') || '0', 10);
localStorage.setItem('wow_cubes', Math.max(0, currentCubes - price));
unlockPremium(wp.id);
updateCubesDisplay();
modal.classList.remove('active');
renderWallpapers();
window.location.href = `card.html?id=${wp.id}`;
});
modal.classList.add('active');
}


async function loadMobileWallpapers() {
if (mobileWallpapersLoaded) return;
mobileWallpapersLoaded = true;

let files = [];

try {
const response = await fetch('https://api.github.com/repos/pumpkinhead11yo-ops/oboi/git/trees/main?recursive=1', {
    headers: { Accept: 'application/vnd.github+json' }
});
if (response.ok) {
    const data = await response.json();
    files = data.tree
        .filter(item => item.type === 'blob' && /^Mobile\/.+\.(jpe?g|png|webp)$/i.test(item.path))
        .map(item => item.path.replace(/^Mobile\//i, ''));
}
} catch {
}

if (files.length === 0) {
files = [
    'baby-yoda-forest-scene-wallpaper.jpg',
    'baby-yoda-peeking-blue-sky-wallpaper.jpg',
    'blueberry-strawberry-cute-fruit-pattern-wallpaper.jpg',
    'darth-vader-red-lightsaber-dark-side-wallpaper.jpg',
    'fire-venom-symbiote-black-wallpaper.jpg',
    'lightsaber-green-glow-drip-wallpaper.jpg',
    'multiverse-glow-rick-sanchez-cartoon-wallpaper.jpg',
    'pixel-ocean-cliff-serene-scenery-wallpaper.jpg',
    'rick-and-morty-glowing-portal-art-wallpaper.jpg',
    'rick-sanchez-drunk-scientist-cartoon-wallpaper.jpg',
    'rick-sanchez-galaxy-planet-trip-wallpaper.jpg',
    'subaru-impreza-drift-street-art-style-wallpaper.jpg',
    'subaru-impreza-drift-sunset-road-racing-wallpaper.jpg',
    'toyota-supra-retro-speed-art-wallpaper.jpg'
];
}

let nextId = Math.max(0, ...wallpapers.map(wp => wp.id)) + 1;

files.forEach(file => {
wallpapers.push({
    id: nextId++,
    src: mediaUrl('Mobile', file),
    tags: inferMobileTags(file),
    colors: inferMobileColors(file),
    title: titleFromFilename(file),
    type: 'phone'
});
});
}

const categories = ['все', 'аниме', 'киберпанк', 'природа', 'космос', 'праздник', 'игры', 'авто', 'эстетика', 'фэнтези', 'животные', 'музыка', 'спорт', 'минимализм', 'город'];
const typeCategories = ['все', 'статичные', 'живые', 'телефон'];

let currentPage = 1;
const itemsPerPage = 48;
let filteredWallpapers = [...wallpapers];
let isLoadingMore = false;

const state = {
favorites: JSON.parse(localStorage.getItem('wow_favorites')) || [],
user: (() => { const u = JSON.parse(localStorage.getItem('wow_current_user') || 'null'); return (u && u.login) ? u : null; })(),
filters: JSON.parse(localStorage.getItem('wow_filters')) || { color: 'all', category: 'все', type: 'все' },
searchQuery: ''
};

wallpapers.forEach(wp => {
if (!wp.type) wp.type = 'static';
});

async function init() {
if (!document.getElementById('wallpapersGrid')) {
return;
}
showLoading();
await loadMobileWallpapers();
setupEventListeners();
renderCategories();
renderTypeFilters();
applyFilters();

const urlParams = new URLSearchParams(window.location.search);
const qParam = urlParams.get('q');
if (qParam) {
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.value = qParam;
    state.searchQuery = qParam.toLowerCase();
    applyFilters();
    history.replaceState({}, '', window.location.pathname);
}
}

updateFavoritesCount();
updateCubesDisplay();
checkUserLogin();
setTimeout(() => {
hideLoading();
}, 500);
}

function showLoading() {
const loadingScreen = document.getElementById('loadingScreen');
if (loadingScreen) {
loadingScreen.style.display = 'flex';
}
}

function hideLoading() {
const loadingScreen = document.getElementById('loadingScreen');
if (loadingScreen) {
loadingScreen.style.opacity = '0';
setTimeout(() => {
    loadingScreen.style.display = 'none';
}, 300);
}
}

function setupEventListeners() {
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const userBtn = document.getElementById('userBtn');
const closeFavoritesModal = document.getElementById('closeFavoritesModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeImageModal = document.getElementById('closeImageModal');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');

searchInput.addEventListener('input', (e) => {
state.searchQuery = e.target.value.toLowerCase();
currentPage = 1;
applyFilters();
});

searchBtn.addEventListener('click', () => {
state.searchQuery = searchInput.value.toLowerCase();
currentPage = 1;
applyFilters();
});

if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMore);

const loadMoreContainer = document.getElementById('loadMoreContainer');
if (loadMoreContainer) {
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && loadMoreContainer.style.display !== 'none' && !isLoadingMore) {
            isLoadingMore = true;
            loadMore();
        }
    });
}, { rootMargin: '100px' });
observer.observe(loadMoreContainer);
}

favoritesBtn.addEventListener('click', () => {
openFavoritesModal();
});

userBtn.addEventListener('click', () => {
if (state.user) {
    openUserMenu();
} else {
    window.location.href = 'login.html';
}
});

closeFavoritesModal.addEventListener('click', () => {
closeModal('favoritesModal');
});

closeLoginModal.addEventListener('click', () => {
closeModal('loginModal');
});

closeImageModal.addEventListener('click', () => {
closeModal('imageModal');
});

document.getElementById('closePremiumModal')?.addEventListener('click', () => closeModal('premiumModal'));
document.getElementById('premiumModal')?.addEventListener('click', (e) => {
if (e.target.id === 'premiumModal') closeModal('premiumModal');
});

document.getElementById('favoritesModal').addEventListener('click', (e) => {
if (e.target.id === 'favoritesModal') closeModal('favoritesModal');
});

document.getElementById('loginModal').addEventListener('click', (e) => {
if (e.target.id === 'loginModal') closeModal('loginModal');
});

document.getElementById('imageModal').addEventListener('click', (e) => {
if (e.target.id === 'imageModal') closeModal('imageModal');
});

loginForm.addEventListener('submit', handleLogin);
logoutBtn.addEventListener('click', handleLogout);

document.addEventListener('mousemove', handleFlashlight);
document.addEventListener('keydown', handleHotkeys);
document.addEventListener('visibilitychange', handleVisibilityChange);
window.addEventListener('scroll', handleLazyLoad);


const mobileColorFilters = document.getElementById('mobileColorFilters');
if (mobileColorFilters) {
document.querySelectorAll('.color-filter').forEach(btn => {
    const clone = btn.cloneNode(true);
    clone.addEventListener('click', () => {
        filterByColor(clone.dataset.color);
        document.getElementById('mobileNav')?.classList.remove('active');
    });
    mobileColorFilters.appendChild(clone);
});
}

const burgerMenu = document.getElementById('burgerMenu');
const mobileNav = document.getElementById('mobileNav');
const closeMobileNav = document.getElementById('closeMobileNav');

if (burgerMenu && mobileNav) {
burgerMenu.addEventListener('click', () => {
    mobileNav.classList.add('active');
});
}

if (closeMobileNav) {
closeMobileNav.addEventListener('click', () => {
    mobileNav.classList.remove('active');
});
}
}

function renderCategories() {
const container = document.getElementById('categoryFilters');
const mobileContainer = document.getElementById('mobileCategoryFilters');
categories.forEach(category => {
const btn = document.createElement('button');
btn.className = `category-btn ${state.filters.category === category ? 'active' : ''}`;
btn.textContent = category;
btn.dataset.category = category;
btn.addEventListener('click', () => filterByCategory(category));
container.appendChild(btn);

if (mobileContainer) {
    const mBtn = document.createElement('button');
    mBtn.className = `category-btn ${state.filters.category === category ? 'active' : ''}`;
    mBtn.textContent = category;
    mBtn.dataset.category = category;
    mBtn.addEventListener('click', () => {
        filterByCategory(category);
        document.getElementById('mobileNav')?.classList.remove('active');
    });
    mobileContainer.appendChild(mBtn);
}
});
}

function renderTypeFilters() {
const container = document.getElementById('typeFilters');
const mobileTypeContainer = document.getElementById('mobileTypeFilters');
typeCategories.forEach(type => {
const btn = document.createElement('button');
btn.className = `category-btn ${state.filters.type === type ? 'active' : ''}`;
btn.textContent = type;
btn.dataset.type = type;
btn.addEventListener('click', () => filterByType(type));
container.appendChild(btn);

if (mobileTypeContainer) {
    const mBtn = document.createElement('button');
    mBtn.className = `category-btn ${state.filters.type === type ? 'active' : ''}`;
    mBtn.textContent = type;
    mBtn.dataset.type = type;
    mBtn.addEventListener('click', () => {
        filterByType(type);
        document.getElementById('mobileNav')?.classList.remove('active');
    });
    mobileTypeContainer.appendChild(mBtn);
}
});
}

function filterByCategory(category) {
state.filters.category = category;
localStorage.setItem('wow_filters', JSON.stringify(state.filters));

document.querySelectorAll('.category-btn').forEach(btn => {
btn.classList.toggle('active', btn.dataset.category === category);
});

document.querySelectorAll('.color-filter').forEach(btn => {
btn.classList.toggle('active', btn.dataset.color === state.filters.color);
});

document.querySelectorAll('.type-filters .category-btn').forEach(btn => {
btn.classList.toggle('active', btn.dataset.type === state.filters.type);
});

currentPage = 1;
applyFilters();
}

function filterByColor(color) {
state.filters.color = color;
localStorage.setItem('wow_filters', JSON.stringify(state.filters));

document.querySelectorAll('.color-filter').forEach(btn => {
btn.classList.toggle('active', btn.dataset.color === color);
});

document.querySelectorAll('.category-btn').forEach(btn => {
btn.classList.toggle('active', btn.dataset.category === state.filters.category);
});

document.querySelectorAll('.type-filters .category-btn').forEach(btn => {
btn.classList.toggle('active', btn.dataset.type === state.filters.type);
});

currentPage = 1;
applyFilters();
}

function filterByType(type) {
state.filters.type = type;
localStorage.setItem('wow_filters', JSON.stringify(state.filters));

document.querySelectorAll('.type-filters .category-btn').forEach(btn => {
btn.classList.toggle('active', btn.dataset.type === type);
});

currentPage = 1;
applyFilters();
}

document.querySelectorAll('.color-filter').forEach(btn => {
btn.addEventListener('click', () => filterByColor(btn.dataset.color));
});

function applyFilters() {
filteredWallpapers = wallpapers.filter(wp => {
const matchesColor = state.filters.color === 'all' || wp.colors.includes(state.filters.color);
const matchesCategory = state.filters.category === 'все' || wp.tags.includes(state.filters.category);
const matchesType = state.filters.type === 'все' || 
    (state.filters.type === 'статичные' && wp.type === 'static') ||
    (state.filters.type === 'живые' && wp.type === 'live') ||
    (state.filters.type === 'телефон' && wp.type === 'phone');
const matchesSearch = state.searchQuery === '' || 
    wp.title.toLowerCase().includes(state.searchQuery) ||
    wp.tags.some(tag => tag.toLowerCase().includes(state.searchQuery));

return matchesColor && matchesCategory && matchesType && matchesSearch;
});

renderWallpapers();
}

function renderWallpapers() {
const grid = document.getElementById('wallpapersGrid');

if (currentPage === 1) {
grid.innerHTML = '';
}

const start = (currentPage - 1) * itemsPerPage;
const end = currentPage * itemsPerPage;
const itemsToShow = filteredWallpapers.slice(start, end);

itemsToShow.forEach((wp, index) => {
const card = createWallpaperCard(wp, index);
grid.appendChild(card);
});

const loadMoreContainer = document.getElementById('loadMoreContainer');
loadMoreContainer.style.display = end >= filteredWallpapers.length ? 'none' : 'flex';
}

const lazyImageObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (!entry.isIntersecting) return;
const img = entry.target;
if (img.dataset.src) {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
}
lazyImageObserver.unobserve(img);
});
}, { rootMargin: '200px 0px' });

function createWallpaperCard(wp, index) {
const card = document.createElement('div');
card.className = 'wallpaper-card lazy-load';
card.style.animationDelay = `${Math.min(index, 12) * 0.05}s`;

const tooltipText = wp.title + (wp.tags.length ? ' · ' + wp.tags.slice(0, 3).join(', ') : '');
card.setAttribute('data-tooltip', tooltipText);

const isFavorited = state.favorites.includes(wp.id);

let mediaContent = '';
if (wp.type === 'live') {
const videoSrc = wp.videoSrc;
const previewSrc = wp.src;
mediaContent = `
    <img data-src="${previewSrc}" alt="${wp.title}" class="preview-img lazy-img"
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
        onload="if(this.src!==this.dataset.src||''){this.parentElement.classList.add('img-loaded')}"
        onerror="this.style.display='none';const v=this.nextElementSibling;if(v){v.preload='metadata';v.load();}">
    <video class="preview-video" loop muted playsinline preload="none" poster="${previewSrc}"
        onloadeddata="this.parentElement.classList.add('img-loaded')">
        <source src="${videoSrc}" type="video/mp4">
    </video>
`;
} else {
mediaContent = `<img data-src="${wp.src}" alt="${wp.title}" class="lazy-img"
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
    onload="if(this.src!==this.dataset.src||''){this.parentElement.classList.add('img-loaded')}"
    onerror="this.src='UI/Лого.svg'; this.parentElement.classList.add('img-loaded')">`;
}

card.innerHTML = `
${mediaContent}
<div class="card-overlay">
    <div class="card-title">${wp.title}</div>
    <div class="card-tags">
        ${wp.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
    </div>
</div>
<div class="card-actions">
    <button class="card-action-btn ${isFavorited ? 'favorited' : ''}" data-id="${wp.id}" onclick="toggleFavorite(event, ${wp.id})">
        <svg viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
    </button>
</div>
`;

card.querySelectorAll('img.lazy-img').forEach(img => {
lazyImageObserver.observe(img);
img.addEventListener('load', () => {
    if (img.src && !img.src.startsWith('data:')) {
        card.classList.add('img-loaded');
    }
}, { once: true });
});

if (wp.type === 'live') {
const video = card.querySelector('.preview-video');
card.addEventListener('mouseenter', () => {
    if (video) video.play().catch(() => {});
});
card.addEventListener('mouseleave', () => {
    if (video) { video.pause(); video.currentTime = 0; }
});
}

if (isPremium(wp.id)) {
card.classList.add('premium');
if (!isUnlocked(wp.id)) {
    card.classList.add('locked');
    const lockOverlay = document.createElement('div');
    lockOverlay.className = 'premium-lock-overlay';
    lockOverlay.innerHTML = `
        <div class="premium-lock-icon">🔒</div>
        <button class="premium-price-badge">${getPremiumPrice(wp.id)} кубиков</button>
    `;
    card.appendChild(lockOverlay);
}
}

card.addEventListener('click', (e) => {
if (e.target.closest('.card-action-btn')) return;
if (isPremium(wp.id) && !isUnlocked(wp.id)) {
    openPremiumModal(wp);
    return;
}
window.location.href = `card.html?id=${wp.id}`;
});

return card;
}

function loadMore() {
const grid = document.getElementById('wallpapersGrid');
const currentCount = grid.children.length;
const totalCount = filteredWallpapers.length;

if (currentCount >= totalCount) {
return;
}

currentPage++;
renderWallpapers();

setTimeout(() => {
isLoadingMore = false;
}, 500);
}

function toggleFavorite(event, id) {
event.stopPropagation();
const btn = event.target.closest('.card-action-btn');
const card = event.target.closest('.wallpaper-card');
const index = state.favorites.indexOf(id);

if (index > -1) {
state.favorites.splice(index, 1);
localStorage.setItem('wow_favorites', JSON.stringify(state.favorites));
if (btn) btn.classList.remove('favorited');
} else {
state.favorites.push(id);
localStorage.setItem('wow_favorites', JSON.stringify(state.favorites));
if (btn) btn.classList.add('favorited');
}
updateFavoritesCount();
}

function updateFavoritesCount() {
document.getElementById('favoritesCount').textContent = state.favorites.length;
}

function openFavoritesModal() {
const modal = document.getElementById('favoritesModal');
const grid = document.getElementById('favoritesGrid');

grid.innerHTML = '';

const favoriteWallpapers = wallpapers.filter(wp => state.favorites.includes(wp.id));

if (favoriteWallpapers.length === 0) {
grid.innerHTML = '<p style="color: white; text-align: center; grid-column: 1/-1;">Нет избранных обоев</p>';
} else {
favoriteWallpapers.forEach(wp => {
    const card = createWallpaperCard(wp, 0);
    grid.appendChild(card);
});
}

modal.classList.add('active');
}

function openLoginModal() {
const modal = document.getElementById('loginModal');
modal.classList.add('active');
}

function openImageModal(id) {
const wp = wallpapers.find(w => w.id === id);
if (!wp) return;

const modal = document.getElementById('imageModal');
const container = document.getElementById('modalImageContainer');

container.innerHTML = `<img src="${wp.src}" alt="${wp.title}">`;
modal.classList.add('active');
}

function closeModal(modalId) {
document.getElementById(modalId).classList.remove('active');
}

function handleLogin(e) {
e.preventDefault();
const login = document.getElementById('loginInput').value;

state.user = { login };
localStorage.setItem('wow_current_user', JSON.stringify(state.user));

checkUserLogin();
closeModal('loginModal');
document.getElementById('loginForm').reset();
}

function handleLogout() {
state.user = null;
localStorage.removeItem('wow_current_user');
checkUserLogin();
}

function checkUserLogin() {
const userAvatar = document.getElementById('userAvatar');

if (state.user) {
userAvatar.classList.add('logged-in');
} else {
userAvatar.classList.remove('logged-in');
}
}

function openUserMenu() {
if (confirm('Вы хотите выйти из аккаунта?')) {
handleLogout();
}
}

function handleFlashlight(e) {
const flashlight = document.getElementById('flashlight');
flashlight.style.left = e.clientX + 'px';
flashlight.style.top = e.clientY + 'px';
flashlight.classList.add('active');

clearTimeout(window.flashlightTimeout);
window.flashlightTimeout = setTimeout(() => {
flashlight.classList.remove('active');
}, 100);
}

function handleHotkeys(e) {
if (e.key === 'Backspace' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
if (window.history.length > 1) {
    window.history.back();
}
}

if (e.code === 'Space') {
const video = document.querySelector('#imageModal video');
if (video) {
    e.preventDefault();
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}
}
}

function handleVisibilityChange() {
const video = document.querySelector('#imageModal video');

if (document.hidden && video) {
video.pause();
document.title = '⏸ Пауза - World of Wallpaper';
} else if (!document.hidden && video) {
document.title = 'World of Wallpaper - Поиск обоев для компьютера';
}
}

function handleLazyLoad() {
}

document.addEventListener('DOMContentLoaded', init);

let currentQuizQuestion = null;

const russianQuestions = [
{ q: 'Какой язык программирования создал Гвидо ван Россум?', a: ['Python', 'JavaScript', 'Java', 'C++'], c: 'Python', cat: 'технологии' },
{ q: 'В каком году был создан интернет (WWW)?', a: ['1989', '1991', '1985', '1995'], c: '1989', cat: 'технологии' },
{ q: 'Какая планета самая большая в Солнечной системе?', a: ['Юпитер', 'Сатурн', 'Нептун', 'Уран'], c: 'Юпитер', cat: 'космос' },
{ q: 'Кто нарисовал Мону Лизу?', a: ['Леонардо да Винчи', 'Микеланджело', 'Рафаэль', 'Боттичелли'], c: 'Леонардо да Винчи', cat: 'искусство' },
{ q: 'Какой элемент имеет химический символ "Au"?', a: ['Золото', 'Серебро', 'Аргон', 'Алюминий'], c: 'Золото', cat: 'наука' },
{ q: 'Сколько континентов на Земле?', a: ['7', '6', '5', '8'], c: '7', cat: 'география' },
{ q: 'Какой металл является жидким при комнатной температуре?', a: ['Ртуть', 'Бром', 'Натрий', 'Калий'], c: 'Ртуть', cat: 'наука' },
{ q: 'Кто написал "Войну и мир"?', a: ['Толстой', 'Достоевский', 'Чехов', 'Пушкин'], c: 'Толстой', cat: 'литература' },
{ q: 'Какой самый длинный период в истории России?', a: ['Империя', 'Русское царство', 'СССР', 'Киевская Русь'], c: 'Империя', cat: 'история' },
{ q: 'Какая столица Австралии?', a: ['Канберра', 'Сидней', 'Мельбурн', 'Брисбен'], c: 'Канберра', cat: 'география' },
{ q: 'Сколько костей в тел�� взрослого человека?', a: ['206', '186', '226', '196'], c: '206', cat: 'наука' },
{ q: 'Какой цвет получается при смешивании синего и желтого?', a: ['Зеленый', 'Фиолетовый', 'Оранжевый', 'Коричневый'], c: 'Зеленый', cat: 'наука' },
{ q: 'В каком году человек впервые полетел в космос?', a: ['1961', '1959', '1965', '1969'], c: '1961', cat: 'космос' },
{ q: 'Какая река самая длинная в мире?', a: ['Нил', 'Амазонка', 'Янцзы', 'Миссисипи'], c: 'Нил', cat: 'география' },
{ q: 'Кто был первым президентом США?', a: ['Вашингтон', 'Джефферсон', 'Адамс', 'Франклин'], c: 'Вашингтон', cat: 'история' },
{ q: 'Какой орган отвечает за перекачивание крови?', a: ['Сердце', 'Легкие', 'Печень', 'Почки'], c: 'Сердце', cat: 'наука' },
{ q: 'Сколько планет в Солнечной системе?', a: ['8', '9', '7', '10'], c: '8', cat: 'космос' },
{ q: 'Какой самый маленький океан?', a: ['Северный Ледовитый', 'Атлантический', 'Тихий', 'Индийский'], c: 'Северный Ледовитый', cat: 'география' },
{ q: 'Кто изобрел лампочку?', a: ['Эдисон', 'Тесла', 'Маркони', 'Белл'], c: 'Эдисон', cat: 'технологии' },
{ q: 'Какой язык используют для стилей веб-страниц?', a: ['CSS', 'HTML', 'Python', 'Java'], c: 'CSS', cat: 'технологии' },
{ q: 'В каком году началась Вторая Мировая война?', a: ['1939', '1941', '1938', '1945'], c: '1939', cat: 'история' },
{ q: 'Какой самый твердый минерал?', a: ['Алмаз', 'Рубин', 'Сапфир', 'Изумруд'], c: 'Алмаз', cat: 'наука' },
{ q: 'Кто нарисовал "Звездную ночь"?', a: ['Ван Гог', 'Моне', 'Пикассо', 'Дали'], c: 'Ван Гог', cat: 'искусство' },
{ q: 'Какой газ составляет большую часть воздуха?', a: ['Азот', 'Кислород', 'Углекислый газ', 'Водород'], c: 'Азот', cat: 'наука' },
{ q: 'Сколько хромосом в клетке человека?', a: ['46', '44', '48', '42'], c: '46', cat: 'наука' },
{ q: 'Какая страна изобрела интернет (ARPANET)?', a: ['США', 'Великобритания', 'Франция', 'Германия'], c: 'США', cat: 'технологии' },
{ q: 'В каком году пал Берлинская стена?', a: ['1989', '1985', '1991', '1993'], c: '1989', cat: 'история' },
{ q: 'Какой океан самый глубокий?', a: ['Тихий', 'Атлантический', 'Индийский', 'Северный Ледовитый'], c: 'Тихий', cat: 'география' },
{ q: 'Кто был первым человеком на Луне?', a: ['Армстронг', 'Олдрин', 'Гагарин', 'Титов'], c: 'Армстронг', cat: 'космос' },
{ q: 'Какой самый распространенный язык в мире?', a: ['Китайский', 'Английский', 'Испанский', 'Хинди'], c: 'Китайский', cat: 'география' },
{ q: 'Сколько длится футбольный матч?', a: ['90 минут', '80 минут', '120 минут', '45 минут'], c: '90 минут', cat: 'спорт' },
{ q: 'Какой фрукт является символом власти в Японии?', a: ['Персик', 'Яблоко', 'Хурма', 'Слива'], c: 'Персик', cat: 'культура' },
{ q: 'Кто написал "Преступление и наказание"?', a: ['Достоевский', 'Толстой', 'Чехов', 'Пушкин'], c: 'Достоевский', cat: 'литература' },
{ q: 'Какой инструмент измеряет землетрясения?', a: ['Сейсмограф', 'Барометр', 'Термометр', 'Гигрометр'], c: 'Сейсмограф', cat: 'наука' },
{ q: 'В каком году был основан Москвы?', a: ['1147', '1223', '988', '1066'], c: '1147', cat: 'история' },
{ q: 'Какая планета известна как "Красная планета"?', a: ['Марс', 'Венера', 'Юпитер', 'Сатурн'], c: 'Марс', cat: 'космос' },
{ q: 'Сколько игроков в футбольной команде?', a: ['11', '9', '12', '10'], c: '11', cat: 'спорт' },
{ q: 'Какой язык программирования для фронтенда?', a: ['JavaScript', 'Python', 'C++', 'Java'], c: 'JavaScript', cat: 'технологии' },
{ q: 'Какой самый большой орган человеческого тела?', a: ['Кожа', 'Печень', 'Мозг', 'Легкие'], c: 'Кожа', cat: 'наука' },
{ q: 'В каком году распался СССР?', a: ['1991', '1989', '1993', '1995'], c: '1991', cat: 'история' },
{ q: 'Какой элемент обозначается символом "O"?', a: ['Кислород', 'Золото', 'Осмий', 'Олово'], c: 'Кислород', cat: 'наука' }
];
let quizIndex = 0;
let fetchedQuizQuestions = [];
let quizFetchInProgress = false;

async function fetchTriviaQuestions() {
if (quizFetchInProgress) return;
quizFetchInProgress = true;
try {
const res = await fetch('https://opentdb.com/api.php?amount=30&type=multiple&difficulty=medium');
if (!res.ok) throw new Error('API error');
const data = await res.json();
if (data.response_code === 0 && data.results.length > 0) {
fetchedQuizQuestions = data.results.map(item => {
const allAnswers = [...item.incorrect_answers, item.correct_answer];
for (let i = allAnswers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
}
return {
    q: decodeHtmlEntities(item.question),
    a: allAnswers.map(decodeHtmlEntities),
    c: decodeHtmlEntities(item.correct_answer),
    cat: item.category
};
});
}
} catch {
} finally {
quizFetchInProgress = false;
}
}

function decodeHtmlEntities(str) {
const txt = document.createElement('textarea');
txt.innerHTML = str;
return txt.value;
}

function getQuizPool() {
return fetchedQuizQuestions.length > 0 ? fetchedQuizQuestions : russianQuestions;
}

function openQuizModal() {
const modal = document.getElementById('quizModal');
modal.classList.add('active');
fetchTriviaQuestions().then(() => {
const pool = getQuizPool();
quizIndex = Math.floor(Math.random() * pool.length);
displayRussianQuestion();
});
}

function closeQuizModal() {
const modal = document.getElementById('quizModal');
modal.classList.remove('active');
resetQuiz();
}

function resetQuiz() {
document.getElementById('quizQuestion').textContent = '';
document.getElementById('quizOptions').innerHTML = '';
document.getElementById('quizResult').textContent = '';
document.getElementById('quizResult').className = 'quiz-result';
document.getElementById('quizNextBtn').classList.add('hidden');
}

function displayRussianQuestion() {
const pool = getQuizPool();
const questionEl = document.getElementById('quizQuestion');
const optionsEl = document.getElementById('quizOptions');

const q = pool[quizIndex % pool.length];
questionEl.textContent = q.q;

const shuffled = [...q.a];
for (let i = shuffled.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}

optionsEl.innerHTML = '';
shuffled.forEach(answer => {
const btn = document.createElement('button');
btn.className = 'quiz-option';
btn.textContent = answer;
btn.addEventListener('click', () => selectAnswer(btn, answer, q.c));
optionsEl.appendChild(btn);
});
}

function selectAnswer(btn, selected, correct) {
const options = document.querySelectorAll('.quiz-option');
options.forEach(opt => opt.disabled = true);

const resultEl = document.getElementById('quizResult');

if (selected === correct) {
btn.classList.add('correct');
resultEl.textContent = 'Верно! +5';
resultEl.className = 'quiz-result correct';
addCubes(5);
} else {
btn.classList.add('wrong');
options.forEach(opt => {
    if (opt.textContent === correct) opt.classList.add('correct');
});
resultEl.textContent = 'Неверно! Попробуйте ещё раз.';
resultEl.className = 'quiz-result wrong';
}

document.getElementById('quizNextBtn').classList.remove('hidden');
}

function addCubes(amount) {
const current = parseInt(localStorage.getItem('wow_cubes') || '0', 10);
localStorage.setItem('wow_cubes', current + amount);
updateCubesDisplay();
}

function getCubes() {
return parseInt(localStorage.getItem('wow_cubes') || '0', 10);
}

function updateCubesDisplay() {
const cubesCount = document.getElementById('cubesCount');
if (cubesCount) {
cubesCount.textContent = getCubes();
}
}

document.getElementById('closeQuizModal')?.addEventListener('click', closeQuizModal);
document.getElementById('quizNextBtn')?.addEventListener('click', () => {
quizIndex = (quizIndex + 1) % getQuizPool().length;
document.getElementById('quizResult').textContent = '';
document.getElementById('quizResult').className = 'quiz-result';
document.getElementById('quizNextBtn').classList.add('hidden');
displayRussianQuestion();
});
document.addEventListener('DOMContentLoaded', initQuantumCube);

function initQuantumCube() {
const container = document.getElementById('quantum-cube-container');
if (!container) return;

if (typeof THREE === 'undefined' || typeof THREE.GLTFLoader === 'undefined') {
return;
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(30, 30);
container.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xB594FF, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xB594FF, 1, 100);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

camera.position.z = 3;

const loader = new THREE.GLTFLoader();

loader.load('quantum_cube.glb', 
function(gltf) {
    const model = gltf.scene;
    model.scale.set(0.1, 0.1, 0.1);
    scene.add(model);
    
    function animate() {
        requestAnimationFrame(animate);
        model.rotation.x += 0.01;
        model.rotation.y += 0.02;
        renderer.render(scene, camera);
    }
    animate();
},
undefined,
function() {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshPhongMaterial({ 
        color: 0xB594FF,
        transparent: true,
        opacity: 0.9,
        wireframe: true
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    
    function animate() {
        requestAnimationFrame(animate);
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.02;
        renderer.render(scene, camera);
    }
    animate();
}
);
}
const tooltip = document.createElement('div');
tooltip.id = 'card-tooltip';
tooltip.style.cssText = `
position: fixed;
background: rgba(20,14,40,0.95);
color: #fff;
font-size: 12px;
font-family: 'Roboto', sans-serif;
padding: 7px 12px;
border-radius: 8px;
border: 1px solid rgba(126,83,255,0.4);
box-shadow: 0 4px 16px rgba(0,0,0,0.5);
pointer-events: none;
opacity: 0;
transition: opacity 0.18s ease;
z-index: 9999;
max-width: 220px;
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
`;
document.body.appendChild(tooltip);

document.getElementById('wallpapersGrid').addEventListener('mouseover', e => {
const card = e.target.closest('[data-tooltip]');
if (!card) return;
tooltip.textContent = card.dataset.tooltip;
tooltip.style.opacity = '1';
});

document.getElementById('wallpapersGrid').addEventListener('mousemove', e => {
tooltip.style.left = (e.clientX + 14) + 'px';
tooltip.style.top  = (e.clientY - 36) + 'px';
});

document.getElementById('wallpapersGrid').addEventListener('mouseout', e => {
if (!e.target.closest('[data-tooltip]')) return;
tooltip.style.opacity = '0';
});