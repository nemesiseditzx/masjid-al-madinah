/**
 * Content for the Masjid Al Madinah site.
 * Every fact here comes from masjidalmadinah.org (captured 25 Dec 2026).
 */
import fs from 'node:fs';

/** Editable settings written by the admin panel (data/site.json). */
export const LIVE_SETTINGS = (() => {
  try {
    return JSON.parse(fs.readFileSync(new URL('./site.json', import.meta.url), 'utf8'));
  } catch {
    return {};
  }
})();

export const SITE = {
  name: 'Masjid Al Madinah',
  short: 'Masjid Al Madinah',
  sub: 'Upper Darby Islamic Center',
  initials: 'UDIC',
  tagline: 'Islamic Center in Upper Darby, PA 19082',
  description:
    'Masjid Al Madinah, Upper Darby Islamic Center — five daily prayers, Jumu’ah, education, dawah and community services at 201 S 69th Street, Upper Darby, PA 19082.',
  address: {
    street: '201 S 69th Street',
    city: 'Upper Darby',
    state: 'PA',
    zip: '19082',
    full: '201 S 69th Street, Upper Darby, PA 19082',
  },
  oldAddress: '6802 Ludlow St, Upper Darby, PA 19082',
  phone: '(610) 352-4313',
  phoneHref: 'tel:+16103524313',
  email: 'mam.udic@gmail.com',
  dawahEmail: 'info@udicpa.org',
  dawahPhone: '484-557-1456',
  dawahPhoneHref: 'tel:+14845571456',
  whatsapp: 'https://chat.whatsapp.com/JOpYePIvHEMI4QQmBLEyf6',
  facebook: 'https://www.facebook.com/masjidalmadinahupperdarby/',
  mapEmbed: 'https://maps.google.com/maps?q=201%20S%2069th%2019082&t=m&z=14&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=201+S+69th+Street+Upper+Darby+PA+19082',
  latitude: 39.9576,
  longitude: -75.2588,
  jummah: {
    bayan: LIVE_SETTINGS.jummah?.bayan || '12:30 PM',
    khutbah: LIVE_SETTINGS.jummah?.khutbah || '1:10 PM',
  },
  founded: 1998,
  incorporated: 1999,
  userCount: 567028,
};

export const PAYPAL = (amount) =>
  `https://www.paypal.com/donate?business=mam.udic%40gmail.com&currency_code=USD${amount ? `&amount=${amount}` : ''}`;

