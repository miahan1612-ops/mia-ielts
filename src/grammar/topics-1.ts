// Ngữ pháp IELTS – phần 1: cấu trúc câu, thì, bị động, mệnh đề quan hệ, dạng từ.
// Nguồn khung kiến thức: tài liệu ôn thi giáo viên cung cấp; giải thích và ví dụ viết lại theo ngữ cảnh IELTS.
import type { Topic } from "./types";

export const sentenceStructure: Topic = {
  id: "cau-truc-cau",
  title: "Cấu trúc câu: câu đơn, câu ghép, câu phức",
  english: "Sentence structure",
  summary: "Nền móng để viết đúng: một câu cần gì, nối hai ý bằng cách nào, và 3 lỗi câu làm mất điểm Grammatical Range & Accuracy.",
  focus: true,
  sections: [
    {
      title: "1. Mệnh đề – viên gạch của mọi câu",
      blocks: [
        { t: "p", text: "**Mệnh đề (clause)** = một nhóm từ có **chủ ngữ + động từ đã chia**. Có 2 loại:" },
        { t: "table", head: ["Loại", "Đứng một mình được không?", "Ví dụ"], rows: [
          ["Mệnh đề độc lập (chính)", "Được – là một câu hoàn chỉnh", "Car ownership has risen."],
          ["Mệnh đề phụ thuộc", "Không – phải gắn vào mệnh đề chính", "because public transport is unreliable"],
        ] },
        { t: "note", text: "Thấy because, although, when, if, which, who… ở đầu một cụm → đó là mệnh đề phụ, chưa phải câu. Phải có thêm mệnh đề chính." },
      ],
    },
    {
      title: "2. Ba kiểu câu cần dùng trong IELTS",
      blocks: [
        { t: "table", head: ["Kiểu câu", "Cấu tạo", "Ví dụ IELTS"], rows: [
          ["Câu đơn (simple)", "1 mệnh đề độc lập", "Online learning has become popular."],
          ["Câu ghép (compound)", "2 mệnh đề độc lập + FANBOYS (for, and, nor, but, or, yet, so) hoặc dấu chấm phẩy", "Online courses are cheap, but they require self-discipline."],
          ["Câu phức (complex)", "1 mệnh đề chính + ≥1 mệnh đề phụ (because, although, when, if, which, who…)", "Although online courses are cheap, many students prefer classrooms."],
        ] },
        { t: "formula", items: [
          "Câu ghép:  Mệnh đề 1 , and / but / so / yet / or  Mệnh đề 2.",
          "Câu ghép:  Mệnh đề 1 ; however / therefore / moreover ,  Mệnh đề 2.",
          "Câu phức:  Although / Because / If / When + MĐ phụ ,  MĐ chính.",
          "Câu phức:  MĐ chính  because / although / if / when + MĐ phụ.   (không cần dấu phẩy)",
        ] },
        { t: "p", text: "Band 6.5+ cần **kết hợp cả ba kiểu câu** và câu phức phải **đúng phần lớn**. Đừng viết toàn câu dài: một câu phức gọn, đúng tốt hơn một câu 40 chữ sai cấu trúc." },
        { t: "examples", items: [
          { tag: "Task 2", en: "Many young people move to cities because they want better jobs.", vi: "Câu phức – lý do (because)." },
          { tag: "Task 2", en: "Cities offer more opportunities; however, living costs are much higher.", vi: "Câu ghép – dấu chấm phẩy + however + dấu phẩy." },
          { tag: "Task 1", en: "Car use rose steadily, whereas bus travel fell slightly.", vi: "Câu phức – so sánh đối lập (whereas)." },
          { tag: "Speaking", en: "I grew up in a small town, so I'm used to a quiet life.", vi: "Câu ghép – kết quả (so)." },
        ] },
      ],
    },
    {
      title: "3. Ba lỗi câu phổ biến nhất (và cách sửa)",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "Because public transport is unreliable.", right: "Many people drive because public transport is unreliable.", why: "Câu cụt (fragment): chỉ có mệnh đề phụ, thiếu mệnh đề chính." },
          { wrong: "Technology is useful, it saves time.", right: "Technology is useful because it saves time. / Technology is useful; it saves time.", why: "Nối hai câu chỉ bằng dấu phẩy (comma splice). Dùng liên từ, dấu chấm phẩy hoặc tách thành hai câu." },
          { wrong: "Cities are crowded however they offer many jobs.", right: "Cities are crowded; however, they offer many jobs.", why: "However không phải liên từ, không nối được hai mệnh đề bằng dấu phẩy hay không dấu. Dùng ; however, hoặc . However," },
          { wrong: "Although prices are high, but people still buy them.", right: "Although prices are high, people still buy them.", why: "Although và but cùng nghĩa 'tương phản' – chỉ dùng MỘT từ." },
          { wrong: "The number of students who study abroad.", right: "The number of students who study abroad has doubled.", why: "Thiếu động từ chính: 'who study' nằm trong mệnh đề quan hệ, câu vẫn cần động từ cho 'The number'." },
        ] },
      ],
    },
    {
      title: "4. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Writing", text: "Mỗi đoạn thân bài: 1 câu đơn nêu ý chính (topic sentence) + 1–2 câu phức giải thích + 1 câu ví dụ. Đọc lại từng câu: có động từ chính chưa? Hai mệnh đề đã có từ nối chưa?" },
          { skill: "Speaking", text: "Mở rộng câu trả lời Part 1 bằng because / so / but / although: “I love it because…”, “It's convenient, but…”. Đây là cách nhanh nhất để ghi điểm range." },
          { skill: "Reading", text: "Câu dài trong bài đọc: tìm động từ chính trước, bỏ qua mệnh đề phụ (which…, who…, although…) để nắm ý chính, rồi mới đọc phần phụ." },
          { skill: "Listening", text: "Sau but / however / although người nói hay đổi ý – đáp án thường nằm ở vế sau: “I was going to book the Tuesday class, but actually Thursday suits me better.”" },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "Câu nào đúng?", options: ["Cities are crowded; however, they offer many jobs.", "Cities are crowded, however they offer many jobs.", "Cities are crowded however, they offer many jobs.", "Cities are crowded however they offer many jobs."], answer: 0, explain: "However nối hai mệnh đề: dấu chấm phẩy trước, dấu phẩy sau." },
    { prompt: "Câu nào là câu cụt (fragment)?", options: ["Although the city has many parks.", "The city has many parks.", "Although the city has many parks, it is still polluted.", "The city has many parks, but it is still polluted."], answer: 0, explain: "Mệnh đề bắt đầu bằng Although cần một mệnh đề chính đi kèm." },
    { prompt: "Sửa câu: “Although prices are high, but people still buy them.”", options: ["Bỏ “but”", "Thêm dấu phẩy sau “but”", "Đổi “Although” thành “Because”", "Không cần sửa"], answer: 0, explain: "Although và but không dùng cùng nhau trong một câu." },
    { prompt: "“Online courses are cheap, ___ they require self-discipline.”", options: ["but", "however", "although of", "despite"], answer: 0, explain: "Sau dấu phẩy, nối hai mệnh đề độc lập bằng liên từ FANBOYS: but." },
  ],
};

