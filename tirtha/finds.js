// Tirtha v25: checked stories that need their own card on a temple page. Photos are bundled (Commons, CC0).
const FINDS={
 "Q916943":{title:"Two paintings, one wall",
  text:["For about 300 years, the dark passage around the sanctum showed paintings from the Nayak period (16th–17th century).",
   "On 9 April 1931, S. K. Govindaswami, a 28-year-old history lecturer at Annamalai University, was checking that passage with a small pressure lamp. On the western wall the painted plaster was cracked. He touched it, it crumbled, and underneath were the Chola paintings, made when the temple was built around 1010.",
   "He wrote to The Hindu the next day, and it printed his account on 11 April 1931. In the first clean-up the upper Nayak layer was destroyed. From the 1970s a method was used to lift the Nayak paintings off and keep them, and they are now shown in the temple museum. The Chola paintings stay on the wall where they were found."],
  imgs:[["img/thanjavur_nayak.jpg","Top layer: a Nayak-period painting, now in the temple museum","Wuselig, CC0, Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Brihadisvara_Temple-Museum-Najak_frescos-WUS-03490.jpg"],
        ["img/thanjavur_chola.jpg","Underneath: Chola painting of Shiva as Tripurantaka (photo-digitised copy shown in the museum)","Wuselig, CC0, Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Brihadisvara_Temple-Museum-Chola_frescos-Tripurantaka-WUS-03487.jpg"]],
  src:[["A. Srivathsan, The Hindu (2010), quoting Govindaswami's 1931 letter","https://savitri.in/blogs/light-of-supreme/an-exciting-discovery-and-a-1931-scoop-for-the-hindu-by-a-srivathsan"]]}
};
function findHTML(t){ const f=FINDS[t.id]; if(!f) return "";
 return `<div class="find"><b>🖼️ ${esc(f.title)}</b>${f.text.map(p=>`<p>${esc(p)}</p>`).join("")}
  <div class="findimgs">${f.imgs.map(i=>`<figure><img src="${i[0]}" alt="${esc(i[1])}" loading="lazy"><figcaption>${esc(i[1])}<br><a href="${i[3]}" target="_blank" rel="noopener">Photo: ${esc(i[2])}</a></figcaption></figure>`).join("")}</div>
  <p class="note">Source: ${f.src.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join("; ")}</p></div>` }
