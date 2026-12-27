// Ngữ pháp IELTS – phần 2: liên từ & linking words (đoạn văn), mạo từ, thức giả định & câu điều kiện, hoà hợp S–V.
import type { Topic } from "./types";

export const linking: Topic = {
  id: "lien-tu-linking",
  title: "Liên từ, linking words & cách viết đoạn văn",
  english: "Conjunctions, linking words & paragraphs",
  summary: "Ba nhóm từ nối với ba quy tắc dấu câu khác nhau, bảng từ nối theo chức năng, cách dựng một đoạn văn Task 2 mạch lạc – và cách dùng từ nối làm “biển báo” trong Listening/Reading.",
  focus: true,
  sections: [
    {
      title: "1. Ba nhóm từ nối – ba cách đặt dấu câu",
      blocks: [
        { t: "p", text: "Lỗi từ nối thường KHÔNG phải do chọn sai nghĩa, mà do **dùng sai cấu trúc**. Mỗi nhóm đi với một kiểu câu riêng:" },
        { t: "table", head: ["Nhóm", "Ví dụ", "Theo sau là", "Dấu câu"], rows: [
          ["Liên từ kết hợp (FANBOYS)", "and, but, so, or, yet", "mệnh đề", "MĐ1, but MĐ2."],
          ["Liên từ phụ thuộc", "because, although, while, whereas, if, unless, when, since", "mệnh đề", "Although MĐ1, MĐ2. / MĐ2 although MĐ1."],
          ["Trạng từ liên kết", "However, Therefore, Moreover, In addition, As a result, For example", "đứng đầu câu/mệnh đề", "MĐ1. However, MĐ2. / MĐ1; however, MĐ2."],
          ["Giới từ", "despite, in spite of, because of, due to, owing to", "danh từ / V-ing", "Despite the cost, MĐ."],
        ] },
        { t: "formula", items: [
          "Although + S + V        =   Despite / In spite of + N / V-ing",
          "Because + S + V         =   Because of / Due to + N / V-ing",
          "Although the cost is high…   =   Despite the high cost…   =   Despite being expensive…",
        ] },
      ],
    },
    {
      title: "2. Từ nối theo chức năng (chọn 2–3 từ mỗi nhóm để dùng thành thạo)",
      blocks: [
        { t: "table", head: ["Chức năng", "Từ nối", "Ví dụ ngắn"], rows: [
          ["Thêm ý", "Moreover, In addition, Furthermore, Besides, not only… but also", "In addition, it reduces stress."],
          ["Tương phản", "However, Nevertheless, whereas, while, although, On the other hand", "Some prefer cities, whereas others like the countryside."],
          ["Nguyên nhân", "because, since, as, due to, owing to", "Due to rising costs, many shops closed."],
          ["Kết quả", "Therefore, As a result, Consequently, so, This leads to", "As a result, demand fell."],
          ["Ví dụ", "For example, For instance, such as, A case in point is", "Many countries, such as Japan, …"],
          ["Điều kiện", "if, unless, provided that, as long as", "Unless action is taken, pollution will worsen."],
          ["Mục đích", "to, in order to, so that", "…in order to reduce traffic."],
          ["Kết luận", "In conclusion, To sum up, Overall (Task 1)", "In conclusion, the advantages outweigh the drawbacks."],
        ] },
        { t: "note", text: "Không bắt đầu câu bằng 'And', 'But', 'So' trong Writing (văn viết trang trọng). Không dùng 'Firstly… Secondly… Thirdly…' cho mọi câu – giám khảo trừ điểm khi từ nối máy móc." },
      ],
    },
    {
      title: "3. Dựng một đoạn văn Task 2 mạch lạc",
      blocks: [
        { t: "p", text: "Mỗi đoạn thân bài chỉ phát triển **MỘT ý chính**, theo khung 4 bước:" },
        { t: "table", head: ["Bước", "Vai trò", "Từ nối gợi ý"], rows: [
          ["1. Topic sentence", "Nêu ý chính của cả đoạn", "The main reason why… is that… / One significant benefit of… is…"],
          ["2. Explanation", "Giải thích vì sao/như thế nào", "This is because… / In other words,…"],
          ["3. Example", "Ví dụ cụ thể", "For example,… / A case in point is…"],
          ["4. Result / link", "Kết quả, nối lại với câu hỏi đề", "As a result,… / Therefore,…"],
        ] },
        { t: "examples", items: [
          { tag: "Task 2 – đoạn mẫu", en: "One major advantage of working from home is that it saves time. This is because employees no longer have to commute during rush hour. For example, many office workers in Hanoi spend over an hour in traffic every day. As a result, remote workers can use this time to rest or study, which may improve their productivity.", vi: "Topic sentence → giải thích → ví dụ → kết quả (dùng , which để nối)." },
        ] },
        { t: "p", text: "**Liên kết không chỉ bằng từ nối:** dùng đại từ và từ thay thế (this, these, such, it, they, this problem, this trend) để nối câu sau với câu trước – giám khảo đánh giá cao hơn việc nhồi Moreover/Furthermore." },
      ],
    },
    {
      title: "4. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "Despite the price is high, people buy it.", right: "Although the price is high, … / Despite the high price, …", why: "Despite + danh từ, không + mệnh đề." },
          { wrong: "Because of public transport is unreliable, …", right: "Because public transport is unreliable, … / Because of unreliable public transport, …", why: "Because of + danh từ; because + mệnh đề." },
          { wrong: "On the other hand, I agree with this view. (khi không có ý đối lập trước đó)", right: "In addition, I agree with this view.", why: "On the other hand chỉ dùng để đưa mặt đối lập." },
          { wrong: "Moreover, technology is harmful.  (sau một câu nói về lợi ích)", right: "However, technology can also be harmful.", why: "Moreover = thêm ý cùng chiều; ý trái chiều cần However." },
          { wrong: "In the other hand / On the contrary (dùng để so sánh hai nhóm)", right: "On the other hand / By contrast", why: "On the contrary dùng để phủ nhận ý vừa nói, không dùng để so sánh hai đối tượng." },
        ] },
      ],
    },
    {
      title: "5. Từ nối là “biển báo” trong Listening & Reading",
      blocks: [
        { t: "tips", items: [
          { skill: "Listening", text: "Nghe thấy but, however, actually, in fact, sorry I mean, on second thoughts → thông tin SẮP ĐỔI. Đáp án thường là thông tin sau từ này: “It's £20 – oh no, sorry, it's £25 for students.”" },
          { skill: "Listening", text: "Part 3–4: firstly, the next point, finally, to sum up báo hiệu chuyển ý → dùng để biết đang ở câu hỏi nào, không bị lạc." },
          { skill: "Reading", text: "Matching headings: ý chính của đoạn thường nằm sau However / In fact / The main reason… chứ không phải câu đầu tiên. Câu bắt đầu bằng For example chỉ là chi tiết – gần như không bao giờ là heading." },
          { skill: "Reading", text: "Câu hỏi về nguyên nhân – kết quả: tìm because, due to, as a result, therefore, lead to trong bài để định vị nhanh." },
          { skill: "Writing", text: "Task 1 dùng whereas/while để so sánh hai đối tượng trong một câu; Task 2 dùng However/As a result để nối giữa các câu." },
          { skill: "Speaking", text: "Từ nối tự nhiên khi nói: Well, Actually, To be honest, I mean, The thing is, On top of that – nghe tự nhiên hơn Moreover/Furthermore." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "___ the high cost, many families send their children abroad.", options: ["Despite", "Although", "However", "Because"], answer: 0, explain: "Sau chỗ trống là cụm danh từ → Despite." },
    { prompt: "The city is crowded. ___, it offers many jobs.", options: ["However", "Although", "Despite", "Whereas"], answer: 0, explain: "Đầu câu, sau có dấu phẩy, nối hai câu tương phản → However." },
    { prompt: "Prices rose sharply. ___, demand fell.", options: ["As a result", "Moreover", "For example", "Although"], answer: 0, explain: "Câu sau là kết quả → As a result." },
    { prompt: "Listening: “The tour starts at 9 – actually, sorry, it's been changed to 9.30.” Đáp án là?", options: ["9.30", "9", "9 hoặc 9.30 đều đúng", "Không có đáp án"], answer: 0, explain: "Sau 'actually, sorry' thông tin được sửa → 9.30." },
    { prompt: "Câu nào KHÔNG nên là heading của một đoạn?", options: ["Câu bắt đầu bằng “For example, …”", "Câu nêu ý chính sau “However, the main problem is…”", "Câu tóm tắt cả đoạn", "Câu nêu nguyên nhân chính"], answer: 0, explain: "For example chỉ đưa chi tiết minh hoạ, không phải ý chính." },
  ],
};

export const articles: Topic = {
  id: "mao-tu",
  title: "Mạo từ a / an / the",
  english: "Articles",
  summary: "Năm quy tắc đủ dùng cho IELTS: a/an theo âm, the cho thứ đã xác định, không mạo từ cho danh từ nói chung, và các cụm cố định trong Task 1.",
  sections: [
    {
      title: "1. Năm quy tắc cốt lõi",
      blocks: [
        { t: "table", head: ["Quy tắc", "Ví dụ"], rows: [
          ["a/an + danh từ đếm được số ít, nhắc lần đầu. Chọn theo ÂM, không theo chữ", "a university /juː/, a European country, an hour, an MBA"],
          ["the + thứ đã xác định / duy nhất / đã nhắc", "the Internet, the environment, the government, the chart"],
          ["the + so sánh nhất, số thứ tự", "the highest figure, the first stage"],
          ["Không mạo từ + danh từ số nhiều/không đếm được nói CHUNG", "Children need education. Unemployment is rising."],
          ["the + tên nước có Kingdom/States/Republic, tên số nhiều, sông, biển", "the UK, the USA, the Philippines, the Mekong River"],
        ] },
        { t: "note", text: "Nói chung chung → không mạo từ: 'Technology changes our lives.' Nói cụ thể → the: 'The technology used in this factory is outdated.'" },
      ],
    },
    {
      title: "2. Cụm cố định trong IELTS",
      blocks: [
        { t: "examples", items: [
          { tag: "Task 1", en: "the number of / the amount of / the proportion of / the percentage of", vi: "Luôn có 'the' khi chỉ một con số cụ thể." },
          { tag: "Task 1", en: "over the period / by the end of the period / in the first year", vi: "Thời gian đã xác định." },
          { tag: "Task 2", en: "in the long term / on the other hand / the majority of people", vi: "Cụm cố định." },
          { tag: "Task 2", en: "go to school / go to university / be in hospital / at work / by car", vi: "Không mạo từ khi nói đến mục đích chính của nơi đó hoặc phương tiện." },
        ] },
      ],
    },
    {
      title: "3. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "The unemployment is a serious problem.", right: "Unemployment is a serious problem.", why: "Danh từ không đếm được nói chung → không mạo từ." },
          { wrong: "Internet has changed communication.", right: "The Internet has changed communication.", why: "Internet là duy nhất → the." },
          { wrong: "She is an university student.", right: "She is a university student.", why: "university bắt đầu bằng âm /j/ (phụ âm) → a." },
          { wrong: "Number of tourists rose.", right: "The number of tourists rose.", why: "Cụm cố định: the number of." },
          { wrong: "It is a important issue.", right: "It is an important issue.", why: "important bắt đầu bằng âm nguyên âm → an." },
        ] },
      ],
    },
    {
      title: "4. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Listening", text: "Đáp án điền từ: nghe 'a', 'some', số đếm (two, three) trước chỗ trống → cân nhắc số ít/số nhiều. Thường KHÔNG cần viết mạo từ vào ô trả lời." },
          { skill: "Writing", text: "Soát lại danh từ đếm được số ít trong bài: mỗi danh từ phải có a/an/the/my/this… phía trước. Lỗi 'thiếu mạo từ' rất dễ bị trừ điểm accuracy." },
          { skill: "Reading", text: "Summary completion: thấy 'a/an' trước chỗ trống → điền danh từ số ít; 'an' → từ bắt đầu bằng âm nguyên âm." },
          { skill: "Speaking", text: "Khi nói về sở thích chung dùng số nhiều không mạo từ: 'I love dogs', 'I enjoy watching films' – không nói 'I love the dogs'." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "She is ___ university student.", options: ["a", "an", "the", "– (không dùng)"], answer: 0, explain: "university bắt đầu bằng âm /juː/ → a." },
    { prompt: "___ unemployment is a serious problem.", options: ["– (không dùng)", "The", "An", "A"], answer: 0, explain: "Danh từ không đếm được, nói chung → không mạo từ." },
    { prompt: "___ number of cars on the roads has risen.", options: ["The", "A", "An", "– (không dùng)"], answer: 0, explain: "Cụm cố định the number of (+ động từ số ít)." },
    { prompt: "Tourists visiting ___ UK rose by 10%.", options: ["the", "a", "an", "– (không dùng)"], answer: 0, explain: "the + tên nước có Kingdom." },
  ],
};