export const tenses: Topic = {
  id: "cac-thi",
  title: "Các thì trọng tâm",
  english: "Verb tenses",
  summary: "Chỉ 6 thì dùng nhiều nhất trong IELTS, kèm cách chọn thì theo từng dạng bài Writing và Speaking.",
  sections: [
    {
      title: "1. Sáu thì cần nắm chắc",
      blocks: [
        { t: "table", head: ["Thì", "Công thức", "Dùng khi", "Dấu hiệu"], rows: [
          ["Hiện tại đơn", "S + V(s/es)", "Sự thật, thói quen, mô tả biểu đồ/quy trình", "always, usually, nowadays, in general"],
          ["Hiện tại hoàn thành", "S + have/has + V3", "Việc từ quá khứ kéo dài/ảnh hưởng đến nay", "since, for, recently, in recent years, so far"],
          ["Quá khứ đơn", "S + V2/ed", "Việc đã xong ở thời điểm xác định", "in 2010, ago, last year, when I was a child"],
          ["Quá khứ hoàn thành", "S + had + V3", "Việc xảy ra TRƯỚC một mốc/việc khác trong quá khứ", "by 2010, by the time, before"],
          ["Tương lai (will / be going to)", "S + will + V", "Dự đoán, dự định", "in the future, by 2050, in the coming years"],
          ["Tương lai hoàn thành", "S + will have + V3", "Việc sẽ hoàn tất TRƯỚC một mốc tương lai", "by 2030, by the end of"],
        ] },
        { t: "note", text: "Động từ trạng thái (know, believe, belong, own, prefer, seem…) KHÔNG dùng tiếp diễn: “I know him for years” ✗ → “I have known him for years” ✓." },
      ],
    },
    {
      title: "2. Chọn thì theo dạng bài",
      blocks: [
        { t: "table", head: ["Phần thi", "Thì chính", "Ví dụ"], rows: [
          ["Task 1 – số liệu quá khứ", "Quá khứ đơn (+ quá khứ hoàn thành với by)", "Sales rose to 900 in 2015. By 2020, they had doubled."],
          ["Task 1 – số liệu tương lai", "will / be projected to / be expected to", "The figure is projected to reach 5 million by 2040."],
          ["Task 1 – process, map hiện tại", "Hiện tại đơn (bị động)", "The leaves are dried and then packed."],
          ["Task 2", "Hiện tại đơn + hiện tại hoàn thành", "In recent years, online shopping has grown rapidly. It saves time."],
          ["Speaking Part 1", "Hiện tại đơn", "I live in Hanoi. I usually cook at home."],
          ["Speaking Part 2", "Quá khứ đơn (kể chuyện)", "I visited Da Lat two years ago. It was amazing."],
        ] },
      ],
    },
    {
      title: "3. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "In 2010, the number of users has increased.", right: "In 2010, the number of users increased.", why: "Có mốc quá khứ cụ thể (in 2010) → quá khứ đơn, không dùng hiện tại hoàn thành." },
          { wrong: "Since 2000, prices rose steadily.", right: "Since 2000, prices have risen steadily.", why: "since + mốc → hiện tại hoàn thành." },
          { wrong: "I am living in Hanoi since 2015.", right: "I have lived / have been living in Hanoi since 2015.", why: "since → hoàn thành, không dùng hiện tại tiếp diễn." },
          { wrong: "The chart is showing the number of tourists.", right: "The chart shows the number of tourists.", why: "Câu mô tả biểu đồ dùng hiện tại đơn." },
          { wrong: "By 2050, the population will double.", right: "By 2050, the population will have doubled.", why: "by + mốc tương lai nhấn mạnh việc đã xong trước mốc → tương lai hoàn thành (dùng 'will double' với 'in 2050')." },
        ] },
      ],
    },
    {
      title: "4. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Writing", text: "Trước khi viết Task 1, nhìn trục thời gian: quá khứ → quá khứ đơn; có năm tương lai → will/be projected to; không có thời gian → hiện tại đơn." },
          { skill: "Speaking", text: "Part 2 hay bị lẫn hiện tại – quá khứ. Kể chuyện đã qua thì giữ quá khứ đơn; chỉ chuyển sang hiện tại khi nói cảm nghĩ bây giờ: “I still remember it.”" },
          { skill: "Listening", text: "Bẫy thì: “The meeting WAS on Monday, but it HAS BEEN moved to Wednesday.” – đáp án là Wednesday (thông tin mới nhất)." },
          { skill: "Reading", text: "Câu True/False/Not Given hay đổi thì: bài nói “used to be” (trước đây) nhưng câu hỏi nói “is” (bây giờ) → thường là False." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "The population of the city ___ steadily since 2000.", options: ["has grown", "grew", "is growing", "grows"], answer: 0, explain: "since + mốc → hiện tại hoàn thành." },
    { prompt: "In 1990, only 20% of households ___ a computer.", options: ["owned", "have owned", "own", "had been owning"], answer: 0, explain: "Mốc quá khứ xác định → quá khứ đơn." },
    { prompt: "By 2050, the number of elderly people ___.", options: ["will have doubled", "doubled", "has doubled", "is doubling"], answer: 0, explain: "by + mốc tương lai → tương lai hoàn thành." },
    { prompt: "Speaking Part 1: “What do you do?”", options: ["I work as an accountant.", "I am worked as an accountant.", "I have work as an accountant.", "I working as an accountant."], answer: 0, explain: "Thông tin hiện tại, thói quen → hiện tại đơn." },
  ],
};

