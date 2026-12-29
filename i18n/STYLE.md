# How to translate

The app teaches how software systems work, to people who may know nothing yet. The Vietnamese is short, warm and concrete, like a friend explaining over a drink. The English must read as if it had been written in English first. Translate the meaning, never the word order.

## Voice
- Plain words, short sentences, active voice, "you". Contractions are fine. Aim for what a bright 12-year-old can follow; keep the real technical term where the Vietnamese names it.
- No filler, no hype, no em dashes or semicolons. No exclamation mark unless the Vietnamese has one.
- Sentence case for headings, buttons and labels ("Start the journey", not "Start The Journey").
- Buttons and labels must stay about as short as the Vietnamese: they sit in small boxes. A label on a 3D block is one to three words.
- Technical facts and numbers must not change. If the Vietnamese looks wrong, translate it as it is and report it.
- American spelling. Double quotes “ ” like the source. `10.000` is `10,000`; `99,9%` is `99.9%`; `1,5 giây` is `1.5 seconds` (or `1.5 s` in tight labels). `nghìn` thousand, `triệu` million, `tỉ` billion.

## Mechanics
- `{0}`, `{1}` are values put in at run time. Keep every one exactly once; the order may change. Read the source file when it is not clear what a value is, or how a string is glued to the next one (`'Vào chương ' + n`): keep leading and trailing spaces.
- Plurals: when `{0}` can be 1 or more, word it so both work ("Customers: {0}", "{0} in line").
- A line marked `?` has no Vietnamese accents. Write `=` if it should stay as it is (code, product names, English already), otherwise translate it.
- Quizzes: keep the correct answer correct, and keep all options about the same length, so that length does not give the answer away. Wrong answers must stay plausible.
- Keep HTML tags, `\n`, backslashes, code, commands and identifiers.
- A regular expression (`/…/i`) that tests what the learner typed: write the English words the same idea would use.

## Fixed wording
| Vietnamese | English |
|---|---|
| Xưởng hệ thống | Systems Workshop |
| Bản đồ, Hành trình, Sổ tay, Ôn tập, Lab, Phỏng vấn | Map, Journey, Handbook, Review, Lab, Interview |
| Hiểu, Dùng khi, Dạy lại, Phỏng vấn, Kiểm tra (tabs) | Understand, When to use, Teach it, Interview, Quiz |
| khái niệm | concept |
| chương | chapter |
| khách (of the shop) | customer |
| người dùng | user |
| yêu cầu (to a server) | request |
| máy chủ, server | server |
| tiệm trà, trà chanh, trà sữa, trà đào | tea shop, lemon tea, milk tea, peach tea |
| bé Na (7 tuổi) | Na (age 7), a girl; in dialogue she speaks like a curious child |
| cô, chú (the learner talking to Na) | I |
| Đoán thử rồi mở | Guess, then open |
| chết (a machine) | down |
| nghẽn, kẹt | jammed, stuck |
| sập | crash, go down |
| tới hạn ôn | due for review |
| Đáng nhớ, con số cần nhớ | Numbers to remember |

Concept names in `concepts/index.js`: the third field (Vietnamese name) becomes the technical term learners will meet at work ("Load balancer"); the fourth field becomes a short plain nickname ("The one who splits the line"). Everywhere else, use the technical term.

Only in the CI/CD course:

| Vietnamese | English |
|---|---|
| tiệm bánh, app đặt bánh | bakery, the cake ordering app |
| dây chuyền | pipeline |
| ra bản, bản mới, bản cũ | release, new version, old version |
| tiệm thật, tiệm thử | the real shop (production), staging (first time: “staging, a practice shop”) |
| nhánh, nhánh chính | branch, main branch |
| xanh, đỏ (CI) | green, red |
| hộp (artifact, container) | box |
| lùi, lùi bản | roll back |
| kẻ gian | thief |
| chìa tạm | temporary key |

Only in the API and security course:

| Vietnamese | English |
|---|---|
| hãng Tủ Nhỏ | Little Lockers (the company you run) |
| tủ, ngăn | lockers, locker (“ngăn 12” is “locker 12”) |
| phiếu | slip (an HTTP request) |
| kho, kho dữ liệu | database |
| vòng tay | wristband (a session cookie) |
| vé, phiếu đổi vé | ticket (an access token), exchange slip (a refresh token) |
| phiếu hẹn | claim ticket (202 Accepted) |
| kẻ xấu, trang lạ | bad guy, strange page |
| lượt gọi | call |
| lỗ hở | open hole |

People keep their names, written without accents (An, Binh, Na).
