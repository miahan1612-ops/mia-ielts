// Kiểm tra 18/12/2026 – Từ vựng IELTS Listening + 100 Essential Verbs (50 câu).
// Từ được chọn: lỗi chính tả hay gặp trong Listening, paraphrase dễ nhầm,
// và các động từ thay thế học sinh ít ôn (collocation dễ sai).
import type { TestDef } from "./types";

const L = (word: string) => ({ cat: "listening" as const, word });
const V = (word: string) => ({ cat: "verbs" as const, word });

export const test20261218: TestDef = {
  id: "kt-2026-12-18",
  title: "Listening Vocabulary & 100 Essential Verbs",
  date: "2026-12-18",
  durationMin: 45,
  description: "50 câu · 6 phần: viết chính tả, điền form, paraphrase, dạng động từ, chọn động từ thay thế và hoàn thành câu.",
  parts: [
    {
      title: "Spelling – Viết đúng chính tả",
      skill: "Listening",
      instructions: "Đọc câu, dựa vào nghĩa tiếng Việt, chữ cái đầu và số chữ cái để gõ từ còn thiếu. Viết sai một chữ cái cũng bị tính sai, giống bài thi IELTS thật. Có thể gõ cả từ hoặc chỉ phần còn lại.",
      questions: [
        { kind: "gap", text: "Booking: we need ___ for two nights near the city centre.", hint: "chỗ ở · 13 chữ cái, bắt đầu bằng a", answers: ["accommodation"], ref: L("accommodation"), explain: "Hai chữ c và hai chữ m: a-cc-o-mm-o-dation." },
        { kind: "gap", text: "Research: please complete the ___ and hand it in at reception.", hint: "bảng câu hỏi khảo sát · 13 chữ cái, bắt đầu bằng q", answers: ["questionnaire"], ref: L("questionnaire"), explain: "Hai chữ n và kết thúc bằng -aire: questio-nn-aire." },
        { kind: "gap", text: "Tour: a copy of the ___ will be emailed to you before you travel.", hint: "lịch trình chuyến đi · 9 chữ cái, bắt đầu bằng i", answers: ["itinerary"], ref: L("itinerary"), explain: "i-tin-er-ary: có chữ e sau tin, dễ bị bỏ khi nghe." },
        { kind: "gap", text: "Shop: keep your ___ in case you want to return the item.", hint: "hoá đơn, biên lai · 7 chữ cái, bắt đầu bằng r", answers: ["receipt"], ref: L("receipt"), explain: "Có chữ p câm: rece-i-p-t. Quy tắc 'e trước i sau c': rec-ei-pt." },
        { kind: "gap", text: "Holiday: the gift shop sells local ___ such as mugs and postcards.", hint: "quà lưu niệm (số nhiều) · 9 chữ cái, bắt đầu bằng s", answers: ["souvenirs"], ref: L("souvenir"), explain: "Bắt đầu bằng sou- (không phải su-), kết thúc -nir. 'such as mugs and postcards' → số nhiều: souvenirs." },
        { kind: "gap", text: "Conference: free ___ will be served during the break.", hint: "đồ ăn nhẹ, nước uống (số nhiều) · 12 chữ cái, bắt đầu bằng r", answers: ["refreshments"], ref: L("refreshments"), explain: "Thường dùng ở số nhiều: refreshments. Quên chữ s cuối là mất điểm." },
        { kind: "gap", text: "Health centre: you need a ___ from the doctor to get this medicine.", hint: "đơn thuốc · 12 chữ cái, bắt đầu bằng p", answers: ["prescription"], ref: L("prescription"), explain: "pre-scrip-tion: bắt đầu bằng pre- (không phải per-)." },
        { kind: "gap", text: "Work: I usually have lunch with a ___ from the marketing team.", hint: "đồng nghiệp · 9 chữ cái, bắt đầu bằng c", answers: ["colleague"], ref: L("colleague"), explain: "Hai chữ l và kết thúc -eague: co-ll-eague." },
      ],
    },
    {
      title: "Form & note completion",
      skill: "Listening",
      instructions: "Đọc ghi chú và gõ từ còn thiếu. Viết KHÔNG QUÁ MỘT TỪ cho mỗi chỗ trống, chú ý số ít/số nhiều.",
      questions: [
        { kind: "gap", text: "Flat to rent – pay a ___ of one month's rent before moving in (returned when you leave).", hint: "tiền đặt cọc", answers: ["deposit"], ref: L("deposit") },
        { kind: "gap", text: "Rent: £650 a month. This does NOT include ___ such as gas, water and electricity.", hint: "các tiện ích điện, nước, gas", answers: ["utilities"], ref: L("utilities"), explain: "Dùng số nhiều: utilities." },
        { kind: "gap", text: "Course fee: £300 – can be paid in three monthly ___.", hint: "khoản trả góp", answers: ["instalments", "installments"], ref: L("instalment"), explain: "Sau 'three monthly' phải là số nhiều: instalments (Anh-Mỹ: installments)." },
        { kind: "gap", text: "Faulty items: bring your receipt within 14 days for a full ___.", hint: "tiền hoàn lại", answers: ["refund"], ref: L("refund") },
        { kind: "gap", text: "Sports centre: an annual ___ costs £240 and includes the swimming pool.", hint: "thẻ hội viên", answers: ["membership"], ref: L("membership") },
        { kind: "gap", text: "New students must ___ on the course before 30 September.", hint: "đăng ký nhập học", answers: ["enrol", "enroll", "register"], ref: L("enrol"), explain: "enrol (Anh) / enroll (Mỹ) đều đúng; register cũng được chấp nhận." },
        { kind: "gap", text: "Job: there is a ___ for a part-time receptionist at the hotel.", hint: "vị trí còn trống", answers: ["vacancy"], ref: L("vacancy") },
        { kind: "gap", text: "Festival: the ___ has changed – the concert will now take place in the town park.", hint: "địa điểm tổ chức", answers: ["venue"], ref: L("venue") },
        { kind: "gap", text: "Science project: we took water ___ from three points along the river.", hint: "mẫu thử (số nhiều)", answers: ["samples"], ref: L("sample"), explain: "'three points' nên cần số nhiều: samples." },
      ],
    },
    {
      title: "Paraphrase & meaning",
      skill: "Listening",
      instructions: "Trong bài nghe, đáp án thường được nói bằng từ khác với đề. Chọn đáp án đúng với ý của người nói.",
      questions: [
        { kind: "mcq", prompt: "Speaker: “Attendance at the safety briefing is compulsory.” The safety briefing is…", options: ["mandatory", "optional", "free of charge", "held online"], answer: 0, ref: L("compulsory"), explain: "compulsory = mandatory = obligatory (bắt buộc). Optional là nghĩa ngược lại." },
        { kind: "mcq", prompt: "Speaker: “Unfortunately, the funding was insufficient, so the project stopped.” What was the problem with the funding?", options: ["It was not enough.", "It arrived late.", "It was too complicated.", "It came from a charity."], answer: 0, ref: L("insufficient"), explain: "insufficient = not enough / inadequate (không đủ)." },
        { kind: "mcq", prompt: "Speaker: “Most of the equipment in the lab is outdated.” The equipment is…", options: ["old-fashioned", "broken", "expensive", "missing"], answer: 0, ref: L("outdated"), explain: "outdated = old-fashioned / out of date (lỗi thời). Không có nghĩa là hỏng." },
        { kind: "mcq", prompt: "Speaker: “The café is directly opposite the main entrance.” Where is the café?", options: ["across from the main entrance", "next to the main entrance", "behind the main entrance", "inside the main entrance"], answer: 0, ref: L("opposite"), explain: "opposite = across from / facing (đối diện). 'Next to' là bên cạnh – bẫy hay gặp ở dạng map." },
        { kind: "mcq", prompt: "Speaker: “The new sports hall is adjacent to the swimming pool.” The sports hall is…", options: ["next to the pool", "far from the pool", "above the pool", "opposite the pool"], answer: 0, ref: L("adjacent to"), explain: "adjacent to = next to / beside (liền kề)." },
        { kind: "mcq", prompt: "Speaker: “The hotel is very convenient for the station.” This means the hotel is…", options: ["easy to get to from the station", "cheaper than the station hotel", "run by the railway company", "very quiet at night"], answer: 0, ref: L("convenient"), explain: "convenient for + place = gần, dễ đi tới nơi đó." },
        { kind: "mcq", prompt: "Choose the word that fits: “Children under five get free ___ to the museum.”", options: ["admission", "commission", "submission", "permission"], answer: 0, ref: L("admission"), explain: "free admission = vào cửa miễn phí. Các từ còn lại cùng đuôi -mission nhưng khác nghĩa." },
        { kind: "mcq", prompt: "Shop assistant: “I'm afraid that model is out of stock at the moment.” This means…", options: ["none are available now", "it is on sale today", "it will never be sold again", "it is damaged"], answer: 0, ref: L("out of stock"), explain: "out of stock = sold out / unavailable now (tạm hết hàng), có thể có lại sau." },
      ],
    },
    {
      title: "Verb forms",
      skill: "100 Essential Verbs",
      instructions: "Gõ dạng đúng của động từ trong ngoặc (quá khứ đơn hoặc quá khứ phân từ).",
      questions: [
        { kind: "gap", text: "Since 2010, the number of online shoppers has ___ (rise) dramatically.", answers: ["risen"], ref: V("rise"), explain: "rise – rose – risen. Sau 'has' dùng quá khứ phân từ: risen." },
        { kind: "gap", text: "House prices ___ (fall) sharply in 2008.", answers: ["fell"], ref: V("fall"), explain: "fall – fell – fallen. 'in 2008' là thời điểm trong quá khứ → quá khứ đơn: fell." },
        { kind: "gap", text: "The theory has been ___ (prove) correct by several experiments.", answers: ["proven", "proved"], ref: V("prove"), explain: "prove – proved – proved/proven. Cả proven và proved đều đúng." },
        { kind: "gap", text: "Poor planning ___ (lead) to serious delays last year.", answers: ["led"], ref: V("lead"), explain: "lead – led – led. Không viết 'leaded'." },
        { kind: "gap", text: "Last week, the committee ___ (choose) a new venue for the conference.", answers: ["chose"], ref: V("choose"), explain: "choose – chose – chosen. 'Last week' → quá khứ đơn: chose." },
      ],
    },
    {
      title: "Precise verbs & collocations",
      skill: "100 Essential Verbs",
      instructions: "Chọn động từ thay thế chính xác nhất cho từ in đậm, hoặc chọn câu dùng động từ đúng.",
      questions: [
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "The government should **reduce** the stress that students feel before exams.", options: ["alleviate", "decline", "drop", "shrink"], answer: 0, ref: V("reduce"), explain: "alleviate dùng cho nỗi đau, căng thẳng, vấn đề (alleviate stress/poverty). decline, drop, shrink thường dùng cho số lượng tự giảm, không đi với 'stress' theo cách này." },
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "New laws aim to **limit** the use of plastic bags.", options: ["curb", "abolish", "cease", "erect"], answer: 0, ref: V("limit"), explain: "curb = hạn chế, kiềm chế. abolish/cease = chấm dứt hoàn toàn, nghĩa mạnh hơn 'limit'." },
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "Constant criticism can **damage** a child's confidence.", options: ["undermine", "demolish", "wipe out", "erect"], answer: 0, ref: V("damage"), explain: "undermine = làm suy yếu dần (niềm tin, sự tự tin, quyền lực). demolish dùng cho công trình." },
        { kind: "mcq", prompt: "Choose the correct replacement for the word in bold.", text: "All visitors must **follow** the safety rules.", options: ["comply with", "comply to", "obey to", "adhere"], answer: 0, ref: V("follow"), explain: "comply WITH, adhere TO, obey (không có giới từ). 'comply to' và 'obey to' sai." },
        { kind: "mcq", prompt: "Choose the correct replacement for the words in bold.", text: "The success of the plan **depends on** public support.", options: ["hinges on", "hinges at", "relies to", "determines on"], answer: 0, ref: V("depend on"), explain: "hinge ON = phụ thuộc hoàn toàn vào. rely ON (không phải 'relies to')." },
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "The meeting has been **delayed** until next Monday.", options: ["postponed", "cancelled", "prevented", "deterred"], answer: 0, ref: V("delay"), explain: "postpone = dời lịch sang thời điểm sau. cancel = huỷ hẳn, sai nghĩa vì vẫn họp vào thứ Hai." },
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "Technology can **help** communication between teachers and parents.", options: ["facilitate", "assist", "donate", "oversee"], answer: 0, ref: V("help"), explain: "facilitate + process/activity (làm cho dễ dàng hơn). assist thường đi với người: assist someone (in) doing something." },
        { kind: "mcq", prompt: "Choose the best replacement for the word in bold.", text: "Schools should **spend** more money on mental health services.", options: ["allocate", "consume", "purchase", "deposit"], answer: 0, ref: V("spend"), explain: "allocate money/resources to/for something = phân bổ ngân sách." },
        { kind: "mcq", prompt: "Which sentence is correct?", options: ["The committee comprises ten members.", "The committee comprises of ten members.", "The committee comprises with ten members.", "The committee is comprised ten members."], answer: 0, ref: V("include"), explain: "comprise + tân ngữ (không có 'of'). Nếu dùng 'of' thì là consist of hoặc is comprised of." },
        { kind: "mcq", prompt: "Which sentence is correct?", options: ["Please refrain from smoking in the building.", "Please refrain to smoke in the building.", "Please refrain smoking in the building.", "Please refrain for smoking in the building."], answer: 0, ref: V("avoid"), explain: "refrain FROM + V-ing = kiềm chế, không làm gì." },
      ],
    },
    {
      title: "Sentence completion",
      skill: "100 Essential Verbs",
      instructions: "Gõ một động từ ở dạng đúng để hoàn thành câu. Chữ cái đầu và nghĩa tiếng Việt đã được cho sẵn.",
      questions: [
        { kind: "gap", text: "Governments need to t___ the problem of youth unemployment as soon as possible.", hint: "giải quyết, đối phó", answers: ["tackle"], ref: V("deal with"), explain: "tackle a problem/issue = giải quyết một vấn đề (thay cho deal with)." },
        { kind: "gap", text: "The chart i___ how the population of the city changed between 1990 and 2020.", hint: "minh hoạ, cho thấy (hiện tại đơn)", answers: ["illustrates"], ref: V("show"), explain: "The chart illustrates… – chủ ngữ số ít ở hiện tại đơn nên cần -s." },
        { kind: "gap", text: "Air pollution can i___ children's lung development.", hint: "làm suy giảm", answers: ["impair"], ref: V("damage"), explain: "impair = làm suy giảm chức năng (impair health/vision/development)." },
        { kind: "gap", text: "Scientists a___ that sea levels will continue to rise.", hint: "dự đoán trước", answers: ["anticipate"], ref: V("expect"), explain: "anticipate = expect/predict (dự đoán điều sẽ xảy ra)." },
        { kind: "gap", text: "The company has decided to r___ its head office to Singapore.", hint: "di dời", answers: ["relocate"], ref: V("move"), explain: "relocate + something + to + place." },
        { kind: "gap", text: "Engineers are working hard to r___ the fault in the system.", hint: "sửa chữa, khắc phục", answers: ["rectify", "resolve"], ref: V("fix"), explain: "rectify a fault/mistake = khắc phục lỗi. resolve cũng được chấp nhận." },
        { kind: "gap", text: "Strict penalties may d___ people from drink-driving.", hint: "ngăn cản, răn đe", answers: ["deter"], ref: V("prevent"), explain: "deter someone FROM doing something = răn đe, khiến ai không dám làm gì." },
        { kind: "gap", text: "The museum needs more funding to s___ its rare collections.", hint: "bảo vệ", answers: ["safeguard"], ref: V("protect"), explain: "safeguard = bảo vệ khỏi nguy cơ (safeguard collections/rights/health)." },
        { kind: "gap", text: "Construction of the new bridge will c___ next spring.", hint: "bắt đầu", answers: ["commence"], ref: V("start"), explain: "commence = begin/start (trang trọng)." },
        { kind: "gap", text: "Most people o___ for public transport when petrol prices rise.", hint: "chọn", answers: ["opt"], ref: V("choose"), explain: "opt FOR something = chọn. Chủ ngữ 'most people' số nhiều nên không thêm -s." },
      ],
    },
  ],
};