export const passive: Topic = {
  id: "bi-dong",
  title: "Câu bị động",
  english: "Passive voice",
  summary: "Khi nào dùng bị động, công thức cho mọi thì, bị động khách quan “It is believed that…” cho Task 2 và bị động bắt buộc cho Process/Map.",
  focus: true,
  sections: [
    {
      title: "1. Hiểu đúng bị động trong 30 giây",
      blocks: [
        { t: "p", text: "Câu bị động đưa **đối tượng chịu tác động** lên làm chủ ngữ. Dùng khi **không biết, không cần, hoặc không muốn nói ai làm** – rất hợp với văn viết học thuật." },
        { t: "formula", items: ["Chủ động:  S + V + O        →  The council built a new bridge.", "Bị động:   O + BE + V3 (+ by S) →  A new bridge was built (by the council)."] },
        { t: "note", text: "Quy tắc vàng: thì của câu nằm ở động từ BE; động từ chính luôn ở V3 (past participle)." },
      ],
    },
    {
      title: "2. BE chia theo thì",
      blocks: [
        { t: "table", head: ["Thì", "Bị động", "Ví dụ IELTS"], rows: [
          ["Hiện tại đơn", "am/is/are + V3", "Coffee beans are grown in over 70 countries."],
          ["Hiện tại tiếp diễn", "am/is/are being + V3", "A new hospital is being built."],
          ["Hiện tại hoàn thành", "have/has been + V3", "Thousands of trees have been planted."],
          ["Quá khứ đơn", "was/were + V3", "The factory was demolished in 2005."],
          ["Quá khứ hoàn thành", "had been + V3", "The old road had been replaced by 2010."],
          ["Tương lai / Modal", "will/can/should/must be + V3", "Stricter laws should be introduced."],
        ] },
      ],
    },
    {
      title: "3. Ba chỗ dùng bị động ăn điểm",
      blocks: [
        { t: "p", text: "**a) Process (quy trình nhân tạo)** – hiện tại đơn bị động cho mọi bước." },
        { t: "examples", items: [
          { tag: "Task 1 – Process", en: "First, the clay is dug from the ground. It is then shaped into bricks and dried for 48 hours.", vi: "Đầu tiên, đất sét được đào lên. Sau đó được tạo hình và phơi khô 48 giờ." },
        ] },
        { t: "p", text: "**b) Map** – quá khứ đơn / hiện tại hoàn thành bị động cho các thay đổi." },
        { t: "examples", items: [
          { tag: "Task 1 – Map", en: "The forest was cut down and a housing estate was constructed in its place.", vi: "Khu rừng bị chặt và một khu nhà ở được xây thay thế." },
          { tag: "Task 1 – Map", en: "Since 2000, the car park has been enlarged.", vi: "Từ năm 2000, bãi đỗ xe đã được mở rộng." },
        ] },
        { t: "p", text: "**c) Bị động khách quan (Task 2)** – nêu quan điểm chung mà không nói “I think”." },
        { t: "formula", items: ["It is + believed / said / argued / estimated / widely accepted + that + mệnh đề", "S + is believed / thought / said + to V (hiện tại)  |  to have V3 (quá khứ)"] },
        { t: "examples", items: [
          { tag: "Task 2", en: "It is widely believed that technology has made our lives easier.", vi: "Nhiều người tin rằng công nghệ đã giúp cuộc sống dễ dàng hơn." },
          { tag: "Task 2", en: "Air pollution is estimated to cause millions of deaths each year.", vi: "Ô nhiễm không khí ước tính gây ra hàng triệu ca tử vong mỗi năm." },
        ] },
      ],
    },
    {
      title: "4. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "The bridge built in 1990.", right: "The bridge was built in 1990.", why: "Thiếu BE – câu bị động bắt buộc có be + V3." },
          { wrong: "The problem can solve by the government.", right: "The problem can be solved by the government.", why: "Modal bị động: modal + be + V3." },
          { wrong: "The accident was happened yesterday.", right: "The accident happened yesterday.", why: "happen, occur, appear, rise, fall, die, arrive là nội động từ (không có tân ngữ) → KHÔNG có bị động." },
          { wrong: "The number of visitors was increased in 2010.", right: "The number of visitors increased in 2010.", why: "Số liệu tự tăng/giảm → chủ động (increase, rise, fall). Chỉ dùng bị động khi có người tác động." },
          { wrong: "Tadpoles are developed into frogs.", right: "Tadpoles develop into frogs.", why: "Quy trình tự nhiên (vòng đời) → chủ động." },
        ] },
      ],
    },
    {
      title: "5. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Writing", text: "Task 2: mỗi bài dùng 1–2 câu bị động khách quan (It is argued that…) ở mở bài hoặc đoạn trình bày quan điểm đối lập. Đừng lạm dụng – toàn bị động khiến bài khó đọc." },
          { skill: "Reading", text: "Câu hỏi thường đổi chủ động ↔ bị động: bài viết “Scientists discovered the virus in 1950” – câu hỏi “The virus was identified in 1950”. Đây vẫn là cùng một ý (True)." },
          { skill: "Listening", text: "Dạng điền quy trình/sơ đồ: chuẩn bị nghe động từ V3 sau is/are (is filtered, are sorted). Chú ý giữ đúng đuôi -ed." },
          { skill: "Speaking", text: "Part 3 dùng bị động để nghe tự nhiên khi nói chung chung: “Old buildings should be protected”, “A lot of plastic is thrown away every day.”" },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "A new hospital ___ at the moment.", options: ["is being built", "is building", "has built", "builds"], answer: 0, explain: "at the moment + bị động → is being + V3." },
    { prompt: "Chọn câu đúng.", options: ["The accident happened at 9 a.m.", "The accident was happened at 9 a.m.", "The accident was happen at 9 a.m.", "The accident has happen at 9 a.m."], answer: 0, explain: "happen là nội động từ, không có dạng bị động." },
    { prompt: "Stricter laws ___ to reduce pollution.", options: ["should be introduced", "should introduced", "should be introduce", "should introducing"], answer: 0, explain: "Modal bị động: should + be + V3." },
    { prompt: "“___ that air pollution causes millions of deaths.”", options: ["It is estimated", "It estimates", "It is estimating", "It has estimate"], answer: 0, explain: "Bị động khách quan: It is estimated that…" },
    { prompt: "Vòng đời của bướm: “The eggs ___ into caterpillars.”", options: ["hatch", "are hatched", "were hatched", "is hatched"], answer: 0, explain: "Quy trình tự nhiên → chủ động hiện tại đơn." },
  ],
};

