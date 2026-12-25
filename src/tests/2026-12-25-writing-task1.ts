// Kiểm tra 25/12/2026 – Writing Task 1: 4 dạng (40 câu).
// Dạng 1: biểu đồ có thay đổi theo thời gian · Dạng 2: so sánh một thời điểm (pie/bar/table)
// Dạng 3: Map · Dạng 4: Process. Mỗi dạng kiểm tra từ vựng, cấu trúc và hướng phân tích/template.
import type { TestDef } from "./types";

const W = (word: string) => ({ cat: "writing1" as const, word });

export const test20261225: TestDef = {
  id: "kt-2026-12-25",
  title: "Writing Task 1 – 4 dạng bài",
  date: "2026-12-25",
  durationMin: 40,
  description: "40 câu · Mở bài & Overview, biểu đồ thay đổi theo thời gian, biểu đồ so sánh, Map, Process: từ vựng, cấu trúc câu và cách phân tích – sắp xếp bài.",
  parts: [
    {
      title: "Mở bài & Overview (dùng cho cả 4 dạng)",
      skill: "Writing Task 1",
      instructions: "Chọn câu paraphrase/overview tốt nhất, hoặc gõ từ còn thiếu.",
      questions: [
        { kind: "mcq", prompt: "Đề: “The graph below shows the number of tourists visiting Vietnam from 2000 to 2020.” Chọn câu mở bài (paraphrase) tốt nhất.", options: [
          "The line graph illustrates how many tourists visited Vietnam over a period of 20 years, from 2000 to 2020.",
          "The graph below shows the number of tourists visiting Vietnam from 2000 to 2020.",
          "The line graph illustrates how many tourists will visit Vietnam in 2020.",
          "In my opinion, the number of tourists visiting Vietnam increased from 2000 to 2020.",
        ], answer: 0, ref: W("illustrate"), explain: "Mở bài = viết lại đề bằng từ khác: shows → illustrates, the number of → how many, from…to → over a period of. Không chép nguyên đề, không đổi thì sai (will), không nêu ý kiến." },
        { kind: "gap", text: "The pie charts provide ___ about how households spent their income in 2010.", answers: ["information"], ref: W("provide information about"), explain: "provide information about = give information about = show." },
        { kind: "gap", text: "The table compares ___ on healthcare in five countries.", hint: "chi tiêu cho (danh từ trang trọng)", answers: ["expenditure", "spending"], ref: W("expenditure on"), explain: "expenditure on / spending on + lĩnh vực. Không dùng 'spend' (động từ) sau 'compares'." },
        { kind: "mcq", prompt: "Đoạn Overview trong Task 1 nên có gì?", options: [
          "Các xu hướng chính hoặc đặc điểm nổi bật nhất, không đưa số liệu chi tiết",
          "Tất cả số liệu của từng năm",
          "Ý kiến cá nhân và lý do",
          "Một câu kết luận nhắc lại y hệt câu mở bài",
        ], answer: 0, explain: "Overview tóm tắt 2 điểm nổi bật nhất (xu hướng chung, cao nhất/thấp nhất, thay đổi lớn nhất). Số liệu để dành cho thân bài. Task 1 không có ý kiến cá nhân." },
        { kind: "mcq", prompt: "Line graph: tỷ lệ người dùng ô tô, xe buýt và tàu hoả (1990–2020). Câu nào là Overview tốt nhất?", options: [
          "Overall, car use rose significantly over the period, while bus travel declined, and the car was the most popular mode throughout.",
          "In 1990, 40% of people used cars, and this figure rose to 65% in 2020.",
          "Overall, I think cars are more convenient than buses.",
          "The line graph shows the percentage of people using three modes of transport between 1990 and 2020.",
        ], answer: 0, explain: "Overview tốt nêu xu hướng chung + đặc điểm nổi bật, không có số. Câu có số liệu (40%, 65%) là chi tiết của thân bài; câu 'I think…' là ý kiến; câu 'The line graph shows…' là câu mở bài." },
        { kind: "gap", text: "Overall, it is ___ that the number of students increased, while the number of teachers remained stable.", answers: ["clear", "evident", "obvious", "noticeable", "apparent"], ref: W("it is clear that"), explain: "Overall, it is clear/evident/obvious that… – cách mở đầu Overview quen thuộc." },
      ],
    },
    {
      title: "Dạng 1 – Biểu đồ có thay đổi theo thời gian",
      skill: "Line graph · Bar/Table có nhiều năm",
      instructions: "Từ vựng xu hướng, cấu trúc câu, thì của động từ và cách chia đoạn thân bài. Câu gõ từ có chữ cái đầu: gõ cả từ hoặc phần còn lại.",
      questions: [
        { kind: "gap", text: "The number of online shoppers r___ to 5 million in 2020, the highest figure in the period.", hint: "tăng vọt (rất nhanh), quá khứ", answers: ["rocketed"], ref: W("rocket"), explain: "rocket – rocketed: tăng vọt. Dữ liệu quá khứ → quá khứ đơn." },
        { kind: "gap", text: "After 2015, the figure l___ off at around 40%.", hint: "chững lại, đi ngang, quá khứ", answers: ["levelled", "leveled"], ref: W("level off"), explain: "level off = chững lại sau khi tăng/giảm. Anh-Anh: levelled; Anh-Mỹ: leveled." },
        { kind: "gap", text: "Sales r___ a peak of 900 units in 2018.", hint: "đạt (đỉnh), quá khứ", answers: ["reached"], ref: W("reach a peak"), explain: "reach a peak of + số = đạt đỉnh. Tương tự: hit a low (chạm đáy)." },
        { kind: "mcq", prompt: "There was a ___ increase in the number of cars between 2000 and 2010.", options: ["dramatic", "dramatically", "drama", "dramatise"], answer: 0, ref: W("a dramatic increase"), explain: "Cấu trúc danh từ: There was a + TÍNH TỪ + increase/decrease. Cấu trúc động từ mới dùng trạng từ: increased dramatically." },
        { kind: "mcq", prompt: "Viết lại câu: “The price of oil fell slightly in 2010.” → “There was a ___ in the price of oil in 2010.”", options: ["slight fall", "slightly fall", "slight fell", "fall slightly"], answer: 0, explain: "Đổi từ cấu trúc động từ (fell slightly) sang danh từ: a slight fall. Tính từ đứng trước danh từ." },
        { kind: "mcq", prompt: "Biểu đồ có số liệu dự báo: “In 2050, the population ___ 10 million.”", options: ["is projected to reach", "projected reaching", "has projected to reach", "was projecting to reach"], answer: 0, ref: W("be projected to"), explain: "Số liệu tương lai: be projected/predicted/expected to + V, hoặc will. Không dùng quá khứ cho năm tương lai." },
        { kind: "mcq", prompt: "Between 2000 and 2010, the figure ___ around 50%, rising and falling several times.", options: ["fluctuated", "remained stable", "levelled off", "plunged"], answer: 0, ref: W("fluctuate around"), explain: "Lên xuống nhiều lần quanh một mức = fluctuate around. remained stable = gần như không đổi." },
        { kind: "gap", text: "The number of cars doubled over the period; in other words, there was a t___ increase.", hint: "gấp đôi (tính từ)", answers: ["twofold"], ref: W("twofold"), explain: "a twofold increase = tăng gấp đôi; a threefold increase = gấp ba." },
        { kind: "mcq", prompt: "Line graph: lượng khí thải CO₂ của Mỹ, Trung Quốc, Ấn Độ (1990–2020). Mỹ cao nhất và giảm dần; Trung Quốc thấp nhất năm 1990 nhưng tăng mạnh, vượt Mỹ năm 2010; Ấn Độ tăng chậm. Cách chia 2 đoạn thân bài nào hợp lý nhất?", options: [
          "Nhóm theo xu hướng: Body 1 – Mỹ (giảm); Body 2 – Trung Quốc và Ấn Độ (tăng), nhấn mạnh Trung Quốc vượt Mỹ năm 2010",
          "Viết mỗi năm một đoạn, từ 1990 đến 2020",
          "Chỉ tả Trung Quốc vì thay đổi nhiều nhất",
          "Body 1 – ý kiến về ô nhiễm; Body 2 – giải pháp",
        ], answer: 0, explain: "Dạng có thời gian: nhóm các đường có cùng xu hướng (tăng/giảm), hoặc chia theo giai đoạn (trước/sau điểm giao nhau). Phải tả đủ các đối tượng, có số liệu và so sánh." },
        { kind: "mcq", prompt: "Biểu đồ thể hiện số liệu từ 1990 đến 2015. Thân bài chủ yếu dùng thì nào?", options: ["Quá khứ đơn (rose, fell, reached)", "Hiện tại đơn (rises, falls)", "Hiện tại tiếp diễn (is rising)", "Tương lai đơn (will rise)"], answer: 0, explain: "Số liệu đã xảy ra → quá khứ đơn. Câu mở bài vẫn dùng hiện tại đơn: The graph shows/illustrates…" },
      ],
    },
    {
      title: "Dạng 2 – So sánh một thời điểm",
      skill: "Pie chart · Bar chart · Table (1 năm)",
      instructions: "Từ vựng tỷ lệ – so sánh, cấu trúc so sánh và cách phân tích khi KHÔNG có thay đổi theo thời gian.",
      questions: [
        { kind: "gap", text: "Rent a___ for 35% of household spending, the largest share.", hint: "chiếm (tỷ lệ), quá khứ", answers: ["accounted"], ref: W("account for"), explain: "account for + % = chiếm. Tương tự: make up, represent, take up." },
        { kind: "gap", text: "There were twice as ___ male students as female students.", answers: ["many"], ref: W("twice as many as"), explain: "twice as many + danh từ đếm được (students); twice as much + danh từ không đếm được (money)." },
        { kind: "mcq", prompt: "Food made up 25% of the total, which is ___.", options: ["a quarter", "a third", "nearly half", "the majority"], answer: 0, ref: W("a quarter"), explain: "25% = a quarter; 33% = a third; 50% = half; trên 50% = the majority." },
        { kind: "mcq", prompt: "Coffee accounts for 48% of the drinks sold. This is ___.", options: ["just under half", "just over half", "a small minority", "two thirds"], answer: 0, ref: W("just under"), explain: "48% hơi dưới 50% → just under half. 52% → just over half." },
        { kind: "mcq", prompt: "Japan and Korea spent 20% and 15% of their budgets on education, ___.", options: ["respectively", "separately", "individually", "relatively"], answer: 0, ref: W("respectively"), explain: "respectively = theo thứ tự tương ứng (Japan 20%, Korea 15%). Giúp gom 2 số liệu vào một câu." },
        { kind: "mcq", prompt: "Chọn câu so sánh đúng.", options: [
          "Spending on transport in the UK was much higher than that in France.",
          "Spending on transport in the UK was much higher than France.",
          "Spending on transport in the UK was much more higher than in France.",
          "Spending on transport in the UK was much high than that in France.",
        ], answer: 0, explain: "So sánh chi tiêu với chi tiêu: higher than THAT in France (that = spending). 'much more higher' sai vì higher đã là so sánh hơn." },
        { kind: "mcq", prompt: "Pie chart chỉ có MỘT năm (2020), thể hiện 6 nguồn năng lượng. Hướng phân tích nào đúng?", options: [
          "Không có thay đổi theo thời gian: so sánh lớn nhất – nhỏ nhất, gom các mục có tỷ lệ gần nhau; không dùng increase/decrease",
          "Tả từng nguồn năng lượng đã tăng hay giảm thế nào",
          "Dùng thì tương lai để dự đoán năm sau",
          "Liệt kê đủ 6 số liệu theo thứ tự bất kỳ, không so sánh",
        ], answer: 0, explain: "Dạng so sánh (static): sắp xếp theo thứ tự lớn → nhỏ, nhóm mục tương đồng, dùng ngôn ngữ so sánh và tỷ lệ. Không có thời gian thì không có xu hướng tăng/giảm." },
        { kind: "mcq", prompt: "Bar chart (một năm): môn thể thao yêu thích của nam và nữ. Câu nào là Overview tốt nhất?", options: [
          "Overall, football was the most popular sport among boys, whereas girls preferred swimming, and basketball was the least popular for both groups.",
          "Overall, the popularity of football rose sharply among boys.",
          "Overall, 45% of boys chose football, compared with 12% of girls.",
          "Overall, I believe girls should play more football.",
        ], answer: 0, explain: "Overview dạng so sánh nêu mục cao nhất/thấp nhất và khác biệt chính, không có số. Câu dùng 'rose sharply' sai vì biểu đồ chỉ có một năm, không có xu hướng; câu có 45%/12% là chi tiết; câu 'I believe…' là ý kiến." },
      ],
    },
    {
      title: "Dạng 3 – Map (bản đồ)",
      skill: "Map",
      instructions: "Từ vựng thay đổi – vị trí, câu bị động và cách sắp xếp thân bài cho dạng bản đồ.",
      questions: [
        { kind: "gap", text: "The old factory was ___ to make way for a shopping centre.", hint: "bị phá bỏ", answers: ["demolished", "knocked down", "torn down", "pulled down"], ref: W("be demolished"), explain: "be demolished = be knocked down = be torn down: bị phá bỏ. 'to make way for' = để lấy chỗ cho." },
        { kind: "gap", text: "A new car park was c___ to the north of the school.", hint: "được xây dựng", answers: ["constructed"], ref: W("be constructed"), explain: "be constructed = be built = be erected: được xây dựng." },
        { kind: "gap", text: "The forest was c___ down to create farmland.", answers: ["cut"], ref: W("be cut down"), explain: "Cây/rừng: be cut down / be cleared. Không dùng 'demolished' cho cây." },
        { kind: "mcq", prompt: "“The town hall was moved to a new location.” = “The town hall was ___.”", options: ["relocated", "renovated", "enlarged", "flattened"], answer: 0, ref: W("be relocated"), explain: "relocated = chuyển đi chỗ khác; renovated = cải tạo; enlarged = mở rộng; flattened = san phẳng." },
        { kind: "mcq", prompt: "Between 1990 and 2020, the village ___ significant changes.", options: ["underwent", "was underwent", "undergone", "has undergo"], answer: 0, ref: W("undergo significant changes"), explain: "undergo – underwent – undergone (chủ động: ngôi làng TRẢI QUA thay đổi). Câu tổng quát rất hay dùng trong Overview của Map." },
        { kind: "mcq", prompt: "The hospital is ___ the school (hai toà nhà nằm sát cạnh nhau).", options: ["adjacent to", "opposite", "to the north of", "far away from"], answer: 0, ref: W("adjacent to"), explain: "adjacent to = next to (liền kề). opposite = đối diện (thường cách một con đường)." },
        { kind: "mcq", prompt: "Hai bản đồ một thị trấn năm 2000 và hiện nay. Mô tả thay đổi chủ yếu dùng cấu trúc nào?", options: [
          "Bị động quá khứ đơn hoặc hiện tại hoàn thành: was built, were demolished, has been replaced",
          "Chủ động hiện tại tiếp diễn: people are building",
          "Tương lai đơn: will be built",
          "Chỉ hiện tại đơn chủ động: the town builds",
        ], answer: 0, explain: "Map tả công trình bị tác động → câu bị động. Hai mốc quá khứ → was/were + V3; so với hiện tại → has/have been + V3. Bản đồ quy hoạch tương lai mới dùng will be + V3." },
        { kind: "mcq", prompt: "Cách sắp xếp thân bài nào hợp lý nhất cho dạng Map?", options: [
          "Theo khu vực/hướng (phía bắc rồi phía nam…) hoặc theo nhóm thay đổi (công trình bị phá bỏ – công trình mới xây)",
          "Chỉ tả bản đồ mới, bỏ bản đồ cũ",
          "Nêu bản đồ nào đẹp hơn và vì sao",
          "Tả màu sắc và ký hiệu trên bản đồ",
        ], answer: 0, explain: "Map: dẫn người đọc theo hướng/khu vực hoặc gom thay đổi cùng loại. Overview nêu thay đổi lớn nhất (ví dụ: đô thị hoá, mất cây xanh, thêm đường sá)." },
      ],
    },
    {
      title: "Dạng 4 – Process (quy trình)",
      skill: "Process diagram",
      instructions: "Câu bị động, từ nối các bước và cách viết Overview cho quy trình.",
      questions: [
        { kind: "gap", text: "First, the raw materials ___ (transport) to the factory.", answers: ["are transported"], ref: W("be transported"), explain: "Quy trình nhân tạo: bị động hiện tại đơn – are transported." },
        { kind: "gap", text: "Next, the mixture ___ (heat) to 100°C.", answers: ["is heated"], ref: W("be heated"), explain: "Chủ ngữ số ít (the mixture) → is heated." },
        { kind: "gap", text: "The process b___ with the collection of used bottles.", hint: "bắt đầu (hiện tại đơn)", answers: ["begins"], ref: W("the process begins with"), explain: "The process begins with + danh từ… ends with + danh từ. Hiện tại đơn, chủ ngữ số ít → begins." },
        { kind: "gap", text: "S___, the bottles are crushed into small pieces.", hint: "sau đó (trạng từ nối)", answers: ["subsequently"], ref: W("subsequently"), explain: "Từ nối các bước: Initially/First → Next/Then/Subsequently/Following this → Finally." },
        { kind: "mcq", prompt: "___ the tea leaves have been dried, they are packed into boxes.", options: ["Once", "Firstly", "Finally", "Despite"], answer: 0, ref: W("once"), explain: "Once + mệnh đề (thường hiện tại hoàn thành bị động) = sau khi/một khi bước trước xong. Firstly/Finally không nối hai mệnh đề; Despite + danh từ." },
        { kind: "mcq", prompt: "The process ___ eight stages, from planting to packaging.", options: ["consists of", "consists", "is consisted of", "consisting of"], answer: 0, ref: W("consist of"), explain: "consist of + danh từ, luôn chủ động: The process consists of / is made up of / comprises eight stages." },
        { kind: "mcq", prompt: "Quy trình TỰ NHIÊN (vòng đời của ếch) khác quy trình nhân tạo ở điểm nào?", options: [
          "Chủ yếu dùng câu chủ động: the eggs hatch, tadpoles develop into frogs",
          "Bắt buộc dùng câu bị động cho mọi bước",
          "Dùng thì quá khứ đơn",
          "Không cần Overview",
        ], answer: 0, explain: "Quy trình tự nhiên: sự vật tự thay đổi → câu chủ động hiện tại đơn. Quy trình nhân tạo (sản xuất): con người tác động → câu bị động." },
        { kind: "mcq", prompt: "Câu nào là Overview tốt nhất cho quy trình sản xuất gạch?", options: [
          "Overall, there are seven stages in the production of bricks, beginning with the digging of clay and ending with delivery to customers.",
          "First, clay is dug from the ground by a large digger.",
          "Overall, the number of bricks increased significantly.",
          "Overall, I think making bricks is a difficult process.",
        ], answer: 0, explain: "Overview của Process: tổng số bước + bước đầu và bước cuối (+ nhân tạo hay tự nhiên). Câu 'First, clay is dug…' là chi tiết bước 1; câu 'the number of bricks increased' dùng ngôn ngữ xu hướng, sai dạng; câu 'I think…' là ý kiến." },
      ],
    },
  ],
};
