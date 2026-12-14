// @ts-check
import fs from 'node:fs';
const files = [
  ['https://www.ausgrid.com.au/api/outages-map/outages/list?futureDayLimit=0', 'austrid-outages.json'],
  // ['https://www.energex.com.au/static/PRD/ex_map_current_unplanned.geojson', 'energex-unplanned.geojson'],
  // ['https://www.energex.com.au/static/PRD/ex_map_current_planned.geojson', 'energex-planned.geojson'],
  // ['https://www.essentialenergy.com.au/api/outagedata/current','essential-energy.json'],
]

files.forEach(([source, dest]) => {
  const f = fetch(source, {
    "headers": {
      "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
      "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
      "cache-control": "no-cache",
      "pragma": "no-cache",
      "priority": "u=0, i",
      "sec-ch-ua": "\"Chromium\";v=\"146\", \"Not-A.Brand\";v=\"24\", \"Google Chrome\";v=\"146\"",
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": "\"macOS\"",
      "sec-fetch-dest": "document",
      "sec-fetch-mode": "navigate",
      "sec-fetch-site": "none",
      "sec-fetch-user": "?1",
      "upgrade-insecure-requests": "1"
    }
  });
  if (dest.endsWith('json')) {
    f.then(res => {
      console.log('res.status :>> ', res.status);
      return res;
    }).then(res => res.json()).then((json) => {
      fs.writeFile(dest, JSON.stringify(json, undefined, 2), {encoding: 'utf8'}, console.log);
    }).catch(e => {
      console.error(source);
      console.error(e);
      
    });
  } else {
    f.then(res => res.text()).then(text => fs.writeFile(dest, text, {encoding: 'utf8'}, console.log)).catch(console.error);
  }
});
