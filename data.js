/* 
  Data Engine: Massive structured bilingual records.
  To add more, simply push objects to these arrays.
*/

window.grammarTenses = [
  { t: "Simple Present", f: "Subject + V1 + Object", e_en: "I speak English.", e_mr: "मी इंग्रजी बोलते." },
  { t: "Present Continuous", f: "Sub + am/is/are + V(ing)", e_en: "I am speaking English.", e_mr: "मी इंग्रजी बोलत आहे." },
  { t: "Present Perfect", f: "Sub + have/has + V3", e_en: "I have spoken English.", e_mr: "मी इंग्रजी बोललो आहे." },
  { t: "Present Perfect Continuous", f: "Sub + have/has been + V(ing)", e_en: "I have been speaking.", e_mr: "मी बोलत आलो आहे." },
  { t: "Simple Past", f: "Subject + V2 + Object", e_en: "I spoke English.", e_mr: "मी इंग्रजी बोलले." },
  { t: "Past Continuous", f: "Sub + was/were + V(ing)", e_en: "I was speaking English.", e_mr: "मी इंग्रजी बोलत होते." },
  { t: "Past Perfect", f: "Sub + had + V3", e_en: "I had spoken English.", e_mr: "मी इंग्रजी बोललो होतो." },
  { t: "Past Perfect Continuous", f: "Sub + had been + V(ing)", e_en: "I had been speaking.", e_mr: "मी बोलत आलो होतो." },
  { t: "Simple Future", f: "Subject + will + V1", e_en: "I will speak English.", e_mr: "मी इंग्रजी बोलेन." },
  { t: "Future Continuous", f: "Sub + will be + V(ing)", e_en: "I will be speaking English.", e_mr: "मी इंग्रजी बोलत असेन." },
  { t: "Future Perfect", f: "Sub + will have + V3", e_en: "I will have spoken English.", e_mr: "मी इंग्रजी बोललेला असेन." },
  { t: "Future Perfect Continuous", f: "Sub + will have been + V(ing)", e_en: "I will have been speaking.", e_mr: "मी बोलत आलेला असेन." }
];

