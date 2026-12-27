// Kiểm tra – Ôn tập ngữ pháp IELTS (2), 40 câu.
// Bám theo mục Ngữ pháp trên web; nhấn mạnh cấu trúc câu, bị động, mệnh đề quan hệ rút gọn, dạng từ, linking words.
// Câu hỏi khác đề "Ôn tập ngữ pháp IELTS" (19/12) và khác phần tự kiểm tra trong mục Ngữ pháp.
import type { TestDef } from "./types";

const NONE = "– (không dùng mạo từ)";

export const test20261227: TestDef = {
  id: "kt-2026-12-27",
  title: "Ôn tập ngữ pháp IELTS (2)",
  date: "2026-12-27",
  durationMin: 40,
  description: "40 câu · 7 phần: cấu trúc câu, thì, bị động, mệnh đề quan hệ & rút gọn, dạng từ, liên từ & linking words, mạo từ – giả định – hoà hợp chủ ngữ/động từ.",
  parts: [
    {
      title: "Cấu trúc câu: câu đơn, câu ghép, câu phức",
      skill: "Grammar",
      instructions: "Chọn câu đúng cấu trúc, hoặc chọn từ nối hai mệnh đề cho đúng. Ôn lại: mục Ngữ pháp → Cấu trúc câu.",
      questions: [
        { kind: "mcq", prompt: "Chọn câu đúng.", options: [
          "Many people work long hours; as a result, they have little time for exercise.",
          "Many people work long hours, as a result they have little time for exercise.",
          "Many people work long hours as a result, they have little time for exercise.",
          "Many people work long hours. As a result they have little time, for exercise.",
        ], answer: 0, explain: "As a result là trạng từ liên kết: nối hai mệnh đề bằng dấu chấm phẩy (hoặc dấu chấm) phía trước và dấu phẩy phía sau." },
        { kind: "mcq", prompt: "Câu nào là câu HOÀN CHỈNH?", options: [
          "Young people who spend hours on social media may feel lonely.",
          "Young people who spend hours on social media.",
          "Because young people spend hours on social media.",
          "Spending hours on social media, which makes young people lonely.",
        ], answer: 0, explain: "Câu hoàn chỉnh cần mệnh đề chính có động từ chính (may feel). Các câu còn lại chỉ có mệnh đề quan hệ, mệnh đề phụ hoặc cụm V-ing – thiếu động từ chính." },
        { kind: "mcq", prompt: "Public transport is cheap, ___ many people still prefer to drive.", options: ["yet", "although", "despite", "however"], answer: 0, explain: "Sau dấu phẩy, nối hai mệnh đề độc lập trái nghĩa bằng liên từ FANBOYS: yet (= but). However không nối được hai mệnh đề chỉ bằng dấu phẩy." },
        { kind: "mcq", prompt: "Sửa câu: “Even though the government has tried, but the problem remains.”", options: ["Bỏ “but”", "Thêm “however” sau “but”", "Đổi “Even though” thành “Despite”", "Không cần sửa"], answer: 0, explain: "Even though và but cùng chỉ sự tương phản – chỉ dùng một từ: Even though the government has tried, the problem remains." },
        { kind: "mcq", prompt: "Câu nào là câu PHỨC (có mệnh đề phụ thuộc)?", options: [
          "If cities had better cycle lanes, more people would cycle.",
          "Cities need better cycle lanes.",
          "Cities need better cycle lanes, and people want them.",
          "Cities need better cycle lanes; people want them.",
        ], answer: 0, explain: "Câu phức = mệnh đề chính + mệnh đề phụ (If…). Các câu còn lại là câu đơn hoặc câu ghép (hai mệnh đề độc lập)." },
      ],
    },
    {
      title: "Các thì trọng tâm",
      skill: "Grammar",
      instructions: "Gõ dạng đúng của động từ trong ngoặc, hoặc chọn đáp án đúng. Chú ý mốc thời gian.",
      questions: [
        { kind: "gap", text: "Over the last decade, the cost of housing ___ (rise) significantly.", answers: ["has risen", "has been rising"], explain: "Over the last decade = từ 10 năm trước đến nay → hiện tại hoàn thành: has risen." },
        { kind: "gap", text: "Speaking Part 2: I ___ (visit) Da Nang with my family two years ago.", answers: ["visited"], explain: "two years ago → quá khứ đơn. Part 2 kể chuyện đã qua dùng quá khứ đơn." },
        { kind: "gap", text: "By the time the new law came into effect, many factories ___ (close).", answers: ["had closed", "had already closed"], explain: "Việc xảy ra TRƯỚC một mốc quá khứ (by the time … came) → quá khứ hoàn thành: had closed." },
        { kind: "mcq", prompt: "In the coming decades, the number of electric cars ___.", options: ["is expected to rise", "has risen", "rose", "was rising"], answer: 0, explain: "In the coming decades = tương lai → be expected to + V (hoặc will)." },
      ],
    },
    {
      title: "Câu bị động",
      skill: "Grammar",
      instructions: "Gõ dạng bị động đúng (be + V3) hoặc chọn đáp án đúng. Nhớ: thì nằm ở BE; động từ không có tân ngữ (rise, happen) không có bị động.",
      questions: [
        { kind: "gap", text: "Every year, millions of tonnes of plastic ___ (throw) away.", answers: ["are thrown"], explain: "Every year → hiện tại đơn; chủ ngữ số nhiều (millions of tonnes) → are thrown." },
        { kind: "gap", text: "Since 2015, several new bike lanes ___ (build) in the city centre.", answers: ["have been built"], explain: "Since 2015 → hiện tại hoàn thành bị động: have been built." },
        { kind: "gap", text: "Process: In the next stage, the juice ___ (pour) into bottles.", answers: ["is poured"], explain: "Quy trình nhân tạo → hiện tại đơn bị động; the juice số ít → is poured." },
        { kind: "mcq", prompt: "These problems ___ if governments act now.", options: ["can be solved", "can solve", "can be solve", "can solved"], answer: 0, explain: "Modal bị động: can + be + V3 → can be solved." },
        { kind: "mcq", prompt: "The new stadium ___ by 2030.", options: ["will have been completed", "will have completed", "has been completed", "will be completing"], answer: 0, explain: "by + mốc tương lai + bị động → will have been + V3." },
        { kind: "mcq", prompt: "Chọn câu đúng.", options: [
          "The population rose sharply in 2010.",
          "The population was risen sharply in 2010.",
          "The population was rose sharply in 2010.",
          "The population has been risen sharply in 2010.",
        ], answer: 0, explain: "rise là nội động từ (không có tân ngữ) → không có dạng bị động. Số liệu tự tăng → chủ động: rose." },
      ],
    },
    {
      title: "Mệnh đề quan hệ & rút gọn",
      skill: "Grammar",
      instructions: "Chọn từ quan hệ hoặc dạng rút gọn đúng. Mẹo: danh từ TỰ LÀM → V-ing; danh từ BỊ LÀM → V3; sau the first/only → to V.",
      questions: [
        { kind: "mcq", prompt: "The university ___ I studied has a famous library.", options: ["where", "which", "who", "whose"], answer: 0, explain: "Nơi chốn + phía sau là mệnh đề đủ (I studied) → where (= at which)." },
        { kind: "mcq", prompt: "Most of the people ___ in the survey were under 30.", options: ["interviewed", "interviewing", "who interviewed", "were interviewed"], answer: 0, explain: "Người BỊ phỏng vấn (who were interviewed) → rút gọn bằng V3: interviewed." },
        { kind: "mcq", prompt: "Workers ___ in factories often earn low wages.", options: ["employed", "employing", "who employed", "employ"], answer: 0, explain: "Công nhân ĐƯỢC thuê (who are employed) → rút gọn V3: employed." },
        { kind: "mcq", prompt: "Families ___ in rural areas have limited access to healthcare.", options: ["living", "lived", "are living", "who living"], answer: 0, explain: "Các gia đình TỰ sống (who live) → rút gọn V-ing: living." },
        { kind: "mcq", prompt: "Apollo 11 was the first spacecraft ___ humans on the Moon.", options: ["to land", "landing", "landed", "which landing"], answer: 0, explain: "Sau the first / the last / the only → rút gọn bằng to V: to land." },
        { kind: "mcq", prompt: "The bar chart, ___ shows data from 2020, compares five countries.", options: ["which", "that", "what", "where"], answer: 0, explain: "Mệnh đề không xác định (có dấu phẩy) → which; không dùng that." },
        { kind: "mcq", prompt: "Many students work part-time, ___ leaves them little time to study.", options: ["which", "that", "it", "what"], answer: 0, explain: ", which thay cho cả mệnh đề trước (việc đi làm thêm). Dùng 'it' sẽ thành lỗi nối hai câu bằng dấu phẩy." },
      ],
    },
    {
      title: "Dạng từ (Word forms)",
      skill: "Grammar",
      instructions: "Gõ dạng đúng của từ trong ngoặc. Xác định vị trí trước: trước danh từ → tính từ; bổ nghĩa động từ → trạng từ; sau the/of → danh từ; sau should/can → động từ.",
      questions: [
        { kind: "gap", text: "Birth rates have fallen ___ (gradual) since 1990.", answers: ["gradually"], explain: "Bổ nghĩa cho động từ (have fallen) → trạng từ: gradually." },
        { kind: "gap", text: "Air pollution is ___ (harm) to children's lungs.", answers: ["harmful"], explain: "Sau 'is' cần tính từ: harmful (harmful to = có hại cho)." },
        { kind: "gap", text: "Many people are unaware of the ___ (important) of sleep.", answers: ["importance"], explain: "Sau the và trước of → danh từ: importance." },
        { kind: "gap", text: "Tourism can ___ (strong) the local economy.", answers: ["strengthen"], explain: "Sau can cần động từ nguyên mẫu: strengthen (strong + -en + th)." },
        { kind: "gap", text: "Public transport in many cities is ___ (rely), so people prefer cars.", hint: "nghĩa phủ định", answers: ["unreliable"], explain: "Sau 'is' cần tính từ; 'so people prefer cars' → nghĩa tiêu cực: unreliable." },
        { kind: "gap", text: "The government should take ___ (effect) measures to reduce crime.", answers: ["effective"], explain: "Trước danh từ (measures) → tính từ: effective (có hiệu quả)." },
      ],
    },
    {
      title: "Liên từ & linking words",
      skill: "Grammar · Reading",
      instructions: "Chọn từ nối đúng nghĩa và đúng cấu trúc (mệnh đề hay danh từ theo sau). Câu cuối: dùng từ nối để tìm ý chính như trong Reading.",
      questions: [
        { kind: "mcq", prompt: "___ being expensive, electric cars are becoming more popular.", options: ["Despite", "Although", "However", "Because"], answer: 0, explain: "Sau chỗ trống là V-ing (being) → Despite / In spite of. Although cần mệnh đề: Although they are expensive." },
        { kind: "mcq", prompt: "Online learning is flexible. ___, it can be lonely.", options: ["Nevertheless", "Despite", "Although", "Whereas"], answer: 0, explain: "Đầu câu, sau có dấu phẩy, nối hai câu tương phản → Nevertheless (= However)." },
        { kind: "mcq", prompt: "Some students study abroad ___ they can improve their English.", options: ["so that", "so", "because of", "in spite of"], answer: 0, explain: "Chỉ mục đích + mệnh đề (they can…) → so that." },
        { kind: "mcq", prompt: "Many shops closed ___ the economic crisis.", options: ["due to", "because", "although", "so"], answer: 0, explain: "Sau chỗ trống là cụm danh từ (the economic crisis) → due to / because of." },
        { kind: "mcq", prompt: "Reading: “Many believed the drug was completely safe. However, later studies revealed serious side effects.” Ý chính của đoạn là gì?", options: [
          "Later research found the drug had serious side effects.",
          "The drug was completely safe.",
          "Many people used the drug.",
          "Studies on the drug were expensive.",
        ], answer: 0, explain: "Ý chính thường nằm sau However – thông tin đổi chiều. Câu trước However chỉ là niềm tin cũ, không phải ý tác giả muốn nhấn mạnh." },
      ],
    },
    {
      title: "Mạo từ, câu điều kiện – giả định & hoà hợp chủ ngữ/động từ",
      skill: "Grammar",
      instructions: "Chọn đáp án đúng.",
      questions: [
        { kind: "mcq", prompt: "___ environment must be protected for future generations.", options: ["The", "An", "A", NONE], answer: 0, explain: "the environment = môi trường nói chung (duy nhất, đã xác định) – cụm cố định." },
        { kind: "mcq", prompt: "He wants to become ___ engineer.", options: ["an", "a", "the", NONE], answer: 0, explain: "Nghề nghiệp, danh từ đếm được số ít; engineer bắt đầu bằng âm nguyên âm → an." },
        { kind: "mcq", prompt: "If people ___ less meat, greenhouse gas emissions would fall.", options: ["ate", "eat", "will eat", "had eaten"], answer: 0, explain: "Vế sau có would + V → câu điều kiện loại 2: If + quá khứ đơn (ate)." },
        { kind: "mcq", prompt: "It is important that every citizen ___ the law.", options: ["obey", "obeys", "obeyed", "to obey"], answer: 0, explain: "It is important that + S + V nguyên mẫu (giả định): every citizen obey." },
        { kind: "mcq", prompt: "If I had known about the scholarship, I ___ for it.", options: ["would have applied", "would apply", "will apply", "applied"], answer: 0, explain: "If + had V3 → câu điều kiện loại 3: would have + V3." },
        { kind: "mcq", prompt: "The amount of money spent on healthcare ___ increased.", options: ["has", "have", "are", "were"], answer: 0, explain: "Chủ ngữ chính: The amount (số ít) → has. 'money spent on healthcare' chỉ là phần bổ nghĩa." },
        { kind: "mcq", prompt: "There ___ a number of reasons for this trend.", options: ["are", "is", "was", "has been"], answer: 0, explain: "There + be chia theo danh từ phía sau: a number of reasons (= many reasons, số nhiều) → are." },
      ],
    },
  ],
};
