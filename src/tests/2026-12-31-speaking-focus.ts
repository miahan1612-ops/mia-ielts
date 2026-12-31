// Kiểm tra 31/12/2026 – Từ vựng Speaking bộ Focus 28.12 – 4.1 (40 câu).
// Part 1: 4 chủ đề mới + 12 chủ đề dùng bộ Speaking Quý 3/2026 · Part 2 & 3: 8 đề · Idioms.
import type { TestDef } from "./types";

const S = (word: string) => ({ cat: "speaking" as const, word });

export const test20261231Speaking: TestDef = {
  id: "kt-2026-12-31-speaking",
  title: "Từ vựng Speaking – Focus 28.12 – 4.1",
  date: "2026-12-31",
  durationMin: 35,
  description: "40 câu · Từ vựng và collocation của bộ đề Focus tuần này: 16 chủ đề Part 1, 8 đề Part 2 & 3 và idioms dễ dùng.",
  parts: [
    {
      title: "Chủ đề Part 1 mới (4 chủ đề)",
      skill: "The city you live in · Telling jokes · Singing · Outer space and stars",
      instructions: "Gõ từ còn thiếu hoặc chọn đáp án đúng. Câu có chữ cái đầu: gõ cả từ.",
      questions: [
        { kind: "gap", text: "I love my city because it's so v___, especially at night.", hint: "sôi động, đầy sức sống", answers: ["vibrant"], ref: S("vibrant"), explain: "a vibrant city / vibrant nightlife = sôi động. Tự nhiên hơn 'very exciting'." },
        { kind: "mcq", prompt: "The only downside of living here is the high ___, especially rent.", options: ["cost of living", "price of life", "living money", "cost for live"], answer: 0, ref: S("cost of living"), explain: "Collocation cố định: the cost of living (chi phí sinh hoạt)." },
        { kind: "gap", text: "I'm not sure if I'll settle ___ here or move back to my hometown.", hint: "ổn định cuộc sống lâu dài", answers: ["down"], ref: S("settle down"), explain: "settle down = ổn định cuộc sống ở một nơi." },
        { kind: "gap", text: "My best friend is always c___ jokes, even in serious situations.", hint: "pha trò (V-ing)", answers: ["cracking"], ref: S("crack a joke"), explain: "crack a joke = tell a joke (thường là bất chợt)." },
        { kind: "mcq", prompt: "I like people with a good ___ of humour.", options: ["sense", "feeling", "taste", "mind"], answer: 0, ref: S("sense of humour"), explain: "a good sense of humour = có khiếu hài hước." },
        { kind: "mcq", prompt: "I often mess up the ___, so nobody laughs at my jokes.", options: ["punchline", "headline", "deadline", "storyline"], answer: 0, ref: S("punchline"), explain: "punchline = câu chốt làm chuyện cười buồn cười." },
        { kind: "gap", text: "I always sing out of ___, so my friends laugh at me.", hint: "lệch tông", answers: ["tune"], ref: S("out of tune"), explain: "sing out of tune = hát lệch tông, sai nhạc." },
        { kind: "mcq", prompt: "I get terrible ___, so I never sing in public.", options: ["stage fright", "stage fear", "scene fright", "stage scare"], answer: 0, ref: S("stage fright"), explain: "stage fright = sợ sân khấu, run khi biểu diễn." },
        { kind: "gap", text: "In big cities, you can hardly see any stars because of light p___.", hint: "ô nhiễm ánh sáng", answers: ["pollution"], ref: S("light pollution"), explain: "light pollution = ô nhiễm ánh sáng, làm bầu trời đêm không đủ tối." },
        { kind: "mcq", prompt: "Going ___ in Da Lat is one of my best memories – the sky was full of stars.", options: ["stargazing", "star-watching", "starlooking", "starseeing"], answer: 0, ref: S("stargazing"), explain: "go stargazing = đi ngắm sao." },
      ],
    },
    {
      title: "Chủ đề Part 1 trùng bộ Quý 3/2026 (12 chủ đề)",
      skill: "Work and Study · Area · Old Buildings · Home · Hometown · Machine · Recycling · Headphones · Social Media · Thank you · Making lists · Websites",
      instructions: "Các chủ đề này trùng với bộ Quý 3/2026. Gõ từ hoặc chọn đáp án đúng.",
      questions: [
        { kind: "gap", text: "I'm doing a summer i___ at a bank to get some work experience.", hint: "kỳ thực tập", answers: ["internship"], ref: S("internship"), explain: "do an internship = đi thực tập." },
        { kind: "mcq", prompt: "My flat is ___ of the supermarket, so I never need to drive.", options: ["within walking distance", "in walking distance", "on walking distance", "at walk distance"], answer: 0, ref: S("within walking distance"), explain: "within walking distance (of somewhere) = đi bộ tới được." },
        { kind: "gap", text: "I think the government should p___ old buildings instead of tearing them down.", hint: "bảo tồn", answers: ["preserve"], ref: S("preserve"), explain: "preserve old buildings / preserve traditions = bảo tồn." },
        { kind: "mcq", prompt: "My room is a bit ___ – there are clothes and books everywhere.", options: ["messy", "tidy", "homely", "open-plan"], answer: 0, ref: S("messy"), explain: "messy = bừa bộn (trái nghĩa tidy)." },
        { kind: "gap", text: "Life in my hometown has a slow p___ of life, which is very relaxing.", hint: "nhịp (sống)", answers: ["pace"], ref: S("slow pace of life"), explain: "a slow pace of life = nhịp sống chậm." },
        { kind: "mcq", prompt: "A washing machine is a ___ device – it saves me hours every week.", options: ["labour-saving", "labour-making", "work-saved", "time-labour"], answer: 0, ref: S("labour-saving"), explain: "labour-saving appliances = thiết bị giúp tiết kiệm sức lao động." },
        { kind: "gap", text: "I try to cut ___ on single-use plastic, like bags and straws.", hint: "cắt giảm", answers: ["down"], ref: S("cut down on"), explain: "cut down on + N = cắt giảm." },
        { kind: "mcq", prompt: "I use ___ headphones on the bus because they block out all the noise.", options: ["noise-cancelling", "noise-making", "noisy-blocking", "sound-cancel"], answer: 0, ref: S("noise-cancelling"), explain: "noise-cancelling headphones = tai nghe chống ồn." },
        { kind: "gap", text: "People often say 'thank you' to show that they don't take others' help for g___.", hint: "coi là đương nhiên", answers: ["granted"], ref: S("take for granted"), explain: "take something for granted = coi là điều đương nhiên." },
        { kind: "mcq", prompt: "When I have an idea, I ___ it down on a sticky note so I don't forget.", options: ["jot", "write up", "tick", "keep"], answer: 0, ref: S("jot down"), explain: "jot down = ghi nhanh. tick off = đánh dấu đã xong." },
      ],
    },
    {
      title: "Đề Part 2 & 3 (8 đề)",
      skill: "Bored place · Popular person · Childhood friend · Food · Interview · Advertisement · Unanswered messages · Ambition",
      instructions: "Chọn từ phù hợp nhất hoặc gõ từ còn thiếu.",
      questions: [
        { kind: "mcq", prompt: "Bored place: “The place didn't ___ my expectations at all.”", options: ["live up to", "live on", "come up to", "keep up with"], answer: 0, ref: S("live up to"), explain: "live up to (somebody's) expectations = đạt kỳ vọng." },
        { kind: "gap", text: "Bored place: It turned out to be a tourist t___ with overpriced souvenirs.", hint: "nơi “bẫy” du khách", answers: ["trap"], ref: S("tourist trap"), explain: "a tourist trap = nơi thu hút khách nhưng đắt và không đáng." },
        { kind: "mcq", prompt: "Part 3: “Young people get bored easily because they have a short ___.”", options: ["attention span", "attention time", "focus span", "concentrate span"], answer: 0, ref: S("short attention span"), explain: "a short attention span = khả năng tập trung ngắn." },
        { kind: "gap", text: "Popular person: Son Tung M-TP is a h___ name in Vietnam.", hint: "cái tên ai cũng biết", answers: ["household"], ref: S("household name"), explain: "a household name = người nổi tiếng đến mức nhà nào cũng biết." },
        { kind: "mcq", prompt: "Popular person: “Despite being famous, he's very ___ – he always talks to fans like friends.”", options: ["down-to-earth", "up-to-date", "well-off", "high-profile"], answer: 0, ref: S("down-to-earth"), explain: "down-to-earth = giản dị, gần gũi." },
        { kind: "mcq", prompt: "Childhood friend: “We were ___ when we were kids – we did everything together.”", options: ["inseparable", "independent", "unforgettable", "irreplaceable"], answer: 0, ref: S("inseparable"), explain: "inseparable = như hình với bóng, không tách rời." },
        { kind: "gap", text: "Childhood friend: We drifted a___ after she moved to another city.", hint: "dần xa cách", answers: ["apart"], ref: S("drift apart"), explain: "drift apart = dần xa cách. Gần nghĩa: lose touch." },
        { kind: "gap", text: "Food: Banh chung is a t___ dish we always eat at Tet.", hint: "truyền thống", answers: ["traditional"], ref: S("traditional dish"), explain: "a traditional dish = món ăn truyền thống." },
        { kind: "mcq", prompt: "Part 3 (Food): “Eating together helps ___ family bonds.”", options: ["strengthen", "strength", "strong", "stronger"], answer: 0, ref: S("strengthen family bonds"), explain: "Cần động từ: strengthen (làm bền chặt). strength là danh từ." },
        { kind: "mcq", prompt: "Interview: “She was very ___ about her struggles before becoming famous.”", options: ["candid", "candidate", "careless", "curious"], answer: 0, ref: S("candid"), explain: "candid = thẳng thắn, chân thật. candidate = ứng viên." },
        { kind: "gap", text: "Part 3 (Interview): Dressing smartly helps you make a good first i___.", hint: "ấn tượng", answers: ["impression"], ref: S("make a good first impression"), explain: "make a good first impression = tạo ấn tượng tốt ban đầu." },
        { kind: "mcq", prompt: "Advertisement: “She is the brand ___ for a well-known cosmetics company.”", options: ["ambassador", "embassy", "advertiser", "audience"], answer: 0, ref: S("brand ambassador"), explain: "brand ambassador = đại sứ thương hiệu." },
        { kind: "gap", text: "Unanswered messages: She promised to get b___ to me, but she never did.", hint: "trả lời lại", answers: ["back"], ref: S("get back to"), explain: "get back to somebody = liên lạc / trả lời lại sau." },
        { kind: "mcq", prompt: "Ambition: “I've always wanted to ___ a career in design.”", options: ["pursue", "chase after for", "follow up", "persuade"], answer: 0, ref: S("pursue"), explain: "pursue a career / a dream = theo đuổi. persuade = thuyết phục." },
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
      ],
    },
  ],
};
