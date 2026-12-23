// EDIT YOUR VIDEOS HERE. One line per video.
// file: the video in the assets/videos folder. It plays by itself inside the card.
// poster: the cover photo in the same folder.
// id: the part of the Google Drive link between /d/ and /view. Used only when there is no file.
// home: true also shows it on the homepage. show: false hides it from the website.
const VIDEOS = [
  { id: "1-hy2Q_3lKzRZNgLvBpBgAhFbtE00VF13", file: "enough-fiber.mp4", poster: "enough-fiber.jpg", title: "Do you get enough fiber?", group: "Learn", home: true },
  { id: "12PV3DIZLa9iMtv_CMKGHHGHRfAlzsXwp", file: "healthy-ka-nga.mp4", poster: "healthy-ka-nga.jpg", title: "Healthy ka nga, pero balanced ba?", group: "Learn", home: true },
  { id: "1s6aRdAihRydc0xwvJFaSFFHAjexlLosk", file: "whole-day-productive.mp4", poster: "whole-day-productive.jpg", title: "Whole day productive, kumusta naman ang health mo?", group: "Learn", home: true },
  { id: "1kz8bvFx-u7Q98nBpetkVoJ1NuSVEa_3_", file: "fiber-lang-ba.mp4", poster: "fiber-lang-ba.jpg", title: "Fiber lang ba? May probiotics pa", group: "Learn", home: true },
  { id: "1Kd0gWX-BSPmPENpl-ZspTMkDcNJxEl-K", file: "convenient-way.mp4", poster: "convenient-way.jpg", title: "Busy ka ba araw-araw?", group: "Learn", home: true },
  { id: "1goCVdegZY54jIUlTMysuiKI5y-mF3uC3", file: "bakit-probiotics.mp4", poster: "bakit-probiotics.jpg", title: "Bakit mahalaga ang probiotics?", group: "People" },
  { id: "1rSG_RLVzrOkeFtYYHf93YsN_c1kecgKR", file: "laging-bloated.mp4", poster: "laging-bloated.jpg", title: "Bakit parang laging bloated?", group: "Learn" },

  // WAITING for the video files. Not shown yet.
  { id: "1J02NHSf19AdGVeiguHZNgKPrw0AgCHSm", title: "3 days ka nang hindi nakakadumi?", group: "Learn", cover: true, show: false },
  { id: "1KjZ5X44o2_LzQduc623LLKajldLHgAUn", title: "A closer look at the box", group: "Product", cover: true, show: false },
  { id: "1-iQn7uy4ub1VAyPRuGSc9c26Hb2vJfQm", title: "Fiber Health Plus, part 1", group: "Product", cover: true, show: false },
  { id: "1R7Fo7wfOFSbDVEnbzAeBZbp7wrTHzBb_", title: "Fiber Health Plus, part 2", group: "Product", cover: true, show: false },
  { id: "1wd_yAZtPYK2DtYY3LyjFVlFHGcWgT1De", title: "Fiber Health Plus, part 3", group: "Product", cover: false, show: false },
  { id: "14Jiuqhb5WmgNLK0n0rzqqKlXJyQ8i7qJ", title: "Fiber Health Plus, part 4", group: "Product", cover: false, show: false },
  { id: "1HGQYrpS-H2sP87fY7yeC1jT7LUES4HGT", title: "Fiber Health Plus, part 5", group: "Product", cover: false, show: false },
  { id: "1Vqk--WICbvGosIxFOsej1_nyeIT4paU-", title: "Spectrum Naturale, part 1", group: "Product", cover: false, show: false },

  // HIDDEN because of risky health claims. Ask the client first before you show these.
  { id: "1HZSFOnadhVsVtigZ5FWIxjGKbaqU7K0c", title: "Get to know one ingredient", group: "Learn", cover: true, show: false }, // says fennel helps with bloating and papaya leaf is anti-inflammatory
  { id: "1Q1aYlpSJEqlWNxoSvGLQvDSmdwz80E9u", title: "Testimony", group: "People", cover: true, show: false }, // waistline from 38 to 28, immunity, no chemicals
  { id: "1Suyji1jsOFQLUyBRkK9PYujOLQnUONOm", title: "Fiber talk 1", group: "People", cover: true, show: false }, // diabetes, high blood, cholesterol
  { id: "12pNzidT7ZP05w4d_Vr_dQOT-r_3wKByO", title: "Fiber talk 2", group: "People", cover: true, show: false }, // high blood, cholesterol, sugar
  { id: "1mgJwAOTw210RIT_DD_C3YrKHwkgZ0OUk", title: "Fiber talk 3", group: "People", cover: true, show: false }, // same man in scrubs, not checked yet
  { id: "1FC-_FsO22shq2Kh4otC6ltXbBk6wnqaP", title: "Spectrum Naturale, part 2", group: "Product", cover: false, show: false }, // sugar and cholesterol
  { id: "1cZ2LEuxt_sZwYLkNiGEgBCeumgZ7KdH-", title: "Spectrum Naturale, part 4", group: "Product", cover: false, show: false }, // promises results in 12 to 15 hours
  { id: "1WDqV6r6JZ79L2z-EMQ91lPZg75XUcTwb", title: "Spectrum Naturale, part 5", group: "Product", cover: false, show: false }, // cholesterol, sugar spikes, FDA Approved
  { id: "10mIolU4TceMoUyPMIKd5p4F0cw7adP2k", title: "Listen to your body", group: "Learn", cover: true, show: false }, // cancer
];