export const NAV = [
  { label: 'Prayer times', href: '/prayer-times/' },
  { label: 'About', href: '/about/' },
  { label: 'Education', href: '/education/' },
  { label: 'Programs', href: '/programs/' },
  { label: 'Events', href: '/events/' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Visit',
    links: [
      { label: 'Prayer times', href: '/prayer-times/' },
      { label: 'Contact & directions', href: '/contact/' },
      { label: 'About the masjid', href: '/about/' },
      { label: 'Services', href: '/services/' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Education', href: '/education/' },
      { label: 'Ramadan', href: '/ramadan/' },
      { label: 'Articles', href: '/articles/' },
      { label: 'Events', href: '/events/' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Programs', href: '/programs/' },
      { label: 'Dawah & outreach', href: '/dawah/' },
      { label: 'New Muslims', href: '/new-muslims/' },
      { label: 'Share with Ummah', href: '/share-with-ummah/' },
    ],
  },
  {
    title: 'Give',
    links: [
      { label: 'Donate', href: '/donate/' },
      { label: 'Improvement project', href: '/services/#improvement' },
      { label: 'Facebook', href: 'https://www.facebook.com/masjidalmadinahupperdarby/', external: true },
      { label: 'WhatsApp community', href: 'https://chat.whatsapp.com/JOpYePIvHEMI4QQmBLEyf6', external: true },
    ],
  },
];

export const ACTIVITIES = [
  { icon: 'mosque', title: 'Daily Prayers', text: 'Five daily prayers and Jumu’ah, open every day.' },
  { icon: 'star', title: 'Jumu’ah Prayer', text: 'Bayan 12:30 PM · Khutbah 1:10 PM.' },
  { icon: 'moon', title: 'Eid Prayers', text: 'Eid al-Fitr and Eid al-Adha congregations.' },
  { icon: 'book', title: 'Tafsir, Fiqh & Hadith', text: 'Weekly programs for the community.' },
  { icon: 'users', title: 'Visitation', text: 'Daily and weekly visits to local Muslim brothers.' },
  { icon: 'school', title: 'Children’s Education', text: 'Islamic education for Muslim children.' },
  { icon: 'bookOpen', title: 'Adult Classes', text: 'Qur’an, tajwid and seerah for adults.' },
  { icon: 'globe', title: 'Interfaith Events', text: 'Open houses, tours and dialogue.' },
  { icon: 'heart', title: 'Dawah Programs', text: 'Outreach, new Muslim support and materials.' },
];

export const SERVICES = [
  {
    id: 'daily-prayers',
    icon: 'mosque',
    title: 'Daily Prayers',
    text: 'Masjid Al Madinah is open every day for the five daily prayers and Jumu’ah prayer.',
  },
  {
    id: 'classes',
    icon: 'book',
    title: 'Classes',
    text: 'Daily and weekly classes are held for both adults and children. Learn to memorize the Quran, tajwid, seerah and more.',
  },
  {
    id: 'marriage',
    icon: 'heart',
    title: 'Marriage Services',
    text: 'Masjid Al Madinah provides marriage services including counseling and Nikah services. Prior appointment is requested with the Imam.',
  },
  {
    id: 'youth-family',
    icon: 'users',
    title: 'Youth & Family Issues',
    text: 'Parenting is hard. There are ways to keep structure and happiness in the family while teaching children respect, discipline and building character.',
  },
  {
    id: 'funeral',
    icon: 'flower',
    title: 'Funeral Services',
    text: 'Masjid Al Madinah is committed to providing quality service and guidance to all Muslims by fulfilling the religious duties of performing proper Islamic burial for their deceased.',
  },
  {
    id: 'improvement',
    icon: 'building',
    title: 'Improvement Project',
    text: 'The masjid continues its improvement projects — dome installation and lighting, air-conditioning, roof replacement, lower level renovation, the second floor bathroom relocation, the parking lot, wall, gate and fencing, and the awning.',
  },
];

export const IMPROVEMENTS = [
  'Dome installation and lighting',
  'Air-conditioning',
  'Roof replacement',
  'Lower level renovation',
  'Second floor bathroom relocation',
  'Parking lot, wall, gate and fencing',
  'Awning',
];

export const EVENTS = [
  { title: 'Understanding Existence Series', date: 'Saturdays, October 2022', iso: '2022-10', tag: 'Series' },
  { title: 'Meet & Greet Delco Newly Elected Officials', date: 'Saturday, February 15, 2020', iso: '2020-02-15', tag: 'Community' },
  { title: 'Qirat Night', date: 'Saturday, October 5, 2019', iso: '2019-10-05', tag: 'Qur’an' },
  { title: 'Family Night — Lecture on Eating Halal by NY Shariah Board', date: 'Saturday, March 16, 2019', iso: '2019-03-16', tag: 'Lecture' },
  { title: 'Community Appreciation BBQ', date: 'Sunday, July 29, 2018', iso: '2018-07-29', tag: 'Community' },
  { title: 'Eid Festival Annual Picnic', date: 'Sunday, June 24, 2018', iso: '2018-06-24', tag: 'Eid' },
  { title: 'Eid al-Fitr', date: 'Friday, June 15, 2018', iso: '2018-06-15', tag: 'Eid' },
  { title: 'Upper Darby Mayor Iftar', date: 'Thursday, May 24, 2018', iso: '2018-05-24', tag: 'Iftar' },
  { title: 'Qur’an Competition Award Ceremony', date: 'Sunday, May 13, 2018', iso: '2018-05-13', tag: 'Qur’an' },
];

export const PLAYLISTS = [
  { lang: 'Arabic', label: 'Quran in Arabic Only', id: 'PL9DE754DA1ABF407F', note: 'Recitation in Arabic' },
  { lang: 'English', label: 'Quran in English', id: 'PLF-AzhmyjY8zQpX1-5y--Yh5WviWhFYBM', note: 'Translation and tafsir' },
  { lang: 'Urdu', label: 'Quran in Urdu', id: 'PLsm58aQ2-561xCO0ZrYiUGh89m_9qZYSW', note: 'Urdu translation' },
  { lang: 'Bangla', label: 'Quran in Bangla Only', id: 'PL15B68DBD8E617E0B', note: 'Bangla translation' },
  { lang: 'West African', label: 'Quran in West African', id: 'PLmnSnSHRyMOxYacUpB7MsKx9nrlVbNzJd', note: 'West African recitation' },
];

export const QURAN_PLAYLIST_URL = (id) => `https://www.youtube.com/playlist?list=${id}`;

export const GALLERY = [
  { src: '/assets/img/gallery-08.jpg', alt: 'Row of ornate Quran volumes on a shelf' },
  { src: '/assets/img/gallery-12.jpg', alt: 'Open Quran resting on a wooden stand over blue cloth' },
  { src: '/assets/img/gallery-09.jpg', alt: 'White tiled ablution room with a row of faucets and benches' },
  { src: '/assets/img/gallery-11.jpg', alt: 'Community room with chairs along the wall, carpet and a wall-mounted TV' },
  { src: '/assets/img/dawah-5.jpg', alt: 'A crowded community hall with people seated at tables' },
  { src: '/assets/img/dawah-2.jpg', alt: 'Buffet table with fruit platters and pastries at a community gathering' },
  { src: '/assets/img/school-quran.jpg', alt: 'An open Quran illuminated by a glowing lantern' },
  { src: '/assets/img/gallery-10.jpg', alt: 'Office desk with black chair and framed Arabic calligraphy' },
];

export const ABOUT = {
  founded: 'Masjid Al Madinah was founded in the summer of 1998 by several Muslim Americans living in Delaware County, PA. Most of the founders took residence in this county because they felt it provided a good environment to raise a family. In Upper Darby Township, the Muslim community is very diverse and composed of both local and immigrant Muslims. Immigrant Muslims come from Asia, Africa, the Middle East, the Islands and Europe.',
  earlyDays:
    'Before buying what would later become Masjid Al Madinah, several founders prayed Isha Salaat at the houses of Brothers Sheikh Siddique and Yasin Babu, then moved to the basement of Brother Mohammad Fazle Samad Arif’s house at 155 Over Hill Road for several months.',
  ludlow:
    'Masjid Al Madinah, 6800 Ludlow Street, was purchased in May 1999 through a county auction. The purchase price was $22,650.00. With the Almighty’s guidance, and the foresight and wisdom of the founding brothers, Masjid Al Madinah was incorporated.',
  founders: [
    'Mohammad Fazle Samad',
    'Sheikh Siddique',
    'Mehboob Sharif',
    'Dr. Selim Aziz',
    'Kamal Rahman',
    'Nazmul Hossain',
    'Alauddin Patwary',
    'Iftekhar Hossain',
    'Yasin Babu',
    'Salauddin Chowdhury',
    'Idris Bhuyan',
    'Dr. Khalid Lodi',
    'Saleem Thomson',
    'Mohamed Majeed',
    'Piar Mohammad',
  ],
  bank:
    'In 2013, the Masjid Committee identified a bank building for sale at 201 South 69th Street in Upper Darby, with 15,000 square feet of total area across three floors. The property was purchased for $825,000 on February 7, 2014. An additional $425,000 was spent to renovate and bring the facility into compliance with existing rules and regulations. On July 18, 2015, the masjid received the temporary occupancy permit from the Township.',
  presidentQuote:
    'All praise be to Allah for granting us this accomplishment. May Allah reward each and every one who took part in this noble cause. We extend our sincere thanks and gratitude to Mayor Thomas Micozzie of Upper Darby and his administration for their cooperation throughout this project. May Allah continue to guide us to do well and keep us united. We pray and hope the new center will bring a great benefit to our community and serve well the generations to come.',
  president: 'Kamal Rahman, President',
  objectives: [
    'A spacious venue for Daily Salah, Jumu’ah, Taraweeh and Eid Prayers.',
    'An after school program, evening hifz and Quran teaching classes for children and adults, a Sunday Islamic school, a summer education camp and seminars.',
    'Funeral and family counseling services.',
    'Health care for needy families through medical camps.',
    'After school homework services and preparation for high school students for the crucial SAT test.',
    'A focal point for the Muslim community in Upper Darby and other areas.',
  ],
  timeline: [
    { year: '1998', title: 'Founded', text: 'Several Muslim Americans living in Delaware County establish Masjid Al Madinah and pray in each other’s homes.' },
    { year: '1999', title: 'Ludlow Street', text: '6800 Ludlow Street is purchased at a county auction for $22,650 and the masjid is incorporated.' },
    { year: '2013', title: 'A new home is found', text: 'The committee identifies the bank building at 201 South 69th Street — 15,000 sq ft across three floors.' },
    { year: '2014', title: '69th Street purchased', text: 'The property is purchased for $825,000 on February 7, 2014, followed by $425,000 in renovation.' },
    { year: '2015', title: 'Occupancy permit', text: 'The Township grants the temporary occupancy permit on July 18, 2015.' },
  ],
  committee: [
    'Kamal Rahman (President)',
    'Mehboob Sharif (VP)',
    'Sheikh Siddique (VP)',
    'Zaheer Khan (Secretary)',
    'Ziaur Rahman (Treasurer)',
    'Ilyas Ali Khan',
    'Adil Javed',
    'Abdur Rauf',
    'Wasif Qazi',
    'Kazi Sakawat',
    'Ali Ouali',
    'Mohammed Shahid',
    'Mohammad Rahman',
    'Delower Hossain',
    'Alauddin Patwary',
  ],
};

export const EDUCATION = {
  sundaySchool: {
    title: 'Sunday School',
    meta: ['Ages 6–16', 'Boys and girls', 'Sundays 10:00 AM – 1:00 PM', 'September – June'],
    text: 'Masjid Al Madinah offers a weekly Sunday School for children (both boys and girls) from ages 6 to 16. Sunday school starts at 10:00 AM and finishes by 1:00 PM. The academic year runs from September through June.',
    contact: 'Br. Shafiq Siddiqui, Sunday School Principal',
    contactEmail: 'sszakariyya@gmail.com',
    form: 'https://docs.google.com/forms/d/1ijHV_LZwyQRpf1JR1KcI2UnSm6ZucJRZFPtWi8qxmbo/viewform?edit_requested=true',
    formLabel: 'Sunday School Registration Form',
    image: '/assets/img/hero-school.jpg',
    imageAlt: 'Sunday School flyer: Islamic education for our children, ages 6 to 16, Sundays 10:00 AM to 1:00 PM',
  },
  afterSchool: {
    title: 'After School Maktab',
    meta: ['Ages 6–16', 'Boys and girls', '5:00 PM – 7:00 PM'],
    text: 'Masjid Al Madinah offers a weekly After School program for children (both boys and girls) from ages 6 to 16. After School starts at 5:00 PM and finishes at 7:00 PM.',
    contact: 'Hafiz Bilal Hossain, After School Principal',
    contactPhone: '(610) 905-0512',
    form: 'https://docs.google.com/forms/d/1Ml73bNkIOkQ3GvvLEaveSWrdLEEneIhVtPhOvJA8XOo/viewform?edit_requested=true',
    formLabel: 'After School Registration Form',
    image: '/assets/img/hero-quran.jpg',
    imageAlt: 'Free adult Quran class flyer — every Tuesday and Thursday after Isha prayer',
  },
  online: {
    title: 'Online Qur’an Class for Adults',
    meta: ['Monday – Thursday', '5:00 PM – 6:00 PM', 'No admission fee'],
    text: 'Masjid Al-Madinah offers an online Qur’an class for adults during Ramadan, Monday to Thursday from 5:00 PM to 6:00 PM. Sign up online and the log-in information will be sent to your email. No admission fee is required.',
    form: 'https://bit.ly/3cSZw8S',
    formLabel: 'Sign up for the online class',
  },
  classes: [
    { title: 'Qur’an, tajwid & seerah', text: 'Daily and weekly classes for adults and children — learn to memorize the Quran, tajwid, seerah and more.' },
    { title: 'Weekly Tafsir, Fiqh & Hadith', text: 'Regular programs at the masjid for the whole community.' },
    { title: 'Seerah classes', text: 'The life and lessons of Prophet Muhammad ﷺ — every Saturday after Maghrib.' },
    { title: 'Quranic Arabic 101', text: 'An introduction to the Arabic of the Qur’an for adults.' },
    { title: 'Adult Qur’an class', text: 'Free adult Qur’an class every Tuesday and Thursday after Isha prayer. All adults welcome.' },
  ],
};

export const DAWAH = {
  objective: 'The objective of the Dawah Program is to promote a better understanding of the Islamic faith.',
  purposes: [
    'To establish peace and justice for people of all faiths.',
    'To create a better sense of understanding of Islam and Muslims.',
    'To promote an accurate understanding of Islam.',
    'To build bridges through positive dialogue between UDIC and other communities.',
    'To enhance and strengthen unity through a proper and comprehensive understanding of Islam within our own community.',
  ],
  projects: ['Mosque Open Houses', 'Interfaith Events', 'Outreach Program for Colleges & High Schools', 'Mosque Tours and Services'],
  tourText: 'Contact us to schedule a tour of our mosque, or to observe services for educational purposes.',
  playlists: [
    { id: 'PLJiOTimb_z_yWc1KcBpkZIW25ThmaNO8y', label: 'Videos on Islam and Muslims' },
    { id: 'PL-eVL83Y41ivlDjW2uxlvzUnCGrJVDPAC', label: 'Dawah & outreach' },
    { id: 'PLmnSnSHRyMOxdEJW2_XCWklbpaFZuTTRo', label: 'Interfaith & community' },
  ],
  videos: [
    'Intro to Islam by Oprah Winfrey Network',
    'Introduction to Islam by CrashCourse Channel',
    'Introduction to Islam by a Christian Professor',
    'Intro to Early Islam by a Jewish Historian',
    'Articles of Islamic Faith by Hamza Yusuf 1',
    'Articles of Islamic Faith by Hamza Yusuf 2',
    'Miraculous Ring Composition of Qur’an',
    'Miraculous Kaaba and Reasons why it is important',
    'SU/KU Mathematics Professor’s Journey to Accepting Islam 1',
    'SU/KU Mathematics Professor’s Journey to Accepting Islam 2',
    'Temple University Professor Introduces the Life of Prophet 1',
    'Temple University Professor Introduces the Life of Prophet 2',
    'Dr. Jeffrey Lang’s Struggle to Surrender',
    'Dr. Jeffrey Lang gives advice to winning younger generations back',
    'The Meaning of Life — Muslim Spoken Word',
    'Collection of Dr. Jeffrey Lang’s Videos',
    'Video clips of the Hollywood movie “The Message”',
  ],
  smsNote: 'Text message any video suggestions to 610-203-9954.',
};

export const NEW_MUSLIMS = {
  whyIslam: 'https://www.whyislam.org/',
  embrace: 'https://embracereverts.org/',
  embraceFacebook: 'https://www.facebook.com/embrace.icna',
  organizer: {
    name: 'Daniel S. Robolz',
    role: 'Southeast PA Representative, Embrace Reverts',
    phone: '610-823-2721',
    email: 'embracepa@icna.org',
  },
  certificates: [
    {
      title: 'Conversion Certificate',
      text: 'Download the Conversion Certificate and have it filled out by the local Imam after your conversion or reversion.',
      pdf: 'https://masjidalmadinah.org/wp-content/uploads/2021/03/Islamic-Converstion-Cert.pdf',
      preview: '/assets/img/cert-conversion.jpg',
      previewAlt: 'Certificate of Conversion template with green and gold floral border and shahada text',
    },
    {
      title: 'Marriage Certificate',
      text: 'Download the Marriage Certificate and have it filled out by the local Imam after your legal marriage certificate submission.',
      pdf: 'https://masjidalmadinah.org/wp-content/uploads/2021/03/Marriage-Certificate.pdf',
      preview: '/assets/img/cert-marriage.jpg',
      previewAlt: 'Islamic Marriage Certificate template with floral border, Arabic calligraphy and blank fields',
    },
  ],
};

export const SHARE = {
  drive: 'https://drive.google.com/drive/folders/1IwLRomDVNmPLqvoDLa9nQXoVNjrh1yVl',
  secured: 'https://masjidalmadinah.org/secured-documents/',
  docs: [
    { title: 'Convert / Revert Certificate', href: '/assets/img/cert-conversion.jpg', meta: 'Preview · PDF on the New Muslims page' },
    { title: 'Islamic Marriage Certificate', href: '/assets/img/cert-marriage.jpg', meta: 'Preview' },
    { title: 'Intro to Islam Pamphlet (Dawah)', href: '/assets/img/doc-pamphlet.jpg', meta: 'Pamphlet cover' },
    { title: 'Salat in English (Dawah)', href: '/assets/img/doc-salat.jpg', meta: 'English translation of the prayer' },
    { title: 'Dawah materials & documents', href: 'https://drive.google.com/drive/folders/1IwLRomDVNmPLqvoDLa9nQXoVNjrh1yVl', meta: 'Google Drive folder', external: true },
    { title: 'Secured documents', href: 'https://masjidalmadinah.org/secured-documents/', meta: 'On masjidalmadinah.org', external: true },
  ],
};

export const EMBASSY = {
  slide: '/assets/img/embassy-slide.jpg',
  slideAlt: 'Embassy of Bangladesh consular fees and document requirements table',
  forms: [
    { title: 'No Visa Required Form', href: 'https://masjidalmadinah.org/wp-content/uploads/2019/10/visa_no_visa_endorsement_form.pdf' },
    { title: 'Dual Citizen', href: 'http://www.bdembassyusa.org/uploads/forms/Dual%20Nationality%20Form%20new%20edition.pdf' },
    { title: 'Re-Issue MR Passport — not available in 2022', href: 'http://www.bdembassyusa.org/uploads/MRP%20Related/MRP%20Re-issue%20Application%20Form.pdf' },
  ],
  website: 'http://www.bdembassyusa.org/index.php?page=download-forms',
};

export const VOTE = [
  { title: 'Register to vote', href: 'https://register.vote.org/?partner=111111&campaign=free-tools', text: 'Start a new voter registration with the official vote.org tool.' },
  { title: 'Request an absentee ballot', href: 'https://absentee.vote.org/?partner=111111&campaign=free-tools', text: 'Apply for a mail-in or absentee ballot for your state.' },
  { title: 'Verify your registration', href: 'https://verify.vote.org/?partner=111111&campaign=free-tools', text: 'Check that your registration is active before election day.' },
  { title: 'Election reminders', href: 'https://reminders.vote.org/?partner=111111&campaign=free-tools', text: 'Get dates for primaries, run-offs and general elections.' },
];

export const ARCHIVES = [
  { title: 'Inquirer Article', href: 'https://www.inquirer.com/news/pennsylvania-coronavirus-vaccine-hesitancy-herd-immunity-20210508.html', meta: 'The Philadelphia Inquirer · 2021' },
  { title: 'Donation to Palestinian Cause', href: 'https://youtu.be/UCMBJzTlGlc', meta: 'Video · YouTube' },
  { title: 'Eid-ul-Fitr Video', href: 'https://youtu.be/QJ8dadUNbAQ', meta: 'Video · YouTube' },
  { title: 'Volunteer Appreciation Event', href: 'https://www.youtube.com/watch?v=xSugM1555Y4', meta: 'Video · YouTube' },
];

export const RAMADAN = {
  calendar2023: 'https://masjidalmadinah.org/wp-content/uploads/2023/03/2023-Ramadan-Calendar.png',
  calendar2019: 'https://masjidalmadinah.org/wp-content/uploads/2019/05/Ramadan-2019-Calendar-FINAL-rev-2.jpg',
  calendar2018: 'https://masjidalmadinah.org/wp-content/uploads/2018/05/Masjid-Callender-Final-Copy.png',
  intro:
    'In some circumstances, a Muslim is not able to fulfill his or her religious obligation to fast during the month of Ramadan, or may want to recompense for a broken oath. Fidya and kaffara are two solutions offered that can help a Muslim compensate for not fasting or breaking other obligations — paying fidya or kaffara also benefits members of the community who live in impoverished conditions.',
  introNote:
    'The answers below were derived through consultation of a council of imams who follow the Fiqh Council of North America. Consult your local imam or scholar for more detailed inquiries.',
  fidya: [
    '“Fidya” is a donation type within the Islamic tradition paid by individuals who cannot fulfill the obligation of fasting due to illness or old age. Fidya payments are meant to feed a miskeen (person in need) for each of the fasting days missed, and are equivalent to the price of one meal each for two people or two meals for one person.',
    'The estimated cost, on guidance from the Fiqh Council of North America, is $6–$12 for each day missed, or $180–$360 for all of Ramadan. That price is based on the average cost of a basic meal throughout the country; if you spend more per meal on average, it is permissible to adjust the price accordingly.',
    'If the donor is from a low-income family, he or she should care for the family’s needs first before considering giving a separate fidya donation.',
  ],
  kaffara: [
    '“Kaffara” is also a donation type within the Islamic tradition that provides for individuals who deliberately miss or break a day of fast during the month of Ramadan without a valid reason. According to Islamic guidelines, a person who misses a day of fasting unnecessarily should either fast for 60 consecutive days or feed 60 masakeen (underprivileged people) per day. The estimated cost is $12 per person for 60 people, which equals $720 a day for each missed or broken-fast day.',
    'Beyond Ramadan, kaffara may also be given to recompense for broken oaths or promises. In these cases, 10 masakeen should be fed for each occurrence. The amount paid should be about the average you would pay for a meal — an estimated $12 per person for 10 people, or $120 per broken promise. If the donor is from a low-income family and cannot afford the payment, it is recommended that he or she fast for three days and stay true to his or her word going forward.',
    'Prices are listed on guidance from the Fiqh Council of North America and are calculated on an average. If you typically spend more on a meal, you can adjust the price accordingly.',
  ],
  charities: [
    { title: 'Islamic Relief USA — Ramadan', href: 'http://irusa.org/ramadan/' },
    { title: 'ICNA Relief', href: 'https://www.icnarelief.org/' },
    { title: 'Islamic Relief USA', href: 'http://irusa.org/' },
  ],
  archived: {
    title: 'Masjid Iftar, Dinner and Sahoor Providers',
    note: 'Published by the masjid for Ramadan 2018.',
    rows: [
      ['1', 'Thursday', '5/17', 'Event Committee', 'Event Committee', 'N/A'],
      ['2', 'Friday', '5/18', 'Abdur Sabur Family', 'Sarif Sabur', 'N/A'],
      ['3', 'Saturday', '5/19', 'Bangladesh Woman Society of PA', 'Alauddin Family/Friends', 'N/A'],
      ['4', 'Sunday', '5/20', 'Company GONJ Welfare Society of PA', 'Ali A. Khokon', 'N/A'],
      ['5', 'Monday', '5/21', 'New Punjab Restaurant', 'Hadi Ahmed', 'N/A'],
      ['6', 'Tuesday', '5/22', 'S and S Grocery', 'Tarka Restaurant', 'N/A'],
      ['7', 'Wednesday', '5/23', 'Masjid Waly Jamat', 'Masjid Waly Jamat', 'N/A'],
      ['8', 'Thursday', '5/24', 'Tandoor Indian Grille', 'Shafi Gaffar', 'N/A'],
      ['9', 'Friday', '5/25', 'Abdul Kuddus', 'A <> Z Auto Repair', 'N/A'],
      ['10', 'Saturday', '5/26', 'Upper Darby Sister Group', 'Upper Darby Sister Group', 'N/A'],
      ['11', 'Sunday', '5/27', 'Friends and Family Group', 'Friends and Family Group', 'N/A'],
      ['12', 'Monday', '5/28', 'Khurram Hamid', 'Pak Kashmiri Society', 'N/A'],
      ['13', 'Tuesday', '5/29', 'Rafiqul Islam and Friends', 'Rafiqul Islam and Friends', 'N/A'],
      ['14', 'Wednesday', '5/30', 'Sayed Taleb Imam Chowdhury Abdullah', 'Sayed Taleb Imam Chowdhury Abdullah', 'N/A'],
      ['15', 'Thursday', '5/31', 'Taza Kabab and Curry', 'Taza Bazar', 'N/A'],
      ['16', 'Friday', '6/1', 'Tarek Haider', 'Shafiq Siddiqui', 'N/A'],
      ['17', 'Saturday', '6/2', 'Sherajul Bhuyan', 'MD. Siddiqullah', 'N/A'],
      ['18', 'Sunday', '6/3', 'Bangladesh Society of PA', 'BSP', 'N/A'],
      ['19', 'Monday', '6/4', 'Executive Auto (Ali)', 'Shabazz Family', 'N/A'],
      ['20', 'Tuesday', '6/5', 'Sabir Family', 'Sabir Family', 'N/A'],
      ['21', 'Wednesday', '6/6', 'New York Gyro', 'Kabobeesh Restaurant', 'Marooush Restaurant'],
      ['22', 'Thursday', '6/7', 'Lutful Karim', 'Reas and Friends', 'Jafar Iqbal'],
      ['23', 'Friday', '6/8', 'Organic Group', 'Organic Group', 'Nizam Uddin'],
      ['24', 'Saturday', '6/9', 'PA - Friends', 'PA - Friends', 'Masum Shifuddin Rashed'],
      ['25', 'Sunday', '6/10', 'Bangladesh Taxi Society of Philadelphia', 'BTSP', 'Islam and Babul'],
      ['26', 'Monday', '6/11', 'Community Rx Pharmacy', 'Dilawar and Family', 'Shafiq Siddiqui'],
      ['27', 'Tuesday', '6/12', 'Bhai Bhai Group', 'Bhai Bhai Group', 'N/A'],
      ['28', 'Wednesday', '6/13', 'Dr. Khalid Lodi', 'Dr. Khalid Lodi', 'N/A'],
      ['29', 'Thursday', '6/14', 'TBD', 'TBD', 'N/A'],
    ],
  },
};