export const subjunctive: Topic = {
  id: "gia-dinh-dieu-kien",
  title: "Thức giả định & câu điều kiện",
  english: "Subjunctive & conditionals",
  summary: "Câu điều kiện loại 0–3 và hỗn hợp, cấu trúc giả định sau suggest/recommend/It is essential that, wish, It's time – dùng để đưa giải pháp Task 2 và trả lời giả định trong Speaking.",
  sections: [
    {
      title: "1. Câu điều kiện",
      blocks: [
        { t: "table", head: ["Loại", "Công thức", "Dùng khi", "Ví dụ IELTS"], rows: [
          ["0", "If + hiện tại đơn, hiện tại đơn", "Sự thật, quy luật", "If water is heated to 100°C, it boils."],
          ["1", "If + hiện tại đơn, will/can/may + V", "Có thể xảy ra (giải pháp, hậu quả)", "If governments invest in public transport, traffic will decrease."],
          ["2", "If + quá khứ đơn (were), would/could + V", "Giả định trái hiện tại / khó xảy ra", "If I were the government, I would ban plastic bags."],
          ["3", "If + had V3, would have V3", "Giả định trái quá khứ", "If I had studied harder, I would have passed."],
          ["Hỗn hợp", "If + had V3, would + V (now)", "Quá khứ khác → hiện tại khác", "If I had learnt English earlier, I would have a better job now."],
        ] },
        { t: "formula", items: [
          "Unless = If … not:  Unless action is taken, the problem will get worse.",
          "Đảo ngữ (trang trọng):  Were I… / Had I known… / Should you need…",
          "Provided that / As long as + hiện tại đơn = với điều kiện là",
        ] },
      ],
    },
    {
      title: "2. Thức giả định (subjunctive)",
      blocks: [
        { t: "p", text: "Sau các động từ/tính từ thể hiện **đề xuất, yêu cầu, sự cần thiết**, động từ trong mệnh đề that ở dạng **nguyên mẫu không chia** (không thêm s, không lùi thì) – có thể thêm should." },
        { t: "formula", items: [
          "suggest / recommend / insist / propose / demand + that + S + (should) + V nguyên mẫu",
          "It is essential / vital / important / necessary + that + S + (should) + V nguyên mẫu",
          "It is essential / important + for + O + to V   (cách viết an toàn hơn)",
        ] },
        { t: "examples", items: [
          { tag: "Task 2 – giải pháp", en: "I suggest that the government invest more in renewable energy.", vi: "invest – không phải invests." },
          { tag: "Task 2", en: "It is vital that every child have access to education.", vi: "have – không phải has." },
          { tag: "Task 2", en: "It is essential for parents to limit their children's screen time.", vi: "Cách viết thay thế tránh lỗi." },
        ] },
        { t: "table", head: ["Cấu trúc", "Công thức", "Ví dụ"], rows: [
          ["Ước trái hiện tại", "wish + quá khứ đơn (were)", "I wish I had more free time."],
          ["Ước trái quá khứ", "wish + had V3", "I wish I had started learning English earlier."],
          ["Đã đến lúc", "It's (high) time + S + quá khứ đơn", "It's high time governments took action."],
          ["Thà… còn hơn", "would rather + S + quá khứ đơn", "I'd rather my children played outside."],
        ] },
      ],
    },
    {
      title: "3. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "If the government will invest more, traffic will decrease.", right: "If the government invests more, traffic will decrease.", why: "Mệnh đề if loại 1 dùng hiện tại đơn, không dùng will." },
          { wrong: "If I was rich, I would travel the world.", right: "If I were rich, I would travel the world.", why: "Văn trang trọng/IELTS: dùng were cho mọi ngôi." },
          { wrong: "I recommend that he stops smoking.", right: "I recommend that he stop smoking. / I recommend that he should stop smoking.", why: "Sau recommend that → V nguyên mẫu." },
          { wrong: "I suggest to build more parks.", right: "I suggest building more parks. / I suggest that more parks be built.", why: "suggest + V-ing hoặc + that-clause, không + to V." },
        ] },
      ],
    },
    {
      title: "4. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Writing", text: "Đoạn giải pháp Task 2: kết hợp loại 1 để nêu hiệu quả (If cities expand public transport, fewer people will drive) và giả định (It is essential that… / Governments should…)." },
          { skill: "Speaking", text: "Câu hỏi giả định Part 1/3 ('If you could…', 'Would you like to…') → trả lời bằng loại 2: 'If I could live anywhere, I would choose Da Nang because…'." },
          { skill: "Reading", text: "Unless, provided that, only if thay đổi hoàn toàn nghĩa câu – câu hỏi T/F/NG hay bẫy ở đây. 'Unless' = 'nếu không'." },
          { skill: "Listening", text: "Phân biệt điều kiện và sự thật: 'If it rains, the event WILL be moved indoors' – địa điểm chính vẫn là ngoài trời." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "If governments ___ more in public transport, traffic will decrease.", options: ["invest", "will invest", "invested", "would invest"], answer: 0, explain: "Loại 1: If + hiện tại đơn." },
    { prompt: "If I ___ you, I would apply for the scholarship.", options: ["were", "am", "will be", "had"], answer: 0, explain: "Loại 2: If I were…" },
    { prompt: "I suggest that the government ___ more on education.", options: ["spend", "spends", "spent", "to spend"], answer: 0, explain: "suggest that + V nguyên mẫu." },
    { prompt: "It's high time we ___ action on climate change.", options: ["took", "take", "takes", "will take"], answer: 0, explain: "It's time + quá khứ đơn." },
    { prompt: "___ action is taken, pollution will continue to rise.", options: ["Unless", "If", "Because", "Although"], answer: 0, explain: "Unless = if not." },
  ],
};

