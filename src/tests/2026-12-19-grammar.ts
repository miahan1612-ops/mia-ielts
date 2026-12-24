// Kiểm tra 19/12/2026 – Ôn tập ngữ pháp IELTS (50 câu).
// Trọng tâm: thì, bị động, mệnh đề quan hệ, dạng từ, liên từ, mạo từ,
// thức giả định, hoà hợp chủ ngữ – động từ. Ví dụ lấy từ ngữ cảnh Writing Task 1/2.
import type { TestDef } from "./types";

const NONE = "– (không dùng mạo từ)";

export const test20261219: TestDef = {
  id: "kt-2026-12-19",
  title: "Ôn tập ngữ pháp IELTS",
  date: "2026-12-19",
  durationMin: 45,
  description: "50 câu · 8 phần: thì, bị động, mệnh đề quan hệ, dạng từ, liên từ, mạo từ, thức giả định, hoà hợp chủ ngữ – động từ.",
  parts: [
    {
      title: "Các thì trọng tâm",
      skill: "Grammar",
      instructions: "Gõ dạng đúng của động từ trong ngoặc, hoặc chọn đáp án đúng. Chú ý mốc thời gian trong câu (since, by, in + năm, at the moment…).",
      questions: [
        { kind: "gap", text: "The population of the city ___ (grow) steadily since 2000.", answers: ["has grown", "has been growing"], explain: "since + mốc thời gian → hiện tại hoàn thành: has grown (hoặc has been growing)." },
        { kind: "gap", text: "In 1990, only 20% of households ___ (own) a computer.", answers: ["owned"], explain: "in 1990 là thời điểm đã kết thúc → quá khứ đơn: owned." },
        { kind: "gap", text: "By 2050, the number of elderly people ___ (double).", answers: ["will have doubled"], explain: "by + mốc tương lai → tương lai hoàn thành: will have doubled." },
        { kind: "gap", text: "When the fire alarm went off, the students ___ (take) a test.", answers: ["were taking"], explain: "Hành động đang diễn ra (quá khứ tiếp diễn) thì bị hành động khác xen vào (quá khứ đơn): were taking." },
        { kind: "gap", text: "It is predicted that the figure ___ (reach) 5 million in 2030.", answers: ["will reach", "is going to reach"], explain: "Dự đoán cho một năm trong tương lai → will reach. Nếu đề dùng 'by 2030' thì mới cần 'will have reached'." },
        { kind: "mcq", prompt: "By the time the new policy was introduced in 2015, unemployment ___ for five years.", options: ["had been rising", "has been rising", "was rising", "rises"], answer: 0, explain: "Hành động kéo dài đến một mốc trong quá khứ (by the time … 2015) → quá khứ hoàn thành (tiếp diễn): had been rising." },
        { kind: "mcq", prompt: "Writing Task 1: “The bar chart ___ the amount of coffee consumed in four countries between 2000 and 2020.”", options: ["shows", "is showing", "was shown", "has been showing"], answer: 0, explain: "Câu giới thiệu biểu đồ dùng hiện tại đơn: The chart shows/illustrates… Không dùng tiếp diễn với động từ mô tả này." },
      ],
    },
    {
      title: "Câu bị động",
      skill: "Grammar",
      instructions: "Gõ dạng bị động đúng của động từ trong ngoặc (be + V3), hoặc chọn đáp án đúng. Chú ý thì của câu.",
      questions: [
        { kind: "gap", text: "Coffee beans ___ (grow) in more than 70 countries.", answers: ["are grown"], explain: "Sự thật chung → bị động hiện tại đơn: are grown." },
        { kind: "gap", text: "The bridge ___ (build) in 1932.", answers: ["was built"], explain: "in 1932 → bị động quá khứ đơn: was built." },
        { kind: "gap", text: "A new hospital ___ (construct) at the moment.", answers: ["is being constructed"], explain: "at the moment → bị động hiện tại tiếp diễn: is being constructed." },
        { kind: "gap", text: "Since 2010, thousands of trees ___ (plant) in the park.", answers: ["have been planted"], explain: "since 2010 → bị động hiện tại hoàn thành: have been planted (chủ ngữ số nhiều: trees)." },
        { kind: "mcq", prompt: "Process diagram: “First, the raw materials ___ to the factory by lorry.”", options: ["are delivered", "deliver", "are delivering", "delivered"], answer: 0, explain: "Bài process (quy trình) dùng bị động hiện tại đơn: are delivered. Nguyên liệu không tự giao được nên không dùng chủ động." },
        { kind: "mcq", prompt: "“It ___ that air pollution causes millions of deaths each year.”", options: ["is estimated", "estimates", "is estimating", "has estimated"], answer: 0, explain: "Cấu trúc bị động khách quan: It is estimated/believed/said that… — rất hay dùng trong Writing Task 2." },
      ],
    },
    {
      title: "Mệnh đề quan hệ",
      skill: "Grammar",
      instructions: "Chọn đại từ/trạng từ quan hệ đúng, hoặc chọn câu đúng ngữ pháp. Nhớ: mệnh đề có dấu phẩy không dùng “that”.",
      questions: [
        { kind: "mcq", prompt: "Students ___ live far from school often feel tired in class.", options: ["who", "which", "whose", "whom"], answer: 0, explain: "Thay cho người, làm chủ ngữ của 'live' → who." },
        { kind: "mcq", prompt: "The town ___ I grew up has changed a lot.", options: ["where", "which", "that", "when"], answer: 0, explain: "Thay cho nơi chốn, sau đó là mệnh đề đầy đủ (I grew up) → where (= in which)." },
        { kind: "mcq", prompt: "Children ___ parents read to them tend to have a wider vocabulary.", options: ["whose", "who", "which", "whom"], answer: 0, explain: "Chỉ sở hữu (cha mẹ CỦA những đứa trẻ) → whose + danh từ." },
        { kind: "mcq", prompt: "Tokyo, ___ is the capital of Japan, has a huge population.", options: ["which", "that", "where", "who"], answer: 0, explain: "Mệnh đề không xác định (có dấu phẩy) → dùng which, KHÔNG dùng that. Where sai vì sau nó thiếu chủ ngữ." },
        { kind: "mcq", prompt: "1998 was the year ___ the company was founded.", options: ["when", "which", "where", "whose"], answer: 0, explain: "Thay cho thời gian, sau đó là mệnh đề đầy đủ → when (= in which)." },
        { kind: "mcq", prompt: "Choose the correct sentence.", options: ["My brother, who lives in Canada, is a doctor.", "My brother, that lives in Canada, is a doctor.", "My brother, which lives in Canada, is a doctor.", "My brother who he lives in Canada is a doctor."], answer: 0, explain: "Người → who; có dấu phẩy → không dùng that; không lặp lại chủ ngữ 'he' sau who." },
      ],
    },
    {
      title: "Dạng từ (Word forms)",
      skill: "Grammar",
      instructions: "Gõ dạng đúng của từ trong ngoặc (danh từ, động từ, tính từ, trạng từ). Có câu cần thêm tiền tố phủ định (un-, dis-, in-…).",
      questions: [
        { kind: "gap", text: "Unemployment rose ___ (dramatic) in 2009.", answers: ["dramatically"], explain: "Bổ nghĩa cho động từ 'rose' → trạng từ: dramatically." },
        { kind: "gap", text: "There was a ___ (significance) increase in sales.", answers: ["significant"], explain: "Đứng trước danh từ 'increase' → tính từ: significant." },
        { kind: "gap", text: "The ___ (develop) of technology has changed the way we work.", answers: ["development"], explain: "Sau 'The' và trước 'of' → danh từ: development." },
        { kind: "gap", text: "Many graduates remain ___ (employ) for months because there are not enough jobs.", hint: "nghĩa phủ định", answers: ["unemployed"], explain: "Sau 'remain' cần tính từ; 'not enough jobs' → nghĩa phủ định: unemployed." },
        { kind: "gap", text: "Governments should ___ (courage) people to recycle more.", answers: ["encourage"], explain: "Sau 'should' cần động từ nguyên mẫu: encourage (en- + courage)." },
        { kind: "gap", text: "Children who grow up in poverty often lack ___ (confident).", answers: ["confidence"], explain: "Sau động từ 'lack' cần danh từ: confidence." },
        { kind: "gap", text: "Fast food is ___ (health) because it contains too much fat and salt.", hint: "nghĩa phủ định", answers: ["unhealthy"], explain: "Sau 'is' cần tính từ; 'too much fat' → nghĩa tiêu cực: unhealthy." },
      ],
    },
    {
      title: "Liên từ & từ nối",
      skill: "Grammar",
      instructions: "Chọn từ nối đúng về nghĩa VÀ đúng cấu trúc. Nhớ: although/because + mệnh đề; despite/because of + danh từ; However/Therefore đứng đầu câu, sau có dấu phẩy.",
      questions: [
        { kind: "mcq", prompt: "___ the high cost, many families still send their children to study abroad.", options: ["Despite", "Although", "However", "Because"], answer: 0, explain: "Sau chỗ trống là cụm danh từ 'the high cost' → Despite. Although cần cả mệnh đề (Although the cost is high)." },
        { kind: "mcq", prompt: "The city is crowded and noisy. ___, it offers many job opportunities.", options: ["However", "Although", "Despite", "Because of"], answer: 0, explain: "Nối hai câu tương phản, đứng đầu câu có dấu phẩy → However." },
        { kind: "mcq", prompt: "Many people drive to work ___ public transport is unreliable.", options: ["because", "because of", "despite", "so"], answer: 0, explain: "Chỉ nguyên nhân, sau là mệnh đề (public transport is…) → because. 'because of' chỉ đi với danh từ." },
        { kind: "mcq", prompt: "Some people prefer to live in cities, ___ others prefer the countryside.", options: ["whereas", "despite", "therefore", "moreover"], answer: 0, explain: "So sánh đối lập hai nhóm người → whereas (hoặc while)." },
        { kind: "mcq", prompt: "Petrol prices rose sharply. ___, many people started cycling to work.", options: ["As a result", "Although", "Despite", "In addition"], answer: 0, explain: "Câu sau là kết quả của câu trước → As a result (= Therefore, Consequently)." },
        { kind: "mcq", prompt: "___ governments invest more in renewable energy, pollution will continue to rise.", options: ["Unless", "If", "Although", "Because"], answer: 0, explain: "Unless = if … not: nếu chính phủ KHÔNG đầu tư thì ô nhiễm sẽ tăng." },
      ],
    },
    {
      title: "Mạo từ (a / an / the)",
      skill: "Grammar",
      instructions: "Chọn mạo từ đúng cho chỗ trống, hoặc chọn không dùng mạo từ. Chú ý cách phát âm (a/an) và danh từ đã được xác định (the).",
      questions: [
        { kind: "mcq", prompt: "She is ___ university student.", options: ["a", "an", "the", NONE], answer: 0, explain: "'university' bắt đầu bằng âm /juː/ (phụ âm) → a, dù chữ đầu là nguyên âm u." },
        { kind: "mcq", prompt: "It took me ___ hour to finish the essay.", options: ["an", "a", "the", NONE], answer: 0, explain: "'hour' có h câm, bắt đầu bằng âm nguyên âm /aʊ/ → an." },
        { kind: "mcq", prompt: "___ Internet has changed the way people communicate.", options: ["The", "A", "An", NONE], answer: 0, explain: "Chỉ có một Internet duy nhất → The Internet." },
        { kind: "mcq", prompt: "___ unemployment is a serious problem in many countries.", options: [NONE, "The", "An", "A"], answer: 0, explain: "Danh từ không đếm được nói chung chung → không dùng mạo từ." },
        { kind: "mcq", prompt: "The number of tourists visiting ___ United Kingdom rose by 10%.", options: ["the", "a", "an", NONE], answer: 0, explain: "Tên nước có United, Republic, Kingdom, States… → the: the United Kingdom, the USA." },
        { kind: "mcq", prompt: "Writing Task 1: “___ percentage of students who passed the exam was higher in 2020.”", options: ["The", "A", "An", NONE], answer: 0, explain: "Tỷ lệ cụ thể đã được xác định (of students who passed) → The percentage of…" },
      ],
    },
    {
      title: "Thức giả định & câu ước",
      skill: "Grammar",
      instructions: "Gõ dạng đúng của động từ hoặc chọn đáp án đúng. Sau suggest/recommend/insist that…, It is essential/vital that… dùng động từ nguyên mẫu (không chia, không thêm s).",
      questions: [
        { kind: "gap", text: "The doctor recommended that he ___ (stop) smoking immediately.", answers: ["stop", "should stop"], explain: "recommend that + S + V nguyên mẫu: he stop (không phải stops/stopped). 'should stop' cũng đúng." },
        { kind: "gap", text: "It is essential that every student ___ (attend) the safety briefing.", answers: ["attend", "should attend"], explain: "It is essential that + S + V nguyên mẫu: every student attend (không thêm s)." },
        { kind: "mcq", prompt: "I suggest that the government ___ more money on public education.", options: ["spend", "spends", "spent", "to spend"], answer: 0, explain: "suggest that + S + V nguyên mẫu → the government spend." },
        { kind: "mcq", prompt: "If I ___ you, I would apply for the scholarship.", options: ["were", "am", "will be", "had"], answer: 0, explain: "Câu điều kiện loại 2 (giả định ở hiện tại) → If I were you… (dùng were cho mọi ngôi)." },
        { kind: "mcq", prompt: "Many students wish they ___ more free time.", options: ["had", "have", "will have", "having"], answer: 0, explain: "wish + quá khứ đơn cho mong ước trái với hiện tại: wish they had." },
        { kind: "mcq", prompt: "It's high time the government ___ action on climate change.", options: ["took", "takes", "take", "will take"], answer: 0, explain: "It's (high) time + S + V quá khứ: đã đến lúc phải làm gì → took." },
      ],
    },
    {
      title: "Hoà hợp chủ ngữ – động từ",
      skill: "Grammar",
      instructions: "Chọn động từ đúng với chủ ngữ. Chú ý: the number of / a number of, each/everyone, neither … nor, danh động từ làm chủ ngữ.",
      questions: [
        { kind: "mcq", prompt: "The number of cars on the roads ___ risen considerably.", options: ["has", "have", "are", "were"], answer: 0, explain: "The number of + N số nhiều → động từ SỐ ÍT (chủ ngữ là 'the number'): has risen." },
        { kind: "mcq", prompt: "A number of students ___ absent yesterday.", options: ["were", "was", "is", "has"], answer: 0, explain: "A number of (= many) + N số nhiều → động từ SỐ NHIỀU: were." },
        { kind: "mcq", prompt: "Everyone ___ the right to free education.", options: ["has", "have", "are having", "were"], answer: 0, explain: "Everyone/everybody/each → động từ số ít: has." },
        { kind: "mcq", prompt: "Neither the teacher nor the students ___ happy with the new timetable.", options: ["were", "was", "is", "has been"], answer: 0, explain: "neither … nor: động từ chia theo chủ ngữ gần nhất (the students – số nhiều) → were." },
        { kind: "mcq", prompt: "The proportion of people who live in cities ___ rising.", options: ["is", "are", "were", "have"], answer: 0, explain: "Chủ ngữ chính là 'The proportion' (số ít), không phải 'people' hay 'cities' → is." },
        { kind: "mcq", prompt: "Watching too much television ___ bad for children's eyesight.", options: ["is", "are", "were", "have been"], answer: 0, explain: "Danh động từ (V-ing) làm chủ ngữ → động từ số ít: is." },
      ],
    },
  ],
};
