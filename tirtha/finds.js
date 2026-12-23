// Tirtha v27: a temple can have several cards (array). v25: checked stories that need their own card on a temple page. Photos are bundled (Commons, CC0).
const FINDS={
 "Q916943":[{icon:"🥛",title:"The king and the buttermilk lady",
  text:["Local tradition tells it like this. While Rajaraja Chola was building the Big Temple, an old woman called Azhagi brought the workers buttermilk every day. When the builders needed one last huge stone for the top of the tower, she offered the one lying outside her house.",
   "The night the temple was finished, Shiva came in the king's dream and said he was happy in the shade of Azhagi's stone. The king woke up and had to ask who Azhagi was. Then he went to meet her himself, and made a pond in her name. A pond called Azhagi Kulam is still there in Thanjavur; residents had it restored in 2023.",
   "The story is a legend. What is carved on the temple walls is the king's own order: that his gifts, his elder sister's, his queens' and those of other donors should all be engraved on the stone."],
  imgs:[],
  src:[["Azhagi's story, as told locally","https://naadopaasana.wordpress.com/2020/05/03/the-making-of-brihadishwara-temple-tower/"],["Azhagi Kulam restored, DT Next (2023)","https://www.dtnext.in/news/tamilnadu/thanks-to-residents-chola-era-azhagi-kulam-gets-new-lease-of-life-731803"],["The king's order, South Indian Inscriptions vol. 2, no. 1","https://www.whatisindia.com/inscriptions/south_indian_inscriptions/volume_2/no_1_north_west_walls_upper_tier.html"]]},
 {title:"Two paintings, one wall",
  text:["For about 300 years, the dark passage around the sanctum showed paintings from the Nayak period (16th–17th century).",
   "On 9 April 1931, S. K. Govindaswami, a 28-year-old history lecturer at Annamalai University, was checking that passage with a small pressure lamp. On the western wall the painted plaster was cracked. He touched it, it crumbled, and underneath were the Chola paintings, made when the temple was built around 1010.",
   "He wrote to The Hindu the next day, and it printed his account on 11 April 1931. In the first clean-up the upper Nayak layer was destroyed. From the 1970s a method was used to lift the Nayak paintings off and keep them, and they are now shown in the temple museum. The Chola paintings stay on the wall where they were found."],
  imgs:[["img/thanjavur_nayak.jpg","Top layer: a Nayak-period painting, now in the temple museum","Wuselig, CC0, Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Brihadisvara_Temple-Museum-Najak_frescos-WUS-03490.jpg"],
        ["img/thanjavur_chola.jpg","Underneath: Chola painting of Shiva as Tripurantaka (photo-digitised copy shown in the museum)","Wuselig, CC0, Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Brihadisvara_Temple-Museum-Chola_frescos-Tripurantaka-WUS-03487.jpg"]],
  src:[["A. Srivathsan, The Hindu (2010), quoting Govindaswami's 1931 letter","https://savitri.in/blogs/light-of-supreme/an-exciting-discovery-and-a-1931-scoop-for-the-hindu-by-a-srivathsan"]]}]
};
function findHTML(t){ return [].concat(FINDS[t.id]||[]).map(findCard).join("") }
function findCard(f){
 return `<div class="find"><b>${f.icon||"🖼️"} ${esc(f.title)}</b>${f.text.map(p=>`<p>${esc(p)}</p>`).join("")}
  ${f.imgs.length?`<div class="findimgs">${f.imgs.map(i=>`<figure><img src="${i[0]}" alt="${esc(i[1])}" loading="lazy"><figcaption>${esc(i[1])}<br><a href="${i[3]}" target="_blank" rel="noopener">Photo: ${esc(i[2])}</a></figcaption></figure>`).join("")}</div>`:""}
  <p class="note">Source: ${f.src.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join("; ")}</p></div>` }