export const agreement: Topic = {
  id: "hoa-hop-chu-ngu-dong-tu",
  title: "Hoà hợp chủ ngữ – động từ",
  english: "Subject–verb agreement",
  summary: "Tìm đúng chủ ngữ chính trong câu dài và các trường hợp đặc biệt hay gặp trong Task 1: the number of, the proportion of, a number of, each, V-ing làm chủ ngữ.",
  sections: [
    {
      title: "1. Quy tắc gốc: tìm chủ ngữ CHÍNH",
      blocks: [
        { t: "p", text: "Động từ chia theo **chủ ngữ chính**, không theo danh từ đứng gần nhất. Gạch bỏ cụm giới từ (of…, in…, with…) và mệnh đề quan hệ để thấy chủ ngữ chính." },
        { t: "examples", items: [
          { tag: "Task 1", en: "The proportion of people [who live in cities] is rising.", vi: "Chủ ngữ chính: The proportion (số ít) → is." },
          { tag: "Task 2", en: "The quality of [public schools in many areas] has improved.", vi: "Chủ ngữ chính: The quality → has." },
        ] },
      ],
    },
    {
      title: "2. Các trường hợp đặc biệt",
      blocks: [
        { t: "table", head: ["Chủ ngữ", "Động từ", "Ví dụ"], rows: [
          ["The number of + N số nhiều", "SỐ ÍT", "The number of cars has risen."],
          ["A number of + N số nhiều (= many)", "SỐ NHIỀU", "A number of students were absent."],
          ["The proportion / percentage / amount of …", "theo 'proportion' → số ít", "The percentage of women is higher."],
          ["Phân số / % + of + N", "theo N phía sau", "30% of the money was spent… / 30% of students were…"],
          ["Each, every, everyone, nobody, something", "SỐ ÍT", "Everyone has the right to education."],
          ["V-ing / To V làm chủ ngữ", "SỐ ÍT", "Watching TV too much is harmful."],
          ["Neither… nor / Either… or / Not only… but also", "theo chủ ngữ GẦN động từ", "Neither the teacher nor the students were happy."],
          ["A and B", "SỐ NHIỀU", "Education and healthcare are essential."],
          ["News, mathematics, economics, physics", "SỐ ÍT", "The news was surprising."],
          ["People, police, children, the elderly, the young", "SỐ NHIỀU", "The elderly need more care."],
        ] },
      ],
    },
    {
      title: "3. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "The number of tourists have increased.", right: "The number of tourists has increased.", why: "The number of → động từ số ít." },
          { wrong: "People is becoming more health-conscious.", right: "People are becoming more health-conscious.", why: "People là số nhiều." },
          { wrong: "Living in big cities have many advantages.", right: "Living in big cities has many advantages.", why: "V-ing làm chủ ngữ → số ít." },
          { wrong: "One of the main reasons are cost.", right: "One of the main reasons is cost.", why: "Chủ ngữ chính là One → số ít." },
          { wrong: "There is many benefits.", right: "There are many benefits.", why: "There + be chia theo danh từ phía sau (benefits số nhiều)." },
        ] },
      ],
    },
    {
      title: "4. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Writing", text: "Task 1: soát mọi câu bắt đầu bằng The number of / The proportion of / The percentage of – động từ luôn số ít (was, has, rose)." },
          { skill: "Speaking", text: "Lỗi 's' khi nói rất dễ bị bắt: 'My mother work…' ✗ → 'My mother works…' ✓. Luyện chậm các câu ngôi thứ ba số ít." },
          { skill: "Reading", text: "Câu dài khó: tìm động từ, rồi hỏi 'cái gì/ai + động từ này?' – hoà hợp số ít/số nhiều giúp xác định đúng chủ ngữ." },
          { skill: "Listening", text: "Điền từ: nếu câu trong đề là 'The ___ are located…' → chỗ trống là danh từ số nhiều (thêm s)." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "The number of cars on the roads ___ risen.", options: ["has", "have", "are", "were"], answer: 0, explain: "The number of → số ít." },
    { prompt: "A number of students ___ absent yesterday.", options: ["were", "was", "is", "has"], answer: 0, explain: "A number of = many → số nhiều." },
    { prompt: "Watching too much television ___ bad for children.", options: ["is", "are", "were", "have"], answer: 0, explain: "V-ing làm chủ ngữ → số ít." },
    { prompt: "One of the main reasons ___ the high cost of living.", options: ["is", "are", "were", "have been"], answer: 0, explain: "Chủ ngữ chính: One → số ít." },
    { prompt: "Neither the teacher nor the students ___ happy.", options: ["were", "was", "is", "has been"], answer: 0, explain: "neither…nor: chia theo chủ ngữ gần nhất (students)." },
  ],
};