window.dailyWords = [
  // --- DAILY LIFE / COMMON ---
  { eng:"Always", mar:"नेहमी / सतत" }, { eng:"Never", mar:"कधीही नाही" }, { eng:"Everything", mar:"सर्वकाही" },
  { eng:"Nothing", mar:"काहीही नाही" }, { eng:"Sometimes", mar:"कधीकधी" }, { eng:"Often", mar:"अनेकदा" },
  { eng:"Beautiful", mar:"सुंदर" }, { eng:"Ugly", mar:"कुरुप" }, { eng:"Cheap", mar:"स्वस्त" },
  { eng:"Expensive", mar:"महाग" }, { eng:"Early", mar:"लवकर" }, { eng:"Late", mar:"उशिरा" },
  { eng:"Easy", mar:"सोपे" }, { eng:"Hard", mar:"कठीण" }, { eng:"Fast", mar:"जलद" },
  { eng:"Slow", mar:"हळू" }, { eng:"Good", mar:"चांगले" }, { eng:"Bad", mar:"वाईट" },
  { eng:"Happy", mar:"आनंदी" }, { eng:"Sad", mar:"दुःखी" }, { eng:"Large", mar:"मोठे" },
  { eng:"Small", mar:"लहान" }, { eng:"Light", mar:"हलके / उजेड" }, { eng:"Heavy", mar:"जड" },
  { eng:"New", mar:"नवीन" }, { eng:"Old", mar:"जुने" }, { eng:"Open", mar:"उघडे" },
  { eng:"Closed", mar:"बंद" }, { eng:"Right", mar:"बरोबर / उजवीकडे" }, { eng:"Left", mar:"डावीकडे" },
  { eng:"Wrong", mar:"चुकीचे" }, { eng:"Strong", mar:"मजबूत" }, { eng:"Weak", mar:"कमकुवत" }, 
  { eng:"Clean", mar:"स्वच्छ" }, { eng:"Dirty", mar:"घाणेरडे" }, { eng:"Correct", mar:"अचूक" }, 
  { eng:"Incorrect", mar:"चूक" }, { eng:"Day", mar:"दिवस" }, { eng:"Night", mar:"रात्र" }, 
  { eng:"Morning", mar:"सकाळ" }, { eng:"Evening", mar:"संध्याकाळ" }, { eng:"Today", mar:"आज" }, 
  { eng:"Tomorrow", mar:"उद्या" }, { eng:"Yesterday", mar:"काल" }, { eng:"Now", mar:"आता" }, 
  { eng:"Later", mar:"नंतर" }, { eng:"Before", mar:"पूर्वी" }, { eng:"After", mar:"नंतर" }, 
  { eng:"Here", mar:"येथे" }, { eng:"There", mar:"तेथे" }, { eng:"Near", mar:"जवळ" }, 
  { eng:"Far", mar:"दूर" }, { eng:"Yes", mar:"होय" }, { eng:"No", mar:"नाही" }, 
  { eng:"Maybe", mar:"कदाचित" }, { eng:"Please", mar:"कृपया" }, { eng:"Sorry", mar:"माफ करा" }, 
  { eng:"Thanks", mar:"धन्यवाद" }, { eng:"Excuse me", mar:"मला माफ करा" }, { eng:"Hello", mar:"नमस्कार" }, 
  { eng:"Goodbye", mar:"निरोप" }, { eng:"Family", mar:"कुटुंब" }, { eng:"Friend", mar:"मित्र" }, 
  { eng:"Work", mar:"काम" }, { eng:"Money", mar:"पैसे" }, { eng:"Time", mar:"वेळ" }, 
  { eng:"Water", mar:"पाणी" }, { eng:"Food", mar:"अन्न" }, { eng:"House", mar:"घर" }, 
  { eng:"Room", mar:"खोली" }, { eng:"Car", mar:"गाडी" }, { eng:"Train", mar:"ट्रेन" }, { eng:"Bus", mar:"बस" },
  
  // --- SHOPPING & GROCERY ---
  { eng:"Price", mar:"किंमत" }, { eng:"Discount", mar:"सूट / डिस्काउंट" }, { eng:"Cost", mar:"खर्च" },
  { eng:"Pay", mar:"पैसे देणे" }, { eng:"Cash", mar:"रोख रक्कम" }, { eng:"Card", mar:"कार्ड" },
  { eng:"Change", mar:"सुट्टे पैसे" }, { eng:"Receipt", mar:"पावती" }, { eng:"Bag", mar:"पिशवी" },
  { eng:"Cart", mar:"कार्ट / ट्रॉली" }, { eng:"Fresh", mar:"ताजे" }, { eng:"Rotten", mar:"कुजलेले" },
  { eng:"Ripe", mar:"पिकलेले" }, { eng:"Raw", mar:"कच्चे" }, { eng:"Vegetables", mar:"भाज्या" },
  { eng:"Fruits", mar:"फळे" }, { eng:"Milk", mar:"दूध" }, { eng:"Sugar", mar:"साखर" },
  { eng:"Salt", mar:"मीठ" }, { eng:"Oil", mar:"तेल" }, { eng:"Spices", mar:"मसाले" },
  { eng:"Rice", mar:"तांदूळ" }, { eng:"Wheat", mar:"गहू" }, { eng:"Flour", mar:"पीठ" },
  { eng:"Packet", mar:"पाकीट" }, { eng:"Bottle", mar:"बाटली" }, { eng:"Weight", mar:"वजन" },
  { eng:"Buy", mar:"खरेदी करणे" }, { eng:"Sell", mar:"विकणे" }, { eng:"Customer", mar:"ग्राहक" },
  { eng:"Shop", mar:"दुकान" }, { eng:"Market", mar:"बाजार" }, { eng:"Offer", mar:"ऑफर" },
  
  // --- HOSPITAL & HEALTH ---
  { eng:"Doctor", mar:"डॉक्टर" }, { eng:"Nurse", mar:"परिचारिका" }, { eng:"Patient", mar:"रुग्ण" },
  { eng:"Medicine", mar:"औषध" }, { eng:"Tablet", mar:"गोळी" }, { eng:"Syrup", mar:"सिरप" },
  { eng:"Injection", mar:"इंजेक्शन" }, { eng:"Pain", mar:"वेदना" }, { eng:"Fever", mar:"ताप" },
  { eng:"Cold", mar:"सर्दी" }, { eng:"Cough", mar:"खोकला" }, { eng:"Headache", mar:"डोकेदुखी" },
  { eng:"Stomachache", mar:"पोटदुखी" }, { eng:"Vomit", mar:"उलटी" }, { eng:"Dizzy", mar:"चक्कर येणे" },
  { eng:"Weakness", mar:"अशक्तपणा" }, { eng:"Blood", mar:"रक्त" }, { eng:"Bandage", mar:"पट्टी" },
  { eng:"Wound", mar:"जखम" }, { eng:"Heal", mar:"बरे होणे" }, { eng:"Appointment", mar:"अपॉइंटमेंट" },
  { eng:"Clinic", mar:"दवाखाना" }, { eng:"Pharmacy", mar:"मेडिकल/औषधांचे दुकान" }, { eng:"Checkup", mar:"तपासणी" },
  { eng:"Healthy", mar:"निरोगी" }, { eng:"Sick", mar:"आारी" }, { eng:"Emergency", mar:"आणीबाणी" },
  
  // --- RELATIONAL / GIRL TALK / GOSSIP ---
  { eng:"Secret", mar:"गुपित" }, { eng:"Gossip", mar:"गॉसिप / कुजबूज" }, { eng:"Marriage", mar:"लग्न" },
  { eng:"Husband", mar:"नवरा" }, { eng:"Wife", mar:"बायको" }, { eng:"In-laws", mar:"सासरची मंडळी" },
  { eng:"Mother-in-law", mar:"सासू" }, { eng:"Father-in-law", mar:"सासरे" }, { eng:"Sister-in-law", mar:"नणंद/वहिनी" },
  { eng:"Brother-in-law", mar:"दीर/मेहुणा" }, { eng:"Relatives", mar:"नातेवाईक" }, { eng:"Neighbors", mar:"शेजारी" },
  { eng:"Festival", mar:"सण" }, { eng:"Function", mar:"कार्यक्रम" }, { eng:"Saree", mar:"साडी" },
  { eng:"Jewelry", mar:"दागिने" }, { eng:"Makeup", mar:"मेकअप" }, { eng:"Beautiful", mar:"सुंदर" },
  { eng:"Stunning", mar:"अतिशय सुंदर" }, { eng:"Compliment", mar:"कौतुक" }, { eng:"Jealous", mar:"मत्सर / जळजळ" },
  { eng:"Annoying", mar:"त्रासदायक" }, { eng:"Supportive", mar:"पाठींबा देणारा" }, { eng:"Caring", mar:"काळजी घेणारा" },
  { eng:"Arguments", mar:"भांडणे" }, { eng:"Compromise", mar:"तडजोड" }, { eng:"Understanding", mar:"समजूतदार" },
  { eng:"Patience", mar:"संयम" }, { eng:"Love", mar:"प्रेम" }, { eng:"Respect", mar:"आदर" }
];