export const relativeClauses: Topic = {
  id: "menh-de-quan-he",
  title: "Mệnh đề quan hệ & rút gọn",
  english: "Relative clauses & reduced relative clauses",
  summary: "Nối hai câu thành một câu phức gọn, dùng đúng who/which/that/whose/where, và rút gọn bằng V-ing, V3, to V – kỹ năng giúp câu văn tự nhiên và đọc hiểu câu dài nhanh hơn.",
  focus: true,
  sections: [
    {
      title: "1. Mệnh đề quan hệ là gì?",
      blocks: [
        { t: "p", text: "Mệnh đề quan hệ là **một mệnh đề đóng vai trò như tính từ**, đứng ngay sau danh từ để giải thích danh từ đó. Nó giúp gộp hai câu ngắn thành một câu phức." },
        { t: "examples", items: [
          { en: "Many students live far from school. They often feel tired. → Students who live far from school often feel tired.", vi: "Gộp hai câu bằng who." },
        ] },
        { t: "table", head: ["Từ", "Thay cho", "Ví dụ"], rows: [
          ["who", "người (chủ ngữ/tân ngữ)", "People who exercise regularly live longer."],
          ["which", "vật, sự việc", "Cars which run on electricity are cleaner."],
          ["that", "người/vật – CHỈ trong mệnh đề xác định (không có dấu phẩy)", "The policy that was introduced in 2010 failed."],
          ["whose + N", "sở hữu (của ai/của cái gì)", "Children whose parents read to them learn faster."],
          ["where", "nơi chốn (= in/at which)", "Hanoi is the city where I grew up."],
          ["when", "thời gian (= in/on which)", "2020 was the year when everything changed."],
          ["why", "lý do (sau 'the reason')", "This is the reason why many people move abroad."],
        ] },
        { t: "note", text: "Where/when phải theo sau bởi mệnh đề ĐỦ (có chủ ngữ + động từ). “The city where is famous” ✗ → “The city which is famous” ✓." },
      ],
    },
    {
      title: "2. Xác định và không xác định – khác nhau ở dấu phẩy",
      blocks: [
        { t: "table", head: ["", "Xác định (defining)", "Không xác định (non-defining)"], rows: [
          ["Chức năng", "Cho biết ĐANG NÓI VỀ ai/cái gì – bỏ đi câu mất nghĩa", "Thêm thông tin phụ – bỏ đi câu vẫn đủ nghĩa"],
          ["Dấu phẩy", "Không", "Có (trước và sau mệnh đề)"],
          ["Dùng 'that'?", "Được", "KHÔNG được"],
          ["Ví dụ", "Students who cheat should be punished.", "Tokyo, which is the capital of Japan, is huge."],
        ] },
        { t: "p", text: "**Which nối cả câu phía trước** (luôn có dấu phẩy, đứng cuối câu) – cấu trúc rất “ăn điểm” trong Task 2:" },
        { t: "examples", items: [
          { tag: "Task 2", en: "Many people work from home, which reduces traffic congestion.", vi: "which = việc nhiều người làm ở nhà." },
          { tag: "Task 1", en: "Sales peaked at 900 units in 2015, which was the highest figure in the period.", vi: "which thay cho cả mệnh đề trước." },
        ] },
        { t: "p", text: "**Giới từ + which/whom** (trang trọng): “the city **in which** I live”, “the person **to whom** I spoke”. Không bao giờ viết giới từ + that." },
      ],
    },
    {
      title: "3. Rút gọn mệnh đề quan hệ – 4 cách",
      blocks: [
        { t: "p", text: "Rút gọn = **bỏ đại từ quan hệ và trợ động từ**, giữ lại phần còn lại. Chỉ rút gọn khi đại từ quan hệ làm **chủ ngữ** của mệnh đề." },
        { t: "table", head: ["Cách", "Khi nào", "Trước → Sau"], rows: [
          ["V-ing", "Mệnh đề CHỦ ĐỘNG", "People who live in cities… → People living in cities…"],
          ["V3/ed", "Mệnh đề BỊ ĐỘNG", "The products which are made in Vietnam… → The products made in Vietnam…"],
          ["to V", "Sau the first/second/last/only, so sánh nhất", "He was the first person who arrived. → He was the first person to arrive."],
          ["Cụm danh từ (đồng vị ngữ)", "Mệnh đề không xác định với be + danh từ", "Hanoi, which is the capital of Vietnam, … → Hanoi, the capital of Vietnam, …"],
        ] },
        { t: "formula", items: [
          "who/which + V (chủ động)          →  V-ing",
          "who/which + be + V3 (bị động)     →  V3",
          "the first/last/only + who/that + V →  to V   (bị động: to be V3)",
        ] },
        { t: "examples", items: [
          { tag: "Task 1", en: "The number of people using public transport rose sharply.", vi: "= people who used public transport (chủ động → V-ing)." },
          { tag: "Task 1", en: "The amount of waste produced by households doubled.", vi: "= waste which was produced (bị động → V3)." },
          { tag: "Task 2", en: "Students studying abroad often face financial difficulties.", vi: "= Students who study abroad." },
          { tag: "Task 2", en: "Laws introduced to protect the environment are often ignored.", vi: "= Laws which are introduced." },
          { tag: "Speaking", en: "She was the only teacher to encourage me to study English.", vi: "= the only teacher who encouraged me." },
        ] },
        { t: "note", text: "Mẹo phân biệt V-ing hay V3: hỏi “danh từ đó TỰ LÀM hay BỊ LÀM?”. People use transport → using. Waste is produced → produced." },
      ],
    },
    {
      title: "4. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "My father, that is a doctor, works in Hue.", right: "My father, who is a doctor, works in Hue.", why: "Mệnh đề có dấu phẩy không dùng that." },
          { wrong: "The man who he lives next door is a teacher.", right: "The man who lives next door is a teacher.", why: "Who đã là chủ ngữ – không thêm 'he'." },
          { wrong: "People live in rural areas have fewer job opportunities.", right: "People living / who live in rural areas have fewer job opportunities.", why: "Thiếu đại từ quan hệ hoặc chưa rút gọn → câu có hai động từ chính." },
          { wrong: "The goods producing in China are cheap.", right: "The goods produced in China are cheap.", why: "Hàng hoá BỊ sản xuất → rút gọn bằng V3, không phải V-ing." },
          { wrong: "This is the town which I was born.", right: "This is the town where I was born. / …the town in which I was born.", why: "Sau đó là mệnh đề đủ, cần trạng từ nơi chốn where (= in which)." },
        ] },
      ],
    },
    {
      title: "5. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Reading", text: "Câu dài khó hiểu thường do mệnh đề rút gọn: “The bridge built by Roman engineers still stands.” – 'built' KHÔNG phải động từ chính; động từ chính là 'stands'. Gạch bỏ cụm rút gọn để thấy khung câu: The bridge … stands." },
          { skill: "Listening", text: "Dạng chọn người/địa điểm trên map: mệnh đề quan hệ cho đáp án – “the building which is next to the car park”, “the woman who organises the trips”. Nghe kỹ phần sau who/which." },
          { skill: "Writing", text: "Task 1: rút gọn giúp câu gọn – “the proportion of students choosing science” thay vì “the proportion of students who chose science”. Task 2: dùng “, which…” để nối hệ quả." },
          { skill: "Speaking", text: "Part 2 tả người/nơi chốn: “It's a small café which/that is hidden in an alley”, “He's someone who always makes me laugh”." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "Tokyo, ___ is the capital of Japan, has a huge population.", options: ["which", "that", "where", "who"], answer: 0, explain: "Mệnh đề có dấu phẩy → which, không dùng that." },
    { prompt: "Rút gọn: “The products which are made in Vietnam are exported.”", options: ["The products made in Vietnam are exported.", "The products making in Vietnam are exported.", "The products are made in Vietnam are exported.", "The products to make in Vietnam are exported."], answer: 0, explain: "Bị động (are made) → V3: made." },
    { prompt: "The number of people ___ public transport rose sharply.", options: ["using", "used", "are using", "who using"], answer: 0, explain: "Người TỰ dùng → chủ động → V-ing." },
    { prompt: "She was the first woman ___ the prize.", options: ["to win", "winning", "won", "who winning"], answer: 0, explain: "Sau the first → to V." },
    { prompt: "Children ___ parents read to them have a wider vocabulary.", options: ["whose", "who", "which", "whom"], answer: 0, explain: "Sở hữu: cha mẹ CỦA những đứa trẻ → whose." },
    { prompt: "Many people work from home, ___ reduces traffic.", options: ["which", "that", "what", "it"], answer: 0, explain: ", which thay cho cả mệnh đề trước." },
  ],
};

