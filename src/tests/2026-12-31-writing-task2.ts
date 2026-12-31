// Kiểm tra 31/12/2026 – Writing Task 2 (40 câu).
// Template theo tài liệu "Khung template IELTS Writing Task 2" (5 dạng, phần chữ đỏ),
// từ vựng theo chủ đề hay gặp và paraphrase dễ dùng.
import type { TestDef } from "./types";

const W = (word: string) => ({ cat: "writing2" as const, word });

export const test20261231Writing2: TestDef = {
  id: "kt-2026-12-31-writing2",
  title: "Writing Task 2 – Template & từ vựng",
  date: "2026-12-31",
  durationMin: 40,
  description: "40 câu · Nhận diện 5 dạng đề, điền template (phần chữ đỏ) của cả 5 dạng, từ vựng các chủ đề hay gặp và paraphrase bắt buộc phải nhớ.",
  parts: [
    {
      title: "Nhận diện dạng đề",
      skill: "5 dạng Task 2",
      instructions: "Đọc đề và chọn đúng dạng bài để dùng template phù hợp.",
      questions: [
        { kind: "mcq", prompt: "“Some people think that university education should be free for everyone. Do you agree or disagree?”", options: ["Opinion (Agree/Disagree)", "Discussion (Discuss both views)", "Advantages & Disadvantages", "Two-part question"], answer: 0, explain: "“Do you agree or disagree?” → dạng Opinion." },
        { kind: "mcq", prompt: "“More and more people are shopping online. Do the advantages outweigh the disadvantages?”", options: ["Advantages & Disadvantages", "Opinion (Agree/Disagree)", "Problem / Solution", "Discussion (Discuss both views)"], answer: 0, explain: "“Do the advantages outweigh the disadvantages?” → dạng Advantages & Disadvantages." },
        { kind: "mcq", prompt: "“Some people think studying in groups is better, while others prefer studying alone. Discuss both views and give your opinion.”", options: ["Discussion (Discuss both views)", "Opinion (Agree/Disagree)", "Two-part question", "Cause / Solution"], answer: 0, explain: "“Discuss both these views and give your own opinion” → dạng Discussion." },
        { kind: "mcq", prompt: "“Traffic congestion is a serious problem in many cities. What are the causes of this and what solutions can be used to solve it?”", options: ["Cause / Solution", "Two-part question", "Advantages & Disadvantages", "Opinion (Agree/Disagree)"], answer: 0, explain: "Hỏi nguyên nhân + giải pháp → dạng Problem / Cause / Solution, viết Body Reason + Body Solution." },
        { kind: "mcq", prompt: "“Success in life depends on hard work. To what extent do you agree? What other factors contribute to success?”", options: ["Two-part question", "Opinion (Agree/Disagree)", "Discussion (Discuss both views)", "Advantages & Disadvantages"], answer: 0, explain: "Đề có 2 câu hỏi riêng biệt liên tiếp → dạng Two-part question: mỗi thân bài trả lời một câu hỏi." },
      ],
    },
    {
      title: "Template – viết phần chữ đỏ",
      skill: "Opinion · Adv & Disadv · Discussion · Problem/Solution · Two-part",
      instructions: "Gõ từ còn thiếu trong template (đúng như tài liệu). Câu có chữ cái đầu: gõ cả từ.",
      questions: [
        { kind: "gap", text: "[Opinion – Mở bài] Nowadays, there is an ongoing ___ about whether higher education should be free of charge for all students.", answers: ["debate"], ref: W("the debate over"), explain: "Nowadays, there is an ongoing debate about whether … (đề bài – paraphrase)." },
        { kind: "gap", text: "[Opinion – Mở bài] From my ___, I completely agree with this idea because of two main reasons.", hint: "quan điểm", answers: ["perspective"], explain: "From my perspective, I completely agree/disagree with this idea because of two main reasons." },
        { kind: "gap", text: "[Opinion – Body 1] Firstly, the main reason why I ___ this view is that …", hint: "ủng hộ", answers: ["support"], explain: "Firstly, the main reason why I support this view is that … (luận điểm 1)." },
        { kind: "gap", text: "[Opinion – Body 2] B___ … (luận điểm 1), another important factor is that … (luận điểm 2).", hint: "ngoài … ra", answers: ["beyond"], explain: "Beyond … (luận điểm 1), another important factor is that … (luận điểm 2)." },
        { kind: "gap", text: "[Adv & Disadv – Mở bài] In recent years, buying goods via the internet has become increasingly common. While this trend brings certain benefits, I believe that its ___ are much more significant.", hint: "nhược điểm (số nhiều)", answers: ["drawbacks"], ref: W("drawback"), explain: "While this trend brings certain benefits, I believe that its drawbacks are much more significant." },
        { kind: "gap", text: "[Adv & Disadv – Body 1] On the one hand, this development offers several ___ advantages.", hint: "đáng chú ý", answers: ["notable"], explain: "On the one hand, this development offers several notable advantages. First of all, …" },
        { kind: "gap", text: "[Adv & Disadv – Body 2] On the other hand, I would argue that the disadvantages of this trend are more serious. The main ___ is that …", hint: "mối lo ngại", answers: ["concern"], explain: "The main concern is that … (luận điểm 1). This is because …" },
        { kind: "gap", text: "[Discussion – Mở bài] Although both arguments are reasonable, I personally ___ towards the latter.", hint: "nghiêng (về)", answers: ["lean"], ref: W("lean towards"), explain: "Although both arguments are reasonable, I personally lean towards the latter/former." },
        { kind: "gap", text: "[Discussion – Body 2] On the other hand, I agree with those who think that … (quan điểm 2). The ___ reason is that …", hint: "chính, quan trọng nhất", answers: ["primary"], explain: "The primary reason is that … (luận điểm 1). For example, …" },
        { kind: "gap", text: "[Discussion – Kết bài] In conclusion, while group study has certain ___, I am of the opinion that studying alone is more effective.", hint: "ưu điểm, giá trị", answers: ["merits"], ref: W("I am of the opinion that"), explain: "In conclusion, while … has certain merits, I am of the opinion that … because …" },
        { kind: "gap", text: "[Problem/Solution – Mở bài] In recent times, traffic congestion in big cities has become a major ___.", answers: ["concern"], explain: "In recent times, … (đề bài – paraphrase) has become a major concern." },
        { kind: "gap", text: "[Problem/Solution – Mở bài] Several reasons account for this trend, and ___ measures should be taken.", hint: "khả thi", answers: ["feasible"], ref: W("feasible"), explain: "Several [reasons / problems] account for this trend, and feasible measures should be taken / serious impacts may occur." },
        { kind: "gap", text: "[Solution] Urgent actions are required to address this issue. One feasible ___ is for the government to invest in public transport.", hint: "biện pháp", answers: ["measure"], explain: "One feasible measure is for [chính phủ/trường học/cá nhân] to … (giải pháp 1). This would help to …" },
        { kind: "gap", text: "[Kết bài P/S] In conclusion, while this trend s___ from several factors, it can lead to serious consequences if effective measures are not implemented promptly.", hint: "bắt nguồn (từ)", answers: ["stems"], ref: W("stem from"), explain: "while this trend stems from several factors/causes, it can lead to serious consequences if effective measures are not implemented promptly." },
        { kind: "gap", text: "[Two-part – Kết bài] In conclusion, while hard work is essential for personal achievements, I strongly ___ that luck and interpersonal skills also significantly contribute to success.", hint: "giữ quan điểm", answers: ["hold"], explain: "In conclusion, while … (tóm tắt câu 1), I strongly hold that … (tóm tắt câu 2)." },
      ],
    },
    {
      title: "Từ vựng theo chủ đề hay gặp",
      skill: "Education · Environment · Technology · Health · Crime · Government · Work · Society",
      instructions: "Gõ từ còn thiếu hoặc chọn đáp án đúng.",
      questions: [
        { kind: "gap", text: "Education: Schools should help students develop c___ thinking instead of rote learning.", hint: "phản biện", answers: ["critical"], ref: W("develop critical thinking"), explain: "develop critical thinking = phát triển tư duy phản biện." },
        { kind: "mcq", prompt: "Education: “Every child should have ___ to education, regardless of their family income.”", options: ["equal access", "same access", "equal accessing", "equally access"], answer: 0, ref: W("equal access to education"), explain: "equal access to education = quyền tiếp cận giáo dục bình đẳng." },
        { kind: "gap", text: "Environment: Governments should invest more in r___ energy such as solar and wind power.", hint: "tái tạo", answers: ["renewable"], ref: W("renewable energy"), explain: "renewable energy = năng lượng tái tạo." },
        { kind: "mcq", prompt: "Environment: “We must protect the planet for ___.”", options: ["future generations", "next generation people", "future generators", "later generation"], answer: 0, ref: W("future generations"), explain: "for future generations = cho các thế hệ tương lai." },
        { kind: "mcq", prompt: "Technology: “Modern technology is ___: it brings many benefits but also serious risks.”", options: ["a double-edged sword", "a piece of cake", "a global village", "a safety net"], answer: 0, ref: W("a double-edged sword"), explain: "a double-edged sword = con dao hai lưỡi." },
        { kind: "gap", text: "Health: A s___ lifestyle, such as sitting for long hours, can lead to obesity.", hint: "ít vận động", answers: ["sedentary"], ref: W("sedentary lifestyle"), explain: "a sedentary lifestyle = lối sống ít vận động." },
        { kind: "mcq", prompt: "Health: “Eating too much junk food can be ___ health.”", options: ["detrimental to", "detrimental for", "harmful with", "damage to"], answer: 0, ref: W("be detrimental to health"), explain: "be detrimental to + N = có hại cho. (harmful to cũng đúng, nhưng không phải harmful with)." },
        { kind: "gap", text: "Crime: Prisons should focus on r___ so that offenders can return to society.", hint: "sự cải tạo", answers: ["rehabilitation"], ref: W("rehabilitation"), explain: "rehabilitation = cải tạo, giúp người phạm tội tái hoà nhập." },
        { kind: "gap", text: "Government: The government should r___ awareness of the dangers of plastic waste.", hint: "nâng cao (nhận thức)", answers: ["raise"], ref: W("raise awareness"), explain: "raise awareness of + N = nâng cao nhận thức về." },
        { kind: "mcq", prompt: "Work: “Many employees today care more about ___ than a high salary.”", options: ["work-life balance", "life-work balancing", "balance of working life", "work-balance life"], answer: 0, ref: W("work-life balance"), explain: "work-life balance = cân bằng công việc – cuộc sống." },
        { kind: "gap", text: "Urbanisation: Rapid population growth puts a s___ on public services in big cities.", hint: "áp lực", answers: ["strain"], ref: W("put a strain on"), explain: "put a strain on + N = gây áp lực lên." },
        { kind: "mcq", prompt: "Society: “Excessive social media use is ___ among teenagers.”", options: ["a growing concern", "a growing concerning", "a grown concern", "a concern growing up"], answer: 0, ref: W("a growing concern"), explain: "a growing concern = mối lo ngại ngày càng tăng." },
      ],
    },
    {
      title: "Paraphrase bắt buộc phải nhớ",
      skill: "Paraphrase",
      instructions: "Chọn cách paraphrase đúng nghĩa và tự nhiên nhất.",
      questions: [
        { kind: "mcq", prompt: "university education = ?", options: ["higher / tertiary education", "high school education", "primary education", "vocational training"], answer: 0, explain: "university education = higher education = tertiary education (như ví dụ mẫu trong template)." },
        { kind: "mcq", prompt: "free (for students) = ?", options: ["free of charge / funded by the government", "freedom", "freely", "cheap"], answer: 0, explain: "free → free of charge / funded by the government / without tuition fees." },
        { kind: "mcq", prompt: "shopping online = ?", options: ["buying goods via the internet", "going shopping in malls", "online selling", "spending money"], answer: 0, explain: "shopping online = buying goods via the internet / online shopping / e-commerce." },
        { kind: "mcq", prompt: "studying alone = ?", options: ["studying individually / self-study", "studying lonely", "studying in groups", "studying together"], answer: 0, explain: "alone → individually / independently; studying alone = self-study." },
        { kind: "mcq", prompt: "advantages and disadvantages = ?", options: ["benefits and drawbacks", "benefits and drawers", "positives and minus", "good and bad sides of the coin"], answer: 0, ref: W("drawback"), explain: "advantages = benefits / merits / positive aspects; disadvantages = drawbacks / shortcomings / negative aspects." },
        { kind: "mcq", prompt: "important = ?", options: ["crucial / vital / essential", "importance", "importantly", "famous"], answer: 0, explain: "important → crucial, vital, essential, play a vital role." },
        { kind: "mcq", prompt: "solve a problem = ?", options: ["address / tackle / combat an issue", "make a problem", "cause an issue", "solve an issue happen"], answer: 0, ref: W("combat"), explain: "solve → address / tackle / deal with; problem → issue. combat dùng với tội phạm, ô nhiễm, biến đổi khí hậu…" },
        { kind: "mcq", prompt: "cause (động từ) = ?", options: ["lead to / result in", "result from", "stem from", "because of"], answer: 0, ref: W("stem from"), explain: "A causes B = A leads to / results in B. Ngược lại: B results from / stems from A." },
      ],
    },
  ],
};