window.lessonData = [
  { id:1, type:"vocabulary", word:"Exhausted", meaning:"Very tired (अतिशय थकलेले)", example:"Ragini is exhausted after managing the house all day.", marathiExample:"दिवसभर घर सांभाळून रागिणी खूप थकली आहे." },
  { id:2, type:"grammar", title:"'Will' vs 'Did'", content:"'Will' is for future. 'Did' is for past.", examples:[{eng:"I will go tomorrow.", mar:"मी उद्या जाईन."},{eng:"Did you go yesterday?", mar:"तू काल गेली होतीस का?"}] },
  { id:3, type:"quiz", question:"How do you say: 'मी तुला नंतर फोन करते'?", options:["I am calling you later","I will call you later","I called you later"], answerIndex:1, explanation:"For future intent, use 'will call'." },
  { id:4, type:"scenario", title:"🛍️ Shopping Mall", dialogues:[{speaker:"Shopkeeper", eng:"How can I help?", mar:"कशी मदत करू शकतो?"},{speaker:"Ragini", eng:"I'm looking for a dress.", mar:"मी ड्रेस शोधत आहे."}] },
  { id:5, type:"vocabulary", word:"Delicious", meaning:"Very tasty (खूप चविष्ट)", example:"The dinner you cooked was delicious!", marathiExample:"तू बनवलेले जेवण चविष्ट होते!" },
  { id:6, type:"phrase", phrase:"Never mind", meaning:"It's fine / Ignore it (काही हरकत नाही)", example:"Never mind, I'll do it.", marathiExample:"काही हरकत नाही, मी करेन." },
  { id:7, type:"scenario", title:"🏥 Doctor's Visit", dialogues:[{speaker:"Doctor", eng:"How do you feel?", mar:"कसे वाटते?"},{speaker:"Ragini", eng:"I have a slight headache.", mar:"माझे डोके दुखत आहे."}] },
  { id:8, type:"phrase", phrase:"Take care", meaning:"Stay safe (काळजी घ्या)", example:"Have a safe trip! Take care.", marathiExample:"चांगला प्रवास करा! काळजी घ्या." },
  { id:9, type:"vocabulary", word:"Generous", meaning:"Kind/Giving (उदार/दयाळू)", example:"She is very generous with her help.", marathiExample:"ती मदतीच्या बाबतीत खूप उदार आहे." }
];