export const wordForms: Topic = {
  id: "dang-tu",
  title: "Dạng từ (Word forms)",
  english: "Word forms",
  summary: "Biết vị trí của danh từ, động từ, tính từ, trạng từ và các đuôi từ thường gặp – để không sai dạng từ khi viết và đoán đúng loại từ trong bài điền từ Listening/Reading.",
  focus: true,
  sections: [
    {
      title: "1. Vị trí quyết định loại từ",
      blocks: [
        { t: "table", head: ["Loại từ", "Thường đứng ở đâu", "Ví dụ"], rows: [
          ["Danh từ (N)", "Sau a/an/the, my/their, tính từ, giới từ; làm chủ ngữ/tân ngữ", "the development of; a significant increase; in addition to"],
          ["Động từ (V)", "Sau chủ ngữ; sau modal (can, should) và to", "Governments should encourage…; to reduce pollution"],
          ["Tính từ (Adj)", "Trước danh từ; sau be, become, seem, remain, feel", "a sharp rise; it remained stable; become popular"],
          ["Trạng từ (Adv)", "Bổ nghĩa động từ, tính từ, cả câu", "rose sharply; extremely important; Interestingly, …"],
        ] },
        { t: "formula", items: [
          "a / an / the + (Adv) + Adj + N        →  a remarkably rapid increase",
          "S + V + Adv                          →  The figure increased dramatically.",
          "be / become / remain + Adj            →  Prices remained stable.",
          "giới từ + N / V-ing                   →  despite the cost; by recycling",
        ] },
      ],
    },
    {
      title: "2. Đuôi từ thường gặp",
      blocks: [
        { t: "table", head: ["Loại", "Đuôi", "Ví dụ"], rows: [
          ["Danh từ", "-tion/-sion, -ment, -ness, -ity, -ance/-ence, -er/-or (người), -ism", "pollution, development, awareness, ability, importance, employer"],
          ["Động từ", "-ise/-ize, -en, -ify, -ate", "modernise, strengthen, simplify, motivate"],
          ["Tính từ", "-ful, -less, -ous, -ive, -al, -able/-ible, -ic, -ent/-ant", "harmful, useless, dangerous, effective, financial, affordable, economic, efficient"],
          ["Trạng từ", "Adj + -ly", "significantly, gradually, environmentally"],
        ] },
        { t: "p", text: "**Tiền tố phủ định:** un- (unemployed, unhealthy), in-/im-/il-/ir- (inefficient, impossible, illegal, irrelevant), dis- (disadvantage), over-/under- (overcrowded, underfunded)." },
      ],
    },
    {
      title: "3. Cặp từ dễ nhầm trong IELTS",
      blocks: [
        { t: "table", head: ["Cặp từ", "Khác nhau", "Ví dụ đúng"], rows: [
          ["economic / economical", "thuộc kinh tế / tiết kiệm", "economic growth; an economical car"],
          ["successful / successive", "thành công / liên tiếp", "a successful business; three successive years"],
          ["historic / historical", "có ý nghĩa lịch sử / thuộc về lịch sử", "a historic building; historical records"],
          ["effective / efficient", "có hiệu quả (đạt mục tiêu) / hiệu suất cao (ít lãng phí)", "an effective policy; an efficient engine"],
          ["advice / advise", "lời khuyên (N, không đếm được) / khuyên (V)", "some advice; I advise you to…"],
          ["affect / effect", "ảnh hưởng (V) / sự ảnh hưởng (N)", "Pollution affects health. / It has an effect on health."],
        ] },
      ],
    },
    {
      title: "4. Lỗi hay gặp",
      blocks: [
        { t: "mistakes", items: [
          { wrong: "There was a dramatically increase in sales.", right: "There was a dramatic increase in sales.", why: "Trước danh từ (increase) cần tính từ." },
          { wrong: "Sales increased dramatic.", right: "Sales increased dramatically.", why: "Bổ nghĩa cho động từ cần trạng từ." },
          { wrong: "Fast food is very harm for children.", right: "Fast food is very harmful to children.", why: "Sau be + very cần tính từ: harmful." },
          { wrong: "Governments should encouragement people to recycle.", right: "Governments should encourage people to recycle.", why: "Sau should cần động từ nguyên mẫu." },
          { wrong: "The develop of technology…", right: "The development of technology…", why: "Sau The và trước of cần danh từ." },
        ] },
      ],
    },
    {
      title: "5. Mẹo dùng cho 4 kỹ năng",
      blocks: [
        { t: "tips", items: [
          { skill: "Listening", text: "Trước khi nghe, đoán loại từ cho mỗi chỗ trống: sau 'a/the' → danh từ (số ít hay nhiều?); sau 'very' → tính từ; sau 'to' → động từ. Viết sai loại từ (ví dụ thiếu -s) là mất điểm." },
          { skill: "Reading", text: "Sentence/summary completion: từ điền phải khớp ngữ pháp với câu. Nếu chỗ trống đứng sau 'the' và trước 'of', chỉ tìm danh từ trong bài – loại ngay các động từ, tính từ." },
          { skill: "Writing", text: "Biến đổi dạng từ là cách paraphrase an toàn: 'increase sharply' ↔ 'a sharp increase'; 'it is important' ↔ 'the importance of'." },
          { skill: "Speaking", text: "Học từ theo họ từ (word family): pollute – pollution – polluted – polluter. Khi quên một dạng, có thể đổi cấu trúc câu dùng dạng khác." },
        ] },
      ],
    },
  ],
  quiz: [
    { prompt: "There was a ___ increase in unemployment.", options: ["significant", "significantly", "significance", "signify"], answer: 0, explain: "Trước danh từ → tính từ." },
    { prompt: "The figure rose ___ after 2015.", options: ["gradually", "gradual", "graduate", "gradualness"], answer: 0, explain: "Bổ nghĩa động từ rose → trạng từ." },
    { prompt: "Pollution has a negative ___ on public health.", options: ["effect", "affect", "effective", "effectively"], answer: 0, explain: "Sau a negative cần danh từ: effect. (affect là động từ)" },
    { prompt: "China has experienced rapid ___ growth.", options: ["economic", "economical", "economy", "economically"], answer: 0, explain: "economic = thuộc kinh tế; economical = tiết kiệm." },
    { prompt: "Many graduates remain ___ for months.", options: ["unemployed", "unemployment", "employ", "employer"], answer: 0, explain: "Sau remain cần tính từ; nghĩa phủ định → unemployed." },
  ],
};
