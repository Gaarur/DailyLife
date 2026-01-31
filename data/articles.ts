export interface Article {
  id: string;
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  tags: string[];
  featuredImage: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  excerpt: string;
  content: ArticleContent[];
  faqs?: FAQ[];
}

export interface ArticleContent {
  type: "heading" | "paragraph" | "list" | "image";
  level?: 2 | 3;
  text?: string;
  items?: string[];
  src?: string;
  alt?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

const articles: Article[] = [
  {
    id: "1",
    slug: "natural-home-remedies-hair-fall-control",
    title: "10 Natural Home Remedies for Hair Fall Control in India",
    metaDescription:
      "Discover 10 effective natural home remedies to control hair fall using ingredients easily available in Indian kitchens. Simple, safe, and proven solutions.",
    category: "hair-skin",
    tags: ["hair fall", "home remedies", "natural treatment", "hair care"],
    featuredImage: "/images/hair-fall-remedies.jpg",
    author: "Dr. Priya Sharma",
    publishedAt: "2026-01-15",
    readTime: 8,
    excerpt:
      "Hair fall is a common problem affecting millions in India. Learn about 10 natural and effective home remedies that can help control hair fall using simple ingredients from your kitchen.",
    content: [
      {
        type: "paragraph",
        text: "Hair fall is one of the most common problems faced by people of all ages in India. Stress, pollution, poor diet, and harsh chemical treatments all contribute to weakening hair roots and causing excessive hair loss. The good news is that you don't always need expensive treatments. Your kitchen has powerful natural ingredients that can help control hair fall effectively.",
      },
      {
        type: "heading",
        level: 2,
        text: "Understanding Hair Fall",
      },
      {
        type: "paragraph",
        text: "Before diving into remedies, it's important to understand that losing 50-100 hair strands per day is completely normal. Hair fall becomes a concern when you notice significantly more hair on your pillow, in the shower drain, or on your comb. Common causes include nutritional deficiencies, hormonal imbalances, stress, and improper hair care.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Coconut Oil and Curry Leaves",
      },
      {
        type: "paragraph",
        text: "Coconut oil is rich in fatty acids that penetrate the hair shaft and reduce protein loss. Curry leaves are packed with amino acids and beta-carotene that strengthen hair follicles.",
      },
      {
        type: "paragraph",
        text: "How to use: Heat 2 tablespoons of coconut oil with a handful of curry leaves until they turn black. Let it cool, strain, and massage into your scalp. Leave overnight and wash the next morning. Use 2-3 times per week.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Onion Juice Treatment",
      },
      {
        type: "paragraph",
        text: "Onion juice contains sulfur which improves blood circulation to hair follicles, reduces inflammation, and promotes hair regrowth. Studies have shown significant improvement in patchy hair loss with onion juice application.",
      },
      {
        type: "paragraph",
        text: "How to use: Extract juice from 1-2 onions, apply directly to the scalp, and leave for 30 minutes before washing with a mild shampoo. The smell can be strong, so adding a few drops of essential oil helps. Apply 2-3 times weekly.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Aloe Vera Gel",
      },
      {
        type: "paragraph",
        text: "Aloe vera contains enzymes that promote healthy hair growth, reduce dandruff, and condition hair naturally. It's gentle and suitable for all hair types.",
      },
      {
        type: "paragraph",
        text: "How to use: Extract fresh aloe vera gel from the leaf, apply directly to scalp and hair, leave for 45 minutes, then rinse with lukewarm water. Use 3 times per week for best results.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. Fenugreek (Methi) Seeds",
      },
      {
        type: "paragraph",
        text: "Fenugreek seeds are rich in proteins and nicotinic acid that strengthen hair shafts and promote growth. They also contain hormone precursors that enhance hair growth.",
      },
      {
        type: "paragraph",
        text: "How to use: Soak 2 tablespoons of fenugreek seeds overnight, grind into a paste in the morning, apply to scalp and hair for 30-40 minutes, then wash. Use twice weekly.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. Amla (Indian Gooseberry)",
      },
      {
        type: "paragraph",
        text: "Amla is extremely rich in Vitamin C and antioxidants that strengthen hair follicles, promote growth, and prevent premature graying.",
      },
      {
        type: "paragraph",
        text: "How to use: Mix amla powder with coconut oil to form a paste, apply to scalp, leave for 30 minutes, and wash. Alternatively, you can consume amla juice daily for internal benefits.",
      },
      {
        type: "heading",
        level: 2,
        text: "6. Egg Mask",
      },
      {
        type: "paragraph",
        text: "Eggs are packed with protein, biotin, and B vitamins essential for hair health. They nourish the scalp and strengthen hair from roots to tips.",
      },
      {
        type: "paragraph",
        text: "How to use: Beat 1-2 eggs (depending on hair length), apply to damp hair and scalp, leave for 20-30 minutes, then wash with cool water and mild shampoo. Use once weekly.",
      },
      {
        type: "heading",
        level: 2,
        text: "7. Hibiscus Flowers and Leaves",
      },
      {
        type: "paragraph",
        text: "Hibiscus is a natural hair conditioner that prevents hair fall, promotes growth, and treats dandruff. It's been used in traditional Indian hair care for centuries.",
      },
      {
        type: "paragraph",
        text: "How to use: Grind hibiscus flowers and leaves into a paste with water, apply to hair and scalp, leave for 30 minutes, then rinse. Use 2-3 times weekly.",
      },
      {
        type: "heading",
        level: 2,
        text: "8. Neem Leaves",
      },
      {
        type: "paragraph",
        text: "Neem has antibacterial and antifungal properties that keep the scalp healthy and prevent infections that can cause hair fall.",
      },
      {
        type: "paragraph",
        text: "How to use: Boil neem leaves in water, let it cool, and use as a final rinse after shampooing. You can also make a paste of neem leaves and apply directly to the scalp.",
      },
      {
        type: "heading",
        level: 2,
        text: "9. Green Tea Rinse",
      },
      {
        type: "paragraph",
        text: "Green tea contains antioxidants that promote hair growth and prevent hair loss. It's simple to use and very effective.",
      },
      {
        type: "paragraph",
        text: "How to use: Brew 2 green tea bags in hot water, let it cool completely, and apply to scalp and hair after shampooing. Leave for 10 minutes before rinsing. Use after every hair wash.",
      },
      {
        type: "heading",
        level: 2,
        text: "10. Yogurt and Honey Mask",
      },
      {
        type: "paragraph",
        text: "Yogurt contains probiotics and lactic acid that clean the scalp, while honey is a natural humectant that retains moisture. Together they strengthen hair and reduce breakage.",
      },
      {
        type: "paragraph",
        text: "How to use: Mix 2 tablespoons each of yogurt and honey, apply to hair and scalp, leave for 30 minutes, then wash thoroughly. Use twice weekly.",
      },
      {
        type: "heading",
        level: 2,
        text: "Additional Tips for Hair Fall Control",
      },
      {
        type: "list",
        items: [
          "Eat a balanced diet rich in proteins, vitamins, and minerals",
          "Stay hydrated by drinking at least 8 glasses of water daily",
          "Avoid tight hairstyles that pull on hair roots",
          "Use a wide-toothed comb to prevent hair breakage",
          "Minimize heat styling and chemical treatments",
          "Manage stress through yoga, meditation, or exercise",
          "Get adequate sleep (7-8 hours daily)",
          "Avoid washing hair with very hot water",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "When to See a Doctor",
      },
      {
        type: "paragraph",
        text: "While home remedies are effective for mild to moderate hair fall, you should consult a dermatologist if you experience sudden or severe hair loss, patchy bald spots, hair loss accompanied by itching or burning, or if home remedies show no improvement after 3-4 months of consistent use.",
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Natural home remedies for hair fall are safe, affordable, and effective when used consistently. Remember that hair growth takes time, so patience and regular application are key. Combine these remedies with a healthy lifestyle for best results. Start with one or two remedies that suit your hair type and gradually incorporate others as needed.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to see results from home remedies?",
        answer:
          "Most people start seeing noticeable improvement in 4-8 weeks with consistent use. However, significant hair growth may take 3-6 months as hair naturally grows slowly.",
      },
      {
        question: "Can I use multiple remedies together?",
        answer:
          "Yes, you can alternate between different remedies throughout the week. However, avoid mixing too many ingredients at once. Stick to one remedy per application for best results.",
      },
      {
        question: "Are these remedies safe for colored or chemically treated hair?",
        answer:
          "Most of these remedies are safe, but ingredients like lemon or amla may slightly lighten hair color. If you have chemically treated hair, do a patch test first and consider consulting your stylist.",
      },
      {
        question: "How often should I oil my hair?",
        answer:
          "Oiling 2-3 times per week is ideal for most hair types. Over-oiling can make hair greasy and attract dirt, while under-oiling may not provide sufficient nourishment.",
      },
    ],
  },
  {
    id: "2",
    slug: "vitamin-d-deficiency-symptoms",
    title: "Vitamin D Deficiency Symptoms: Signs You Should Not Ignore",
    metaDescription:
      "Learn about vitamin D deficiency symptoms, causes, and solutions. Recognize the warning signs early and take action to improve your health naturally.",
    category: "vitamins",
    tags: [
      "vitamin D",
      "deficiency symptoms",
      "health",
      "nutrition",
      "vitamin deficiency",
    ],
    featuredImage: "/images/vitamin-d-deficiency.jpg",
    author: "Dr. Rajesh Kumar",
    publishedAt: "2026-01-18",
    readTime: 7,
    excerpt:
      "Vitamin D deficiency is surprisingly common in India despite abundant sunshine. Discover the key symptoms, risk factors, and how to ensure you're getting enough of this crucial vitamin.",
    content: [
      {
        type: "paragraph",
        text: "Vitamin D is often called the 'sunshine vitamin' because our bodies produce it when skin is exposed to sunlight. Despite living in a sunny country like India, vitamin D deficiency is surprisingly common, affecting people of all ages. Understanding the symptoms and taking timely action is crucial for maintaining good health.",
      },
      {
        type: "heading",
        level: 2,
        text: "What is Vitamin D and Why is it Important?",
      },
      {
        type: "paragraph",
        text: "Vitamin D is a fat-soluble vitamin that plays multiple critical roles in the body. It helps absorb calcium and phosphorus, making it essential for strong bones and teeth. Beyond bone health, vitamin D supports immune function, regulates mood, supports cardiovascular health, and plays a role in cell growth and inflammation control.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Symptoms of Vitamin D Deficiency",
      },
      {
        type: "heading",
        level: 3,
        text: "1. Frequent Illness or Infections",
      },
      {
        type: "paragraph",
        text: "One of vitamin D's most important roles is supporting immune system function. If you find yourself getting sick often, especially with respiratory infections like colds and flu, low vitamin D levels could be a contributing factor. Studies show that vitamin D deficiency increases susceptibility to respiratory tract infections.",
      },
      {
        type: "heading",
        level: 3,
        text: "2. Persistent Fatigue and Tiredness",
      },
      {
        type: "paragraph",
        text: "Feeling exhausted despite getting adequate sleep is a common symptom. Many people don't realize that low vitamin D levels can cause significant fatigue that affects daily activities. Research has found that vitamin D supplementation can improve energy levels in people with deficiency.",
      },
      {
        type: "heading",
        level: 3,
        text: "3. Bone and Back Pain",
      },
      {
        type: "paragraph",
        text: "Vitamin D helps your body absorb calcium, which is essential for bone health. Insufficient vitamin D can lead to bone pain, particularly in the lower back, hips, and legs. This pain often feels like a deep ache and worsens with movement.",
      },
      {
        type: "heading",
        level: 3,
        text: "4. Depression and Mood Changes",
      },
      {
        type: "paragraph",
        text: "Research has linked low vitamin D levels with depression, particularly seasonal affective disorder (SAD). Vitamin D receptors are present in areas of the brain responsible for mood regulation. People with vitamin D deficiency may experience low mood, sadness, or depression.",
      },
      {
        type: "heading",
        level: 3,
        text: "5. Slow Wound Healing",
      },
      {
        type: "paragraph",
        text: "If you notice that cuts and wounds take longer than normal to heal, it could indicate vitamin D deficiency. Vitamin D plays a crucial role in controlling inflammation and fighting infection, both essential for proper wound healing.",
      },
      {
        type: "heading",
        level: 3,
        text: "6. Hair Loss",
      },
      {
        type: "paragraph",
        text: "While hair loss can have many causes, severe vitamin D deficiency has been linked to hair loss conditions, particularly alopecia areata. Vitamin D stimulates hair follicles, and deficiency may contribute to hair thinning and loss.",
      },
      {
        type: "heading",
        level: 3,
        text: "7. Muscle Pain and Weakness",
      },
      {
        type: "paragraph",
        text: "Vitamin D deficiency can cause muscle pain, weakness, and difficulty climbing stairs or getting up from a sitting position. This occurs because vitamin D receptors are present in nerve cells responsible for detecting pain.",
      },
      {
        type: "heading",
        level: 2,
        text: "Who is at Risk of Vitamin D Deficiency?",
      },
      {
        type: "list",
        items: [
          "People who spend most of their time indoors",
          "Those who always use sunscreen (which blocks vitamin D production)",
          "People with darker skin tones (melanin reduces vitamin D production)",
          "Elderly individuals (skin becomes less efficient at making vitamin D)",
          "People who are overweight or obese",
          "Those living in areas with high pollution",
          "Individuals with conditions affecting vitamin D absorption (like Crohn's disease)",
          "People following strict vegan diets",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to Test for Vitamin D Deficiency",
      },
      {
        type: "paragraph",
        text: "The only way to know for certain if you have vitamin D deficiency is through a blood test called 25-hydroxy vitamin D test. Your doctor can order this test if you have symptoms or risk factors. Generally, levels below 20 ng/mL are considered deficient, 20-30 ng/mL are insufficient, and 30-50 ng/mL are adequate.",
      },
      {
        type: "heading",
        level: 2,
        text: "Natural Sources of Vitamin D",
      },
      {
        type: "heading",
        level: 3,
        text: "Sunlight Exposure",
      },
      {
        type: "paragraph",
        text: "The most natural way to get vitamin D is through sun exposure. Aim for 10-30 minutes of midday sunlight several times per week. People with darker skin may need more time. Expose your arms, legs, and back when possible, as clothing blocks vitamin D production.",
      },
      {
        type: "heading",
        level: 3,
        text: "Food Sources",
      },
      {
        type: "paragraph",
        text: "While few foods naturally contain vitamin D, you can get it from fatty fish (salmon, mackerel, sardines), fish liver oils, egg yolks, fortified milk and dairy products, fortified orange juice and cereals, and mushrooms exposed to UV light.",
      },
      {
        type: "heading",
        level: 3,
        text: "Supplements",
      },
      {
        type: "paragraph",
        text: "If you can't get enough vitamin D from sunlight and food, supplements are an effective option. Vitamin D3 (cholecalciferol) is generally recommended over D2 as it's more effective at raising blood levels. Always consult your doctor before starting supplements to determine the right dosage.",
      },
      {
        type: "heading",
        level: 2,
        text: "Recommended Daily Intake",
      },
      {
        type: "paragraph",
        text: "The recommended daily allowance (RDA) varies by age: Infants 0-12 months: 400 IU, Children 1-18 years: 600 IU, Adults 19-70 years: 600 IU, Adults over 70: 800 IU, Pregnant and breastfeeding women: 600 IU. However, people with deficiency may need higher doses under medical supervision.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tips to Prevent Vitamin D Deficiency",
      },
      {
        type: "list",
        items: [
          "Spend time outdoors daily, especially during midday",
          "Eat vitamin D-rich foods regularly",
          "Consider supplements if you're at risk (consult your doctor)",
          "Don't over-apply sunscreen for short sun exposures",
          "Maintain a healthy weight",
          "Get regular checkups and blood tests if needed",
          "If you work indoors, take breaks outside when possible",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Vitamin D deficiency is a common but often overlooked health issue. Recognizing the symptoms early and taking appropriate action can prevent serious health complications. If you experience multiple symptoms mentioned above, especially persistent fatigue, bone pain, or frequent infections, consider getting your vitamin D levels checked. Simple lifestyle changes, dietary adjustments, and supplements when needed can help maintain optimal vitamin D levels and support overall health.",
      },
    ],
    faqs: [
      {
        question: "Can I get vitamin D through a window?",
        answer:
          "No, glass blocks UVB rays which are necessary for vitamin D production. You need direct sunlight on your skin to produce vitamin D.",
      },
      {
        question: "Is it possible to get too much vitamin D?",
        answer:
          "Yes, though it's rare. Excessive vitamin D (usually from supplements) can cause toxicity, leading to nausea, weakness, and kidney problems. Stick to recommended doses and get blood tests if taking high-dose supplements.",
      },
      {
        question: "How quickly can I correct vitamin D deficiency?",
        answer:
          "With proper supplementation, vitamin D levels can improve in 2-3 months. However, the timeline depends on the severity of deficiency and the dosage prescribed by your doctor.",
      },
      {
        question: "Does vitamin D help with weight loss?",
        answer:
          "While vitamin D itself doesn't directly cause weight loss, deficiency can make it harder to lose weight. Maintaining adequate levels supports better metabolism and energy levels, which can aid weight management efforts.",
      },
    ],
  },
  {
    id: "3",
    slug: "eye-strain-phone-exercises",
    title: "Eye Strain from Phone: 5 Easy Exercises to Reduce Fatigue",
    metaDescription:
      "Suffering from eye strain due to excessive phone use? Learn 5 simple and effective eye exercises to reduce fatigue, improve vision, and protect your eyes.",
    category: "eye-vision",
    tags: [
      "eye strain",
      "phone use",
      "eye exercises",
      "digital eye strain",
      "eye health",
    ],
    featuredImage: "/images/eye-strain-phone.jpg",
    author: "Dr. Meera Patel",
    publishedAt: "2026-01-20",
    readTime: 6,
    excerpt:
      "Spending hours on your phone? Eye strain is a common side effect. Discover 5 simple exercises you can do anywhere to relieve eye fatigue and protect your vision.",
    content: [
      {
        type: "paragraph",
        text: "In today's digital age, most of us spend several hours daily staring at phone screens. Whether it's for work, socialentertainment, or staying connected, excessive screen time often leads to eye strain, also known as digital eye strain or computer vision syndrome. The good news is that simple eye exercises can significantly reduce discomfort and protect your vision.",
      },
      {
        type: "heading",
        level: 2,
        text: "Understanding Digital Eye Strain",
      },
      {
        type: "paragraph",
        text: "Digital eye strain occurs when your eyes get tired from intense use, particularly when focusing on digital screens for extended periods. Unlike printed pages, digital screens have glare, flicker, and reduced contrast, making your eyes work harder. Additionally, we tend to blink less when using phones, leading to dry and irritated eyes.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Symptoms of Eye Strain",
      },
      {
        type: "list",
        items: [
          "Tired, aching, or burning eyes",
          "Blurred or double vision",
          "Headaches, especially around the temples",
          "Dry or watery eyes",
          "Difficulty focusing",
          "Increased sensitivity to light",
          "Neck and shoulder pain",
          "Feeling like you can't keep your eyes open",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "5 Effective Eye Exercises for Phone Users",
      },
      {
        type: "heading",
        level: 3,
        text: "Exercise 1: The 20-20-20 Rule",
      },
      {
        type: "paragraph",
        text: "This is the most important exercise for anyone who uses digital devices. The 20-20-20 rule is simple but incredibly effective at preventing eye strain.",
      },
      {
        type: "paragraph",
        text: "How to do it: Every 20 minutes, take a 20-second break and look at something 20 feet (about 6 meters) away. This allows your eye muscles to relax and reduces the strain of continuous close-up focus. Set a timer on your phone to remind yourself every 20 minutes. During these breaks, focus on a distant object like a tree, building, or anything far away. Blink naturally during this time to refresh your eyes.",
      },
      {
        type: "heading",
        level: 3,
        text: "Exercise 2: Eye Rolling",
      },
      {
        type: "paragraph",
        text: "Eye rolling helps relax the muscles around your eyes and improves blood circulation, reducing tension and fatigue.",
      },
      {
        type: "paragraph",
        text: "How to do it: Sit comfortably and close your eyes. Slowly roll your eyes in a circular motion—up, right, down, left—making the largest circle you comfortably can. Do this 5 times clockwise, then 5 times counter-clockwise. Keep the movement slow and controlled. You can do this exercise every hour or whenever your eyes feel tired. This exercise also helps if you've been focusing on your phone for too long.",
      },
      {
        type: "heading",
        level: 3,
        text: "Exercise 3: Focus Change (Near and Far)",
      },
      {
        type: "paragraph",
        text: "This exercise strengthens your focusing muscles and improves flexibility, helping your eyes adjust better between different distances.",
      },
      {
        type: "paragraph",
        text: "How to do it: Hold your thumb about 10 inches from your face and focus on it for 5-10 seconds. Then, shift your focus to something about 10-20 feet away for 5-10 seconds. Alternate between near (thumb) and far (distant object) for 5-10 repetitions. This helps your eyes practice adjusting focus, which becomes strained when staring at a phone screen for long periods. Do this exercise 2-3 times daily, especially after long phone sessions.",
      },
      {
        type: "heading",
        level: 3,
        text: "Exercise 4: Palming",
      },
      {
        type: "paragraph",
        text: "Palming is a relaxation technique that gives your eyes complete rest and helps relieve strain quickly.",
      },
      {
        type: "paragraph",
        text: "How to do it: Rub your palms together vigorously for 10-15 seconds until they feel warm. Close your eyes and gently place your warm palms over them without applying pressure to your eyeballs. Rest your fingers on your forehead and your palms over your eyes, creating complete darkness. Keep them there for 30-60 seconds while breathing deeply and relaxing. When you remove your hands, slowly open your eyes and blink several times. This exercise is perfect for a quick reset during long phone use or work sessions.",
      },
      {
        type: "heading",
        level: 3,
        text: "Exercise 5: Figure Eight Tracing",
      },
      {
        type: "paragraph",
        text: "This exercise improves eye muscle flexibility and control, helping reduce strain from fixed phone gazing.",
      },
      {
        type: "paragraph",
        text: "How to do it: Imagine a large figure 8 (or infinity symbol) about 10 feet away from you. Slowly trace the shape with your eyes without moving your head. Trace it one way for 30 seconds, then reverse direction for another 30 seconds. Keep the movement smooth and controlled. This exercise works all the eye muscles and is particularly helpful after extended screen time. Perform this 2-3 times daily.",
      },
      {
        type: "heading",
        level: 2,
        text: "Additional Tips to Prevent Eye Strain",
      },
      {
        type: "list",
        items: [
          "Adjust screen brightness to match your surroundings—not too bright or too dim",
          "Increase text size on your phone for easier reading",
          "Hold your phone 16-18 inches away from your face",
          "Use the phone at or slightly below eye level",
          "Enable blue light filters or night mode, especially in the evening",
          "Blink frequently to keep eyes moist (we blink 66% less when using screens)",
          "Keep your phone screen clean to reduce glare",
          "Use artificial tears if your eyes feel dry",
          "Ensure proper lighting in your room—avoid using phones in darkness",
          "Take regular breaks from screen time",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "When to See a Doctor",
      },
      {
        type: "paragraph",
        text: "While eye exercises help reduce strain, you should consult an eye specialist if you experience persistent vision problems, sudden vision changes, severe headaches, eye pain that doesn't improve, or symptoms that interfere with daily activities. These could indicate underlying vision problems that need professional attention.",
      },
      {
        type: "heading",
        level: 2,
        text: "Creating a Healthy Phone Habit",
      },
      {
        type: "paragraph",
        text: "Beyond exercises, developing healthier phone habits is crucial. Set daily screen time limits, avoid using phones before bedtime (blue light affects sleep), take phone-free breaks throughout the day, and use voice features when possible to reduce screen time. Consider the 'digital sunset' approach—no screens 1-2 hours before sleep.",
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Eye strain from phone use is increasingly common but entirely manageable with the right practices. These five simple exercises—the 20-20-20 rule, eye rolling, focus change, palming, and figure eight tracing—can significantly reduce eye fatigue when done regularly. Combine them with healthy screen habits and proper ergonomics for optimal eye health. Remember, your eyes are precious, and taking a few minutes daily to care for them will protect your vision for years to come.",
      },
    ],
    faqs: [
      {
        question: "How often should I do these eye exercises?",
        answer:
          "Ideally, incorporate these exercises throughout your day. The 20-20-20 rule should be followed continuously, while other exercises can be done 2-3 times daily or whenever your eyes feel tired.",
      },
      {
        question: "Can eye exercises improve my vision?",
        answer:
          "Eye exercises can reduce strain and fatigue but won't correct refractive errors like nearsightedness or farsightedness. However, they help maintain eye health and may prevent worsening of digital eye strain.",
      },
      {
        question: "Do blue light glasses really help?",
        answer:
          "Blue light glasses can help some people, though results vary. Reducing screen time and using built-in blue light filters are equally effective. If interested, try them and see if they reduce your symptoms.",
      },
      {
        question: "Is eye strain permanent?",
        answer:
          "No, digital eye strain is not permanent. It's a temporary condition that improves with rest and proper eye care. However, ignoring it can lead to persistent discomfort and may worsen existing vision problems.",
      },
    ],
  },
];

export default articles;

// Helper functions
export function getAllArticles(): Article[] {
  return articles.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles
    .filter((article) => article.category === category)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getRelatedArticles(
  currentSlug: string,
  category: string,
  limit: number = 3
): Article[] {
  return articles
    .filter(
      (article) => article.slug !== currentSlug && article.category === category
    )
    .slice(0, limit);
}

export function searchArticles(query: string): Article[] {
  const lowerQuery = query.toLowerCase();
  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.metaDescription.toLowerCase().includes(lowerQuery) ||
      article.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}
