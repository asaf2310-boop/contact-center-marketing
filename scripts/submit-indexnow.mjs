const endpoint = "https://api.indexnow.org/IndexNow";
const host = "www.allincenter.co.il";
const key = "307f90264ccf430c891c2938f948056d";
const keyLocation = `https://${host}/${key}.txt`;

const urlList = [
  `https://${host}/`,
  `https://${host}/pricing`,
  `https://${host}/about`,
  `https://${host}/ai`,
  `https://${host}/systems`,
  `https://${host}/services`,
  `https://${host}/appointment-management`,
  `https://${host}/appointment-system-therapists-clinics`,
  `https://${host}/appointment-system-hair-beauty-salons`,
  `https://${host}/independent-appointment-system-vs-platform`,
  `https://${host}/tools/appointment-cost-calculator`,
  `https://${host}/restaurant-reservations`,
  `https://${host}/guides`,
  `https://${host}/guides/how-to-choose-appointment-system`,
  `https://${host}/guides/restaurant-reservation-system`,
  `https://${host}/guides/ai-automation-small-business`,
  `https://${host}/guides/seo-ai-visibility-business`,
  `https://${host}/google-ai-visibility`,
  `https://${host}/case-studies`,
  `https://${host}/case-studies/clinic-appointments`,
  `https://${host}/case-studies/optilens-stock`,
  `https://${host}/case-studies/padelo`,
  `https://${host}/partners/sm-comp`,
];

const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

if (!response.ok) {
  const details = await response.text();
  throw new Error(
    `IndexNow submission failed (${response.status} ${response.statusText})${details ? `: ${details}` : ""}`,
  );
}

console.log(`IndexNow accepted ${urlList.length} URLs (${response.status}).`);