// Dynamically generate larger test papers sets
window.testPapers = [
  {
    id: "exam_basic_1",
    title: "1. Basic Mastery (Day 1)",
    questions: [
      { q: "Translate: 'मी उद्या जाईन.'", options: ["I will go.", "I go.", "I went."], answerIndex: 0 },
      { q: "Word for 'Tired'?", options: ["Energetic", "Exhausted", "Happy"], answerIndex: 1 },
      { q: "Correct grammar:", options: ["She don't go.", "She doesn't goes.", "She doesn't go."], answerIndex: 2 },
      { q: "Past of 'Go'?", options: ["Goed", "Went", "Going"], answerIndex: 1 },
      { q: "Translate: 'तू काल गेली होतीस का?'", options: ["Do you go yesterday?", "Did you go yesterday?", "Are you go yesterday?"], answerIndex: 1 },
      { q: "Word for 'Expensive'?", options: ["Cheap", "Costly/Expensive", "Light"], answerIndex: 1 },
      { q: "Translate: 'मी पाणी पीत आहे.'", options: ["I drink water.", "I drank water.", "I am drinking water."], answerIndex: 2 },
      { q: "Opposite of 'Always'?", options: ["Sometimes", "Never", "Often"], answerIndex: 1 },
      { q: "Future of 'Eat'?", options: ["Will eat", "Ate", "Eating"], answerIndex: 0 },
      { q: "Translate: 'हा ड्रेस सुंदर आहे.'", options: ["This dress is bad.", "This dress is beautiful.", "This dress was beautiful."], answerIndex: 1 }
    ]
  },
  {
    id: "exam_basic_2",
    title: "2. Basic Mastery (Grocery)",
    questions: [
      { q: "Word for 'Vegetables'?", options: ["Fruits", "Vegetables", "Spices"], answerIndex: 1 },
      { q: "Translate: 'याची किंमत किती आहे?'", options: ["How many is this?", "How much does this cost?", "What cost?"], answerIndex: 1 },
      { q: "Meaning of 'Fresh'?", options: ["शिळे", "ताजे", "कच्चे"], answerIndex: 1 },
      { q: "Use of 'Did':", options: ["Past", "Present", "Future"], answerIndex: 0 },
      { q: "Word for 'Shopkeeper'?", options: ["Customer", "Shopkeeper", "Doctor"], answerIndex: 1 },
      { q: "Translate: 'मला साखर पाहिजे.'", options: ["I want sugar.", "I had sugar.", "I will sugar."], answerIndex: 0 },
      { q: "Opposite of 'Cheap'?", options: ["Expensive", "Good", "Bad"], answerIndex: 0 },
      { q: "Translate: 'हे फळ गोड आहे.'", options: ["This fruit is fresh.", "This fruit is sweet.", "This fruit is ripe."], answerIndex: 1 },
      { q: "Word for 'Change (loose money)'?", options: ["Note", "Cash", "Change"], answerIndex: 2 },
      { q: "Which is a noun?", options: ["Buy", "Sell", "Bag"], answerIndex: 2 }
    ]
  },
  {
    id: "exam_intermediate_1",
    title: "3. Intermediate (Hospital Talk)",
    questions: [
      { q: "Word for 'Fever'?", options: ["Cough", "Fever", "Headache"], answerIndex: 1 },
      { q: "Translate: 'मला कालपासून ताप आहे.'", options: ["I have a fever since yesterday.", "I had a fever today.", "I will have a fever."], answerIndex: 0 },
      { q: "Meaning of 'Dizzy'?", options: ["उलटी", "वेदना", "चक्कर येणे"], answerIndex: 2 },
      { q: "Use of 'Should':", options: ["Advice (सल्ला)", "Rule (नियम)", "Ability (क्षमता)"], answerIndex: 0 },
      { q: "Translate: 'तू औषध घेतले पाहिजेस.'", options: ["You could take medicine.", "You should take medicine.", "You might take medicine."], answerIndex: 1 },
      { q: "Word for 'Weakness'?", options: ["Strength", "Weakness", "Disease"], answerIndex: 1 },
      { q: "Complete sentence: 'The doctor will _____ you now.'", options: ["saw", "see", "seen"], answerIndex: 1 },
      { q: "Translate: 'माझे डोके दुखत आहे.'", options: ["I have a stomachache.", "I have a headache.", "I have a fever."], answerIndex: 1 },
      { q: "Opposite of 'Healthy'?", options: ["Sick", "Strong", "Fit"], answerIndex: 0 },
      { q: "Meaning of 'Heal'?", options: ["जखम", "बरे होणे", "औषध"], answerIndex: 1 }
    ]
  },
  {
    id: "exam_advanced_1",
    title: "4. Advanced (Relationships & Gossips)",
    questions: [
      { q: "Meaning of 'Once in a blue moon'?", options: ["Daily", "Very rarely", "Frequently"], answerIndex: 1 },
      { q: "Which is used for strong rule?", options: ["Should", "Could", "Must"], answerIndex: 2 },
      { q: "Fill: 'I _____ to her yesterday.'", options: ["speak", "spoken", "spoke"], answerIndex: 2 },
      { q: "Translate: 'कधीच न होण्यापेक्षा उशिरा झालेले बरे'", options: ["Better late than never", "Easy does it", "Break a leg"], answerIndex: 0 },
      { q: "Word for 'Jealous'?", options: ["आनंदी", "मत्सर / जळजळ", "गुपित"], answerIndex: 1 },
      { q: "Translate: 'ती नेहमी तक्रार करत असते.'", options: ["She is always complaining.", "She never complains.", "She complained yesterday."], answerIndex: 0 },
      { q: "Meaning of 'A blessing in disguise'?", options: ["संकटातही संधी दडलेली असणे", "खूप महाग", "सोपे काम"], answerIndex: 0 },
      { q: "Word for 'Mother-in-law'?", options: ["सासू", "सून", "नणंद"], answerIndex: 0 },
      { q: "Translate: 'आम्ही तडजोड केली.'", options: ["We argued.", "We compromised.", "We gossiped."], answerIndex: 1 },
      { q: "Opposite of 'Supportive'?", options: ["Caring", "Unhelpful/Against", "Loving"], answerIndex: 1 }
    ]
  }
];

