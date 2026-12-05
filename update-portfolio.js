const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const projects = [
  { num: '01', title: 'Maahima Fashions', url: 'https://maahima-fashions.vercel.app/', host: 'maahima-fashions.vercel.app', img: 'assets/projects/maahima.png' },
  { num: '02', title: 'Surti Law Chamber', url: 'https://surti-law-chamber.vercel.app/', host: 'surti-law-chamber.vercel.app', img: 'assets/projects/surtilaw.png' },
  { num: '03', title: 'BatterBaked', url: 'https://batterbaked.vercel.app/', host: 'batterbaked.vercel.app', img: 'assets/projects/batterbaked.png' },
  { num: '04', title: 'Nutra Black', url: 'https://nutra-black.vercel.app/', host: 'nutra-black.vercel.app', img: 'assets/projects/nutrablack.png' },
  { num: '05', title: 'Neeva Ayurveda', url: 'https://neevaayurveda.com', host: 'neevaayurveda.com', img: 'assets/projects/neeva.png' },
  { num: '06', title: 'Ratnagarbha', url: 'https://ratnagarbha.com/', host: 'ratnagarbha.com', img: 'assets/projects/ratnagarbha.jpg' },
  { num: '07', title: 'Virelith Global', url: 'https://virelithglobal.com/', host: 'virelithglobal.com', img: 'assets/projects/virelith.jpg' },
  { num: '08', title: 'Khushi Exports', url: 'https://khushiexportss.com/', host: 'khushiexportss.com', img: 'assets/projects/khushi.jpg' },
  { num: '09', title: 'Divacare Exim', url: 'https://divacareexim.com/', host: 'divacareexim.com', img: 'assets/projects/divacare.jpg' },
  { num: '10', title: 'RN Syntra Global', url: 'https://rnsyntraglobal.com/', host: 'rnsyntraglobal.com', img: 'assets/projects/rnsyntra.jpg' },
  { num: '11', title: 'Anvit Expo Pvt. Ltd.', url: 'https://anvitexpoprivateltd.com/', host: 'anvitexpoprivateltd.com', img: 'assets/projects/anvit.jpg' },
  { num: '12', title: 'Harvi Universal Exim', url: 'https://harviuniversalexim.com/', host: 'harviuniversalexim.com', img: 'assets/projects/harvi.jpg' },
  { num: '13', title: 'Ugamsetu Exim Solutions', url: 'https://ugamsetueximsolutions.com/', host: 'ugamsetueximsolutions.com', img: 'assets/projects/ugamsetu.jpg' },
  { num: '14', title: 'Shiivnex International', url: 'https://shiivnexinternational.com/', host: 'shiivnexinternational.com', img: 'assets/projects/shiivnex.jpg' },
  { num: '15', title: 'Bansal Export', url: 'https://bansalexport.com/', host: 'bansalexport.com', img: 'assets/projects/bansal.jpg' },
  { num: '16', title: 'Snapilla', url: 'https://snapilla.vercel.app/', host: 'snapilla.vercel.app', img: 'assets/projects/snapilla.jpg' },
  { num: '17', title: 'Akshar', url: 'https://akshar-vert.vercel.app/', host: 'akshar-vert.vercel.app', img: 'assets/projects/akshar.jpg' },
  { num: '18', title: 'Chatrix', url: 'https://chatrix-ten.vercel.app/', host: 'chatrix-ten.vercel.app', img: 'assets/projects/chatrix.jpg' },
  { num: '19', title: 'Frontline Security Solutions', url: 'https://frontlinesecurity-solutions.com', host: 'frontlinesecurity-solutions.com', img: 'assets/projects/frontline.jpg' },
  { num: '20', title: 'Atrivio', url: 'https://atriviofinal.vercel.app/', host: 'atriviofinal.vercel.app', img: 'assets/projects/atrivio.jpg' }
];

let cardsHtml = projects.map(p => `          <!-- ${p.num}: ${p.title} -->
          <article class="live-work-card">
            <div class="live-work-browser">
              <div class="live-work-chrome">
                <span class="lw-dot r"></span><span class="lw-dot y"></span><span class="lw-dot g"></span>
                <span class="lw-url">${p.host}</span>
              </div>
              <div class="live-work-screen">
                <iframe class="live-card-iframe" data-live-url="${p.url}" title="${p.title} Live Website Preview" loading="lazy"></iframe>
              </div>
            </div>
            <div class="live-work-body">
              <div class="live-work-meta">${p.num} / 20 · Live Website</div>
              <h3 class="live-work-title">${p.title}</h3>
              <div class="live-work-actions">
                <button type="button" class="btn-live-preview" data-url="${p.url}" data-title="${p.title}">Live Preview</button>
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-visit-site">Visit Site ↗</a>
              </div>
            </div>
          </article>`).join('\n\n');

const gridStart = '<div class="live-work-grid">';
const gridEnd = '        </div>\n      </div>\n    </section>\n\n    <!-- =========================================================================\n         8. Why Webcraft Section';

const sIdx = html.indexOf(gridStart);
const eIdx = html.indexOf(gridEnd);

if (sIdx !== -1 && eIdx !== -1) {
  html = html.substring(0, sIdx + gridStart.length) + '\n' + cardsHtml + '\n' + html.substring(eIdx);
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('Successfully replaced portfolio cards in index.html!');
} else {
  console.error('Could not find start or end index:', sIdx, eIdx);
}
