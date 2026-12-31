// Kiểm tra 31/12/2026 – Từ vựng Speaking bộ Focus 28.12 – 4.1 (80 câu).
// Part 1: 16 chủ đề × 3 câu (theo thứ tự tài liệu) · Part 2 & 3: 8 đề × 3 câu · Idioms: 8 câu.
import type { TestDef } from "./types";

const S = (word: string) => ({ cat: "speaking" as const, word });

export const test20261231Speaking: TestDef = {
  id: "kt-2026-12-31-speaking-80",
  title: "Từ vựng Speaking – Focus 28.12 – 4.1",
  date: "2026-12-31",
  durationMin: 60,
  description: "80 câu · Trải đều 16 chủ đề Part 1 (48 câu), 8 đề Part 2 & 3 (24 câu) và idioms dễ dùng (8 câu) của bộ đề Focus tuần này.",
  parts: [
    {
      title: "Speaking Part 1 – chủ đề 1–8",
      skill: "Work and Study · Area · Old Buildings · Home · The city · Hometown · Machine · Recycling",
      instructions: "Mỗi chủ đề 3 câu. Gõ từ còn thiếu hoặc chọn đáp án đúng. Câu có chữ cái đầu: gõ cả từ.",
      questions: [
        // 1. Work and Study
        { kind: "gap", text: "Work & Study: I'm doing a summer i___ at a bank to get some work experience.", hint: "kỳ thực tập", answers: ["internship"], ref: S("internship"), explain: "do an internship = đi thực tập." },
        { kind: "gap", text: "Work & Study: I usually c___ the night before exams, which isn't a good habit.", hint: "học nhồi nhét", answers: ["cram"], ref: S("cram"), explain: "cram (for an exam) = học nhồi nhét sát giờ thi." },
        { kind: "mcq", prompt: "Work & Study: “If you work 12 hours a day without a break, you'll ___ quickly.”", options: ["burn out", "burn down", "work out", "break out"], answer: 0, ref: S("burn out"), explain: "burn out = kiệt sức vì làm việc quá nhiều. burn down = cháy rụi." },
        // 2. The area you live in
        { kind: "mcq", prompt: "Area: “My flat is ___ of the supermarket, so I never need to drive.”", options: ["within walking distance", "in walking distance", "on walking distance", "at walk distance"], answer: 0, ref: S("within walking distance"), explain: "within walking distance (of somewhere) = đi bộ tới được." },
        { kind: "gap", text: "Area: I live in a quiet r___ area on the outskirts of the city.", hint: "khu dân cư", answers: ["residential"], ref: S("residential area"), explain: "a residential area = khu dân cư." },
        { kind: "mcq", prompt: "Area: “My neighbourhood is very ___ – there are bus stops and a metro station nearby.”", options: ["well-connected", "well-known", "well-off", "well-done"], answer: 0, ref: S("well-connected"), explain: "well-connected = giao thông thuận tiện, dễ đi lại." },
        // 3. Old Buildings
        { kind: "gap", text: "Old Buildings: I think the government should p___ old buildings instead of destroying them.", hint: "bảo tồn", answers: ["preserve"], ref: S("preserve"), explain: "preserve old buildings / traditions = bảo tồn." },
        { kind: "mcq", prompt: "Old Buildings: “Hoi An Ancient Town is a UNESCO World ___.”", options: ["Heritage Site", "Heritage Place", "Inheritance Site", "History Site"], answer: 0, ref: S("heritage site"), explain: "a (World) Heritage Site = di sản (thế giới)." },
        { kind: "gap", text: "Old Buildings: It's sad that many old houses are being torn d___ to build shopping malls.", hint: "phá bỏ", answers: ["down"], ref: S("tear down"), explain: "tear down – tore – torn = phá dỡ (nhà cửa)." },
        // 4. Home
        { kind: "mcq", prompt: "Home: “My room is a bit ___ – there are clothes and books everywhere.”", options: ["messy", "tidy", "homely", "open-plan"], answer: 0, ref: S("messy"), explain: "messy = bừa bộn (trái nghĩa tidy)." },
        { kind: "gap", text: "Home: Everyone in my family shares the household c___ like cooking and cleaning.", hint: "việc nhà", answers: ["chores"], ref: S("household chores"), explain: "household chores = việc nhà. do the chores." },
        { kind: "mcq", prompt: "Home: “We're planning to ___ our kitchen because it's quite old.”", options: ["renovate", "innovate", "renew up", "rebuild down"], answer: 0, ref: S("renovate"), explain: "renovate = cải tạo, sửa sang nhà cửa. innovate = đổi mới, sáng tạo." },
        // 5. The city you live in
        { kind: "gap", text: "City: I love my city because it's so v___, especially at night.", hint: "sôi động, đầy sức sống", answers: ["vibrant"], ref: S("vibrant"), explain: "a vibrant city / vibrant nightlife = sôi động." },
        { kind: "mcq", prompt: "City: “The only downside of living here is the high ___, especially rent.”", options: ["cost of living", "price of life", "living money", "cost for live"], answer: 0, ref: S("cost of living"), explain: "Collocation cố định: the cost of living (chi phí sinh hoạt)." },
        { kind: "gap", text: "City: I'm not sure if I'll settle ___ here or move back to my hometown.", hint: "ổn định cuộc sống lâu dài", answers: ["down"], ref: S("settle down"), explain: "settle down = ổn định cuộc sống ở một nơi." },
        // 6. Hometown
        { kind: "gap", text: "Hometown: Life there has a slow p___ of life, which is very relaxing.", hint: "nhịp (sống)", answers: ["pace"], ref: S("slow pace of life"), explain: "a slow pace of life = nhịp sống chậm." },
        { kind: "mcq", prompt: "Hometown: “My hometown is famous for its local ___, a kind of fish noodle soup.”", options: ["speciality", "special", "specially", "specialise"], answer: 0, ref: S("speciality"), explain: "a local speciality = đặc sản địa phương (danh từ)." },
        { kind: "gap", text: "Hometown: The most famous l___ in my hometown is an old wooden bridge.", hint: "địa danh, công trình biểu tượng", answers: ["landmark"], ref: S("landmark"), explain: "a landmark = công trình / địa danh nổi bật, dễ nhận ra." },
        // 7. Machine
        { kind: "mcq", prompt: "Machine: “A washing machine is a ___ device – it saves me hours every week.”", options: ["labour-saving", "labour-making", "work-saved", "time-labour"], answer: 0, ref: S("labour-saving"), explain: "labour-saving appliances = thiết bị giúp tiết kiệm sức lao động." },
        { kind: "gap", text: "Machine: I always read the m___ before using a new machine.", hint: "sách hướng dẫn sử dụng", answers: ["manual"], ref: S("manual"), explain: "read the (user) manual = đọc sách hướng dẫn." },
        { kind: "mcq", prompt: "Machine: “Our old fridge ___ last week, so we had to buy a new one.”", options: ["broke down", "broke up", "broke out", "broke in"], answer: 0, ref: S("break down"), explain: "break down = (máy) hỏng. break up = chia tay; break out = bùng nổ." },
        // 8. Recycling and rubbish
        { kind: "gap", text: "Recycling: I try to cut ___ on single-use plastic, like bags and straws.", hint: "cắt giảm", answers: ["down"], ref: S("cut down on"), explain: "cut down on + N = cắt giảm." },
        { kind: "gap", text: "Recycling: At home, we s___ our rubbish into paper, plastic and food waste.", hint: "phân loại", answers: ["sort"], ref: S("sort"), explain: "sort rubbish / waste = phân loại rác." },
        { kind: "mcq", prompt: "Recycling: “If we don't recycle, most of our rubbish will end up in ___.”", options: ["landfill", "landscape", "landmark", "landslide"], answer: 0, ref: S("landfill"), explain: "end up in landfill = cuối cùng bị chôn ở bãi rác." },
      ],
    },
    {
      title: "Speaking Part 1 – chủ đề 9–16",
      skill: "Headphones · Social Media · Thank you · Telling jokes · Making lists · Singing · Outer space · Websites",
      instructions: "Mỗi chủ đề 3 câu. Gõ từ còn thiếu hoặc chọn đáp án đúng. Câu có chữ cái đầu: gõ cả từ.",
      questions: [
        // 9. Headphones
        { kind: "mcq", prompt: "Headphones: “I use ___ headphones on the bus because they stop outside noise.”", options: ["noise-cancelling", "noise-making", "noisy-blocking", "sound-cancel"], answer: 0, ref: S("noise-cancelling"), explain: "noise-cancelling headphones = tai nghe chống ồn." },
        { kind: "gap", text: "Headphones: I wear headphones in the library to block o___ other people's chatting.", hint: "chặn, át (âm thanh)", answers: ["out"], ref: S("block out"), explain: "block out noise = chặn tiếng ồn." },
        { kind: "gap", text: "Headphones: I prefer w___ earphones because there are no cables.", hint: "không dây", answers: ["wireless"], ref: S("wireless"), explain: "wireless earphones / headphones = tai nghe không dây." },
        // 10. Social Media
        { kind: "gap", text: "Social Media: Many young people dream of becoming a content c___ on TikTok.", hint: "người sáng tạo (nội dung)", answers: ["creator"], ref: S("content creator"), explain: "a content creator = người sáng tạo nội dung." },
        { kind: "mcq", prompt: "Social Media: “One big problem of social media is ___ – people post cruel comments about others.”", options: ["cyberbullying", "cybercafé", "cyberspace", "cybersecurity"], answer: 0, ref: S("cyberbullying"), explain: "cyberbullying = bắt nạt trên mạng." },
        { kind: "mcq", prompt: "Social Media: “Every morning I check my Facebook ___ to see what my friends are doing.”", options: ["feed", "food", "field", "feedback"], answer: 0, ref: S("feed"), explain: "news feed / feed = bảng tin." },
        // 11. Saying 'Thank you'
        { kind: "gap", text: "Thank you: People say 'thank you' to show they don't take others' help for g___.", hint: "coi là đương nhiên", answers: ["granted"], ref: S("take for granted"), explain: "take something for granted = coi là điều đương nhiên." },
        { kind: "mcq", prompt: "Thank you: “Sending a thank-you card is a nice way to express your ___.”", options: ["gratitude", "grateful", "gratefully", "great"], answer: 0, ref: S("gratitude"), explain: "express gratitude: cần danh từ (lòng biết ơn). grateful là tính từ." },
        { kind: "gap", text: "Thank you: My neighbour helped me move house, so I want to return the f___.", hint: "giúp lại, đáp lại ơn", answers: ["favour", "favor"], ref: S("return the favour"), explain: "return the favour = đáp lại ơn, giúp lại người đã giúp mình." },
        // 12. Telling jokes
        { kind: "gap", text: "Jokes: My best friend is always c___ jokes, even in serious situations.", hint: "pha trò (V-ing)", answers: ["cracking"], ref: S("crack a joke"), explain: "crack a joke = tell a joke (thường là bất chợt)." },
        { kind: "mcq", prompt: "Jokes: “I like people with a good ___ of humour.”", options: ["sense", "feeling", "taste", "mind"], answer: 0, ref: S("sense of humour"), explain: "a good sense of humour = có khiếu hài hước." },
        { kind: "mcq", prompt: "Jokes: “I often mess up the ___, so nobody laughs at my jokes.”", options: ["punchline", "headline", "deadline", "storyline"], answer: 0, ref: S("punchline"), explain: "punchline = câu chốt làm chuyện cười buồn cười." },
        // 13. Making lists
        { kind: "mcq", prompt: "Lists: “When I have an idea, I ___ it down on a sticky note so I don't forget.”", options: ["jot", "write up", "tick", "keep"], answer: 0, ref: S("jot down"), explain: "jot down = ghi nhanh." },
        { kind: "gap", text: "Lists: I love ticking things o___ my to-do list – it feels so satisfying.", hint: "đánh dấu đã xong", answers: ["off"], ref: S("tick off"), explain: "tick something off (a list) = đánh dấu đã làm xong." },
        { kind: "mcq", prompt: "Lists: “I make shopping lists because I'm quite ___ – I always forget something.”", options: ["forgetful", "forgettable", "forgotten", "unforgettable"], answer: 0, ref: S("forgetful"), explain: "forgetful = hay quên (người). forgettable = dễ bị quên (sự việc)." },
        // 14. Singing
        { kind: "gap", text: "Singing: I always sing out of ___, so my friends laugh at me.", hint: "lệch tông", answers: ["tune"], ref: S("out of tune"), explain: "sing out of tune = hát lệch tông, sai nhạc." },
        { kind: "mcq", prompt: "Singing: “I get terrible ___, so I never sing in public.”", options: ["stage fright", "stage fear", "scene fright", "stage scare"], answer: 0, ref: S("stage fright"), explain: "stage fright = sợ sân khấu, run khi biểu diễn." },
        { kind: "gap", text: "Singing: I often sing a___ to the radio when I'm in the car.", hint: "hát theo", answers: ["along"], ref: S("sing along"), explain: "sing along (to a song) = hát theo." },
        // 15. Outer space and stars
        { kind: "gap", text: "Space: In big cities, you can hardly see any stars because of light p___.", hint: "ô nhiễm ánh sáng", answers: ["pollution"], ref: S("light pollution"), explain: "light pollution = ô nhiễm ánh sáng." },
        { kind: "mcq", prompt: "Space: “Going ___ in Da Lat is one of my best memories – the sky was full of stars.”", options: ["stargazing", "star-watching", "starlooking", "starseeing"], answer: 0, ref: S("stargazing"), explain: "go stargazing = đi ngắm sao." },
        { kind: "gap", text: "Space: When I was a kid, I dreamt of becoming an a___ and flying to the moon.", hint: "phi hành gia", answers: ["astronaut"], ref: S("astronaut"), explain: "astronaut = phi hành gia." },
        // 16. Websites
        { kind: "gap", text: "Websites: Google is the most popular search e___ in Vietnam.", hint: "công cụ tìm kiếm", answers: ["engine"], ref: S("search engine"), explain: "a search engine = công cụ tìm kiếm." },
        { kind: "mcq", prompt: "Websites: “I usually ___ shopping websites in my free time, even if I don't buy anything.”", options: ["browse", "brows", "brown", "browser"], answer: 0, ref: S("browse"), explain: "browse (động từ) = lướt xem. browser = trình duyệt (danh từ)." },
        { kind: "mcq", prompt: "Websites: “I hate websites with too many ___ ads – they cover the whole screen.”", options: ["pop-up", "pull-up", "pick-up", "put-up"], answer: 0, ref: S("pop-up"), explain: "pop-up ads = quảng cáo bật lên." },
      ],
    },
    {
      title: "Speaking Part 2 & 3 – 8 đề",
      skill: "Bored place · Popular person · Childhood friend · Food · Interview · Advertisement · Unanswered messages · Ambition",
      instructions: "Mỗi đề 3 câu. Chọn từ phù hợp nhất hoặc gõ từ còn thiếu.",
      questions: [
        // Bored place
        { kind: "mcq", prompt: "Bored place: “The place didn't ___ my expectations at all.”", options: ["live up to", "live on", "come up to", "keep up with"], answer: 0, ref: S("live up to"), explain: "live up to (somebody's) expectations = đạt kỳ vọng." },
        { kind: "gap", text: "Bored place: It turned out to be a tourist t___ with overpriced souvenirs.", hint: "nơi “bẫy” du khách", answers: ["trap"], ref: S("tourist trap"), explain: "a tourist trap = nơi thu hút khách nhưng đắt và không đáng." },
        { kind: "mcq", prompt: "Part 3: “Young people get bored easily because they have a short ___.”", options: ["attention span", "attention time", "focus span", "concentrate span"], answer: 0, ref: S("short attention span"), explain: "a short attention span = khả năng tập trung ngắn." },
        // Popular person
        { kind: "gap", text: "Popular person: Son Tung M-TP is a h___ name in Vietnam.", hint: "cái tên ai cũng biết", answers: ["household"], ref: S("household name"), explain: "a household name = người nổi tiếng đến mức nhà nào cũng biết." },
        { kind: "mcq", prompt: "Popular person: “Despite being famous, he's very ___ – he talks to fans like friends.”", options: ["down-to-earth", "up-to-date", "well-off", "high-profile"], answer: 0, ref: S("down-to-earth"), explain: "down-to-earth = giản dị, gần gũi." },
        { kind: "mcq", prompt: "Popular person: “She ___ after her first song went viral on YouTube.”", options: ["rose to fame", "raised to fame", "rose the fame", "arose fame"], answer: 0, ref: S("rise to fame"), explain: "rise (rose – risen) to fame = trở nên nổi tiếng. raise cần tân ngữ." },
        // Childhood friend
        { kind: "mcq", prompt: "Childhood friend: “We were ___ when we were kids – we did everything together.”", options: ["inseparable", "independent", "unforgettable", "irreplaceable"], answer: 0, ref: S("inseparable"), explain: "inseparable = như hình với bóng." },
        { kind: "gap", text: "Childhood friend: We drifted a___ after she moved to another city.", hint: "dần xa cách", answers: ["apart"], ref: S("drift apart"), explain: "drift apart = dần xa cách. Gần nghĩa: lose touch." },
        { kind: "gap", text: "Part 3 (Friendship): The most important quality in a friend is being t___ – you can tell them any secret.", hint: "đáng tin cậy", answers: ["trustworthy"], ref: S("trustworthy"), explain: "trustworthy = đáng tin cậy." },
        // Food
        { kind: "gap", text: "Food: Banh chung is a t___ dish we always eat at Tet.", hint: "truyền thống", answers: ["traditional"], ref: S("traditional dish"), explain: "a traditional dish = món ăn truyền thống." },
        { kind: "mcq", prompt: "Part 3 (Food): “Eating together helps ___ family bonds.”", options: ["strengthen", "strength", "strong", "stronger"], answer: 0, ref: S("strengthen family bonds"), explain: "Cần động từ: strengthen (làm bền chặt). strength là danh từ." },
        { kind: "mcq", prompt: "Food: “Food is the centre of every family ___ during Tet.”", options: ["get-together", "get-up", "get-away", "get-along"], answer: 0, ref: S("get-together"), explain: "a family get-together = buổi họp mặt gia đình." },
        // Interview
        { kind: "mcq", prompt: "Interview: “She was very ___ about her struggles before becoming famous.”", options: ["candid", "candidate", "careless", "curious"], answer: 0, ref: S("candid"), explain: "candid = thẳng thắn, chân thật. candidate = ứng viên." },
        { kind: "gap", text: "Part 3 (Interview): Dressing smartly helps you make a good first i___.", hint: "ấn tượng", answers: ["impression"], ref: S("make a good first impression"), explain: "make a good first impression = tạo ấn tượng tốt ban đầu." },
        { kind: "mcq", prompt: "Interview: “He shared some funny stories from ___ of his latest film.”", options: ["behind the scenes", "behind the screens", "under the scenes", "back the scenes"], answer: 0, ref: S("behind the scenes"), explain: "behind the scenes = hậu trường." },
        // Advertisement
        { kind: "mcq", prompt: "Advertisement: “She is the brand ___ for a well-known cosmetics company.”", options: ["ambassador", "embassy", "advertiser", "audience"], answer: 0, ref: S("brand ambassador"), explain: "brand ambassador = đại sứ thương hiệu." },
        { kind: "gap", text: "Advertisement: The ad had a catchy s___ that everyone remembered.", hint: "khẩu hiệu", answers: ["slogan"], ref: S("slogan"), explain: "a catchy slogan = khẩu hiệu dễ nhớ." },
        { kind: "mcq", prompt: "Part 3 (Ads): “Children are ___, so they are easily influenced by advertisements.”", options: ["impressionable", "impressive", "impressed", "expressionless"], answer: 0, ref: S("impressionable"), explain: "impressionable = dễ bị tác động. impressive = gây ấn tượng." },
        // Unanswered messages
        { kind: "gap", text: "Messages: She promised to get b___ to me, but she never did.", hint: "trả lời lại", answers: ["back"], ref: S("get back to"), explain: "get back to somebody = liên lạc / trả lời lại sau." },
        { kind: "mcq", prompt: "Messages: “He read my message but didn't reply – he just left me ___.”", options: ["on read", "on seen", "in read", "at reading"], answer: 0, ref: S("leave on read"), explain: "leave somebody on read = “seen” mà không trả lời." },
        { kind: "gap", text: "Part 3 (Communication): Face-to-face communication is better because you can see body l___.", hint: "ngôn ngữ cơ thể", answers: ["language"], ref: S("body language"), explain: "body language = ngôn ngữ cơ thể." },
        // Ambition
        { kind: "mcq", prompt: "Ambition: “I've always wanted to ___ a career in design.”", options: ["pursue", "chase after for", "follow up", "persuade"], answer: 0, ref: S("pursue"), explain: "pursue a career / a dream = theo đuổi. persuade = thuyết phục." },
        { kind: "gap", text: "Part 3 (Ambition): Achieving an ambition takes a lot of d___ – you can't give up easily.", hint: "sự quyết tâm", answers: ["determination"], ref: S("determination"), explain: "determination = sự quyết tâm." },
        { kind: "mcq", prompt: "Ambition: “One of my ambitions is to achieve ___ so I don't depend on my parents.”", options: ["financial independence", "financially independent", "finance independent", "financial depend"], answer: 0, ref: S("financial independence"), explain: "achieve + danh từ: financial independence = độc lập tài chính." },
      ],
    },
    {
      title: "Idioms dễ dùng",
      skill: "Idioms",
      instructions: "Chọn idiom phù hợp với ngữ cảnh.",
      questions: [
        { kind: "mcq", prompt: "“I only go to karaoke ___ – maybe once or twice a year.”", options: ["once in a blue moon", "over the moon", "out of the blue", "on cloud nine"], answer: 0, ref: S("once in a blue moon"), explain: "once in a blue moon = rất hiếm khi." },
        { kind: "mcq", prompt: "“Singing in public is not really my ___.”", options: ["cup of tea", "piece of cake", "breath of fresh air", "talk of the town"], answer: 0, ref: S("not my cup of tea"), explain: "not my cup of tea = không phải gu của tôi." },
        { kind: "mcq", prompt: "“Telling a joke is a great way to ___ when you meet new people.”", options: ["break the ice", "hit the books", "go the extra mile", "catch somebody's eye"], answer: 0, ref: S("break the ice"), explain: "break the ice = phá vỡ sự ngại ngùng ban đầu." },
        { kind: "mcq", prompt: "“Then, ___, he messaged me after six months of silence.”", options: ["out of the blue", "once in a blue moon", "in the middle of nowhere", "home sweet home"], answer: 0, ref: S("out of the blue"), explain: "out of the blue = bất ngờ, không báo trước." },
        { kind: "mcq", prompt: "“The tour was so boring – it was like ___.”", options: ["watching paint dry", "a piece of cake", "a breath of fresh air", "the sky's the limit"], answer: 0, ref: S("like watching paint dry"), explain: "like watching paint dry = chán kinh khủng." },
        { kind: "mcq", prompt: "“My ambition is to ___ and become a doctor like my mother.”", options: ["follow in her footsteps", "crack her up", "hit the books", "be on the same wavelength"], answer: 0, ref: S("follow in somebody's footsteps"), explain: "follow in somebody's footsteps = nối nghiệp ai." },
        { kind: "mcq", prompt: "“My exams start next week, so I really need to ___.”", options: ["hit the books", "break the ice", "crack somebody up", "catch my eye"], answer: 0, ref: S("hit the books"), explain: "hit the books = học hành chăm chỉ." },
        { kind: "mcq", prompt: "“My childhood friend and I always think the same way – we're ___.”", options: ["on the same wavelength", "over the moon", "snowed under", "the talk of the town"], answer: 0, ref: S("on the same wavelength"), explain: "be on the same wavelength = hợp nhau, cùng suy nghĩ." },
      ],
    },
  ],
};