// Auto-generate 10 more randomized tests to provide enough content for weeks!
const randomQuestionsSource = [
  { q: "Translate: 'मी जेवण करत आहे.'", options:["I am eating.","I ate.","I will eat."], ans: 0 },
  { q: "Translate: 'तू काय करत आहेस?'", options:["What did you do?","What are you doing?","What will you do?"], ans: 1 },
  { q: "Meaning of 'Exhausted'?", options:["Happy","Very Tired","Angry"], ans: 1 },
  { q: "Fill: 'She _____ to school.'", options:["go","goes","going"], ans: 1 },
  { q: "Meaning of 'Never mind'?", options:["It's fine","Stop it","I forgot"], ans: 0 },
  { q: "Translate: 'माझे पोट दुखत आहे.'", options:["I have a headache.","I have a stomachache.","I have a fever."], ans: 1 },
  { q: "Translate: 'हा ड्रेस महाग आहे.'", options:["This dress is cheap.","This dress is expensive.","This dress is new."], ans: 1 },
  { q: "Word for 'Neighbors'?", options:["नातेवाईक","शेजारी","मित्र"], ans: 1 },
  { q: "Opposite of 'Patience'?", options:["Impatience (अधीरता)","Love","Care"], ans: 0 },
  { q: "Meaning of 'Piece of cake'?", options:["खूप सोपे","लगेच करणे","गोड"], ans: 0 }
];

for(let i=5; i<=15; i++) {
  // Shuffle source randomly
  let shuffled = [...randomQuestionsSource].sort(() => 0.5 - Math.random());
  
  // To avoid duplicates looking identical, slightly mix them up or pick 10
  let newQuestions = shuffled.slice(0, 10).map(item => {
      // Deep copy to prevent reference issues
      return { q: item.q, options: [...item.options], answerIndex: item.ans };
  });

  window.testPapers.push({
    id: `exam_mixed_${i}`,
    title: `${i}. Mix Practice Set ${i-4}`,
    questions: newQuestions
  });
}
