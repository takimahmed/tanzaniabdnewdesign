/* =====================================================================
   English / বাংলা / 中文 language switch
   - The page is written in English (with some Bangla parts).
   - BN: English text → Bangla.  EN: the Bangla parts → English.
   - ZH: English text → Chinese (Bangla parts go through EN first).
   - Text is matched by its exact wording, so to add a translation just
     add a line to the right list below.
   - Headings with coloured words use data-i18n="key" and HTML below.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- English → Bangla ---------- */
  var BN = {
    "A giraffe on the savanna": "তৃণভূমিতে একটি জিরাফ",
    "Currently closed": "বর্তমানে বন্ধ",
    "Speakers at a business seminar": "ব্যবসায়িক সেমিনারে বক্তারা",
    "What we do": "আমাদের কাজ",
    "Opportunities": "সম্ভাবনা",
    "For organisations": "প্রতিষ্ঠানের জন্য",
    "FAQ": "সাধারণ জিজ্ঞাসা",
    "Have a question?": "কোনো প্রশ্ন আছে?",
    "Need help with your visa?": "ভিসা নিয়ে সাহায্য দরকার?",
    "Business meeting in Tanzania": "তানজানিয়ায় ব্যবসায়িক বৈঠক",
    "Meeting with business partners": "ব্যবসায়িক অংশীদারদের সঙ্গে বৈঠক",
    "Visa support": "ভিসা সহায়তা",
    "Our process": "আমাদের প্রক্রিয়া",
    "Testimonials": "গ্রাহকদের মতামত",
    "Ready to plan your trip to Africa?": "আফ্রিকা ভ্রমণের পরিকল্পনা করতে প্রস্তুত?",
    // ---- visa consultancy ----
    "Visa & travel consultancy": "ভিসা ও ভ্রমণ পরামর্শ প্রতিষ্ঠান",
    "· Dhaka": "· ঢাকা",
    "Visa types": "ভিসার ধরন",
    "Tourist visa": "ট্যুরিস্ট ভিসা",
    "Business visa": "বিজনেস ভিসা",
    "Work permit": "ওয়ার্ক পারমিট",
    "Student visa": "স্টুডেন্ট ভিসা",
    "Sat–Thu, 10:00 am – 6:00 pm": "শনি–বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৬টা",
    "56 Siddheswari Road, Dhaka": "৫৬ সিদ্ধেশ্বরী রোড, ঢাকা",
    "Free visa assessment": "ফ্রি ভিসা মূল্যায়ন",
    "Tell us where you are going. We will call you back within one working day.": "কোথায় যাচ্ছেন জানান। এক কর্মদিবসের মধ্যে আমরা আপনাকে কল করব।",
    "Destination": "গন্তব্য",
    "Kenya": "কেনিয়া",
    "Uganda": "উগান্ডা",
    "Rwanda": "রুয়ান্ডা",
    "Other African country": "আফ্রিকার অন্য দেশ",
    "Visa type": "ভিসার ধরন",
    "Your phone": "আপনার ফোন নম্বর",
    "Get free assessment": "ফ্রি মূল্যায়ন নিন",
    "Or call": "অথবা কল করুন",
    "Key figures": "মূল তথ্য",
    "Years of experience in Tanzania": "তানজানিয়ায় বছরের অভিজ্ঞতা",
    "Visa applications supported": "ভিসা আবেদনে সহায়তা",
    "African countries covered": "আফ্রিকার দেশে সেবা",
    "24 h": "২৪ ঘণ্টা",
    "Typical response time": "সাধারণ উত্তরের সময়",
    "Trade licence no. TRAD/DNCC/000000/2026": "ট্রেড লাইসেন্স নং TRAD/DNCC/000000/2026",
    "Choose your visa to see what you will need. We check every document before you apply.": "আপনার ভিসা বেছে নিন এবং কী কী লাগবে দেখুন। আবেদনের আগে আমরা প্রতিটি কাগজ যাচাই করি।",
    "Holidays, safaris and family visits": "ছুটি, সাফারি ও পরিবারের সঙ্গে দেখা",
    "Meetings, trade fairs and site visits": "মিটিং, বাণিজ্য মেলা ও সাইট পরিদর্শন",
    "Employment with a company in Tanzania": "তানজানিয়ার কোনো কোম্পানিতে চাকরি",
    "Study at a university or college": "বিশ্ববিদ্যালয় বা কলেজে পড়াশোনা",
    "Typical processing": "সাধারণ প্রক্রিয়াকরণ সময়",
    "About 10 working days": "প্রায় ১০ কর্মদিবস",
    "Validity": "মেয়াদ",
    "Up to 90 days": "সর্বোচ্চ ৯০ দিন",
    "Service fee": "সার্ভিস ফি",
    "On request": "যোগাযোগ সাপেক্ষে",
    "Documents you will usually need": "সাধারণত যে কাগজপত্র লাগবে",
    "Passport valid for at least 6 months": "কমপক্ষে ৬ মাস মেয়াদি পাসপোর্ট",
    "Recent passport-size photo": "সাম্প্রতিক পাসপোর্ট সাইজের ছবি",
    "Return air ticket": "রিটার্ন বিমান টিকিট",
    "Hotel booking or invitation letter": "হোটেল বুকিং বা আমন্ত্রণপত্র",
    "Bank statement for the last 6 months": "গত ৬ মাসের ব্যাংক স্টেটমেন্ট",
    "Yellow fever certificate, if required": "প্রয়োজনে ইয়েলো ফিভার সনদ",
    "Start my application": "আবেদন শুরু করুন",
    "Invitation letter from a company in Tanzania": "তানজানিয়ার কোনো কোম্পানির আমন্ত্রণপত্র",
    "Introduction letter from your company": "আপনার কোম্পানির পরিচিতিপত্র",
    "Copy of your trade licence": "ট্রেড লাইসেন্সের কপি",
    "4–8 weeks": "৪–৮ সপ্তাহ",
    "Up to 2 years": "সর্বোচ্চ ২ বছর",
    "Employment contract": "চাকরির চুক্তিপত্র",
    "Educational and professional certificates": "শিক্ষাগত ও পেশাগত সনদ",
    "Police clearance certificate": "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
    "Medical report": "মেডিকেল রিপোর্ট",
    "Your employer's application in Tanzania": "তানজানিয়ায় আপনার নিয়োগকর্তার আবেদন",
    "3–6 weeks": "৩–৬ সপ্তাহ",
    "Length of your course": "কোর্সের মেয়াদ পর্যন্ত",
    "Admission letter": "ভর্তির চিঠি",
    "Proof of tuition payment or scholarship": "টিউশন ফি পরিশোধ বা বৃত্তির প্রমাণ",
    "Academic certificates and transcripts": "একাডেমিক সনদ ও ট্রান্সক্রিপ্ট",
    "Bank statement or sponsor letter": "ব্যাংক স্টেটমেন্ট বা স্পনসর চিঠি",
    "Times and requirements are indicative and can change. We confirm the latest rules at your consultation.": "সময় ও শর্তাবলি আনুমানিক এবং পরিবর্তন হতে পারে। পরামর্শের সময় আমরা সর্বশেষ নিয়ম নিশ্চিত করি।",
    "See all services": "সব সেবা দেখুন",
    "Feedback from people and businesses we have helped": "যাদের আমরা সহায়তা করেছি, তাদের মতামত",
    "Sample": "নমুনা",
    "They explained exactly which documents I needed and checked everything before I applied. My business visa came through without problems.": "কোন কোন কাগজ লাগবে তা তারা স্পষ্ট বুঝিয়ে দিয়েছেন এবং আবেদনের আগে সব যাচাই করেছেন। আমার বিজনেস ভিসা কোনো ঝামেলা ছাড়াই হয়েছে।",
    "Client name": "ক্লায়েন্টের নাম",
    "Business owner, Dhaka": "ব্যবসায়ী, ঢাকা",
    "Our family safari was planned around our dates and budget. Hotels, transfers and guides were all arranged for us.": "আমাদের সময় ও বাজেট অনুযায়ী পারিবারিক সাফারির পরিকল্পনা করা হয়েছিল। হোটেল, যাতায়াত ও গাইড — সব ব্যবস্থা তারাই করেছেন।",
    "Traveller, Chattogram": "পর্যটক, চট্টগ্রাম",
    "They introduced us to suppliers in Dar es Salaam and set up meetings for our first visit. Very practical support.": "দার এস সালামে সরবরাহকারীদের সঙ্গে পরিচয় করিয়ে দিয়েছেন এবং প্রথম সফরের মিটিং ঠিক করে দিয়েছেন। খুবই কার্যকর সহায়তা।",
    "Exporter, Dhaka": "রপ্তানিকারক, ঢাকা",
    "Tanzania's largest city and main port": "তানজানিয়ার বৃহত্তম শহর ও প্রধান বন্দর",
    // ---- business sections ----
    "Choosing the right visa type": "সঠিক ভিসার ধরন নির্বাচন",
    "Document checklist and review": "কাগজপত্রের তালিকা ও যাচাই",
    "Application support and follow-up": "আবেদনে সহায়তা ও ফলো-আপ",
    "Enquire now": "যোগাযোগ করুন",
    "Country-by-country requirements": "দেশভিত্তিক প্রয়োজনীয় শর্তাবলি",
    "Document preparation": "কাগজপত্র প্রস্তুত",
    "Help with applications and appointments": "আবেদন ও অ্যাপয়েন্টমেন্টে সহায়তা",
    "Safari, beach and mountain trips": "সাফারি, সমুদ্রসৈকত ও পাহাড় ভ্রমণ",
    "Hotels, transfers and local guides": "হোটেল, যাতায়াত ও স্থানীয় গাইড",
    "Family, group and corporate tours": "পারিবারিক, গ্রুপ ও কর্পোরেট ট্যুর",
    "Market and sector information": "বাজার ও খাতভিত্তিক তথ্য",
    "Partner and supplier introductions": "অংশীদার ও সরবরাহকারীর সঙ্গে পরিচয়",
    "Business visits and meetings": "ব্যবসায়িক সফর ও মিটিং",
    "A clear process from your first call to your arrival in Africa": "প্রথম ফোনকল থেকে আফ্রিকায় পৌঁছানো পর্যন্ত একটি স্পষ্ট প্রক্রিয়া",
    "Consultation": "পরামর্শ",
    "Tell us your plans by phone, WhatsApp or at our Dhaka office.": "ফোন, হোয়াটসঅ্যাপ বা আমাদের ঢাকা অফিসে এসে আপনার পরিকল্পনা জানান।",
    "Plan & documents": "পরিকল্পনা ও কাগজপত্র",
    "We recommend the right route and give you a clear checklist and timeline.": "আমরা সঠিক পথ সুপারিশ করি এবং কাগজপত্রের স্পষ্ট তালিকা ও সময়সূচি দিই।",
    "Applications & arrangements": "আবেদন ও ব্যবস্থাপনা",
    "We help with applications, bookings, meetings and local contacts.": "আবেদন, বুকিং, মিটিং ও স্থানীয় যোগাযোগে আমরা সহায়তা করি।",
    "Travel & ongoing support": "ভ্রমণ ও পরবর্তী সহায়তা",
    "Our support continues after you arrive in Africa.": "আফ্রিকায় পৌঁছানোর পরও আমাদের সহায়তা অব্যাহত থাকে।",
    "One of East Africa's largest economies, with a long coastline and a major port serving its landlocked neighbours": "পূর্ব আফ্রিকার অন্যতম বড় অর্থনীতি — দীর্ঘ উপকূল এবং স্থলবেষ্টিত প্রতিবেশী দেশগুলোকে সেবা দেওয়া একটি প্রধান বন্দর",
    "Agriculture & agro-processing": "কৃষি ও কৃষিপণ্য প্রক্রিয়াজাতকরণ",
    "Cashews, coffee, tea, spices and fertile land for farming and food processing.": "কাজুবাদাম, কফি, চা, মসলা এবং কৃষি ও খাদ্য প্রক্রিয়াজাতকরণের জন্য উর্বর জমি।",
    "Tourism & hospitality": "পর্যটন ও আতিথেয়তা",
    "The Serengeti, Kilimanjaro and Zanzibar draw visitors from around the world.": "সেরেঙ্গেটি, কিলিমানজারো ও জাঞ্জিবার সারা বিশ্বের পর্যটকদের আকর্ষণ করে।",
    "Mining & minerals": "খনি ও খনিজ সম্পদ",
    "Gold, gemstones including tanzanite, and other minerals.": "স্বর্ণ, তানজানাইটসহ বিভিন্ন রত্নপাথর এবং অন্যান্য খনিজ।",
    "Manufacturing": "উৎপাদন শিল্প",
    "Textiles, food, building materials and consumer goods for a growing regional market.": "ক্রমবর্ধমান আঞ্চলিক বাজারের জন্য বস্ত্র, খাদ্য, নির্মাণসামগ্রী ও ভোগ্যপণ্য।",
    "Energy": "জ্বালানি",
    "Natural gas, hydropower and solar projects.": "প্রাকৃতিক গ্যাস, জলবিদ্যুৎ ও সৌরবিদ্যুৎ প্রকল্প।",
    "Construction & infrastructure": "নির্মাণ ও অবকাঠামো",
    "Roads, railways, ports and housing are expanding fast.": "সড়ক, রেলপথ, বন্দর ও আবাসন দ্রুত সম্প্রসারিত হচ্ছে।",
    "For investors": "বিনিয়োগকারীদের জন্য",
    "How we help investors": "বিনিয়োগকারীদের আমরা যেভাবে সহায়তা করি",
    "Sector and market briefings": "খাত ও বাজারবিষয়ক ব্রিফিং",
    "Introductions to local partners, suppliers and agents": "স্থানীয় অংশীদার, সরবরাহকারী ও এজেন্টের সঙ্গে পরিচয়",
    "Guidance on company registration and investment procedures": "কোম্পানি নিবন্ধন ও বিনিয়োগ প্রক্রিয়া সম্পর্কে নির্দেশনা",
    "Business visits, site visits and meetings in Tanzania": "তানজানিয়ায় ব্যবসায়িক সফর, সাইট পরিদর্শন ও মিটিং",
    "Support for Bangladeshi exporters entering African markets": "আফ্রিকার বাজারে প্রবেশে বাংলাদেশি রপ্তানিকারকদের সহায়তা",
    "Discuss an investment": "বিনিয়োগ নিয়ে আলোচনা করুন",
    "Trips planned around your dates and budget, for families, groups and companies": "আপনার সময় ও বাজেট অনুযায়ী পরিকল্পিত ভ্রমণ — পরিবার, গ্রুপ ও প্রতিষ্ঠানের জন্য",
    "Giraffe in the Serengeti National Park": "সেরেঙ্গেটি জাতীয় উদ্যানে জিরাফ",
    "Safari": "সাফারি",
    "Serengeti & Ngorongoro safari": "সেরেঙ্গেটি ও এনগোরোংগোরো সাফারি",
    "Game drives in Tanzania's most famous national parks.": "তানজানিয়ার সবচেয়ে বিখ্যাত জাতীয় উদ্যানগুলোতে গেম ড্রাইভ।",
    "Ask for a quote": "মূল্য জানতে চান",
    "Nungwi beach, Zanzibar": "নুঙ্গুই সৈকত, জাঞ্জিবার",
    "Beach": "সমুদ্রসৈকত",
    "Zanzibar beach holiday": "জাঞ্জিবার সৈকত ভ্রমণ",
    "White-sand beaches, Stone Town and spice tours.": "সাদা বালুর সৈকত, স্টোন টাউন ও মসলা বাগান ভ্রমণ।",
    "Mount Kilimanjaro": "মাউন্ট কিলিমানজারো",
    "Adventure": "অ্যাডভেঞ্চার",
    "Kilimanjaro trek": "কিলিমানজারো ট্রেক",
    "Guided climbs of Africa's highest mountain.": "গাইডসহ আফ্রিকার সর্বোচ্চ পর্বতে আরোহণ।",
    "Dar es Salaam business trip": "দার এস সালাম ব্যবসায়িক সফর",
    "Meetings, site visits and your city stay, arranged for you.": "মিটিং, সাইট পরিদর্শন ও শহরে থাকার সব ব্যবস্থা আমরা করে দিই।",
    "Prices depend on the season, group size and hotels. Ask us for a quote.": "মূল্য নির্ভর করে মৌসুম, দলের আকার ও হোটেলের ওপর। মূল্য জানতে আমাদের সঙ্গে যোগাযোগ করুন।",
    "Local knowledge in Africa, a team you can meet in Dhaka": "আফ্রিকায় স্থানীয় অভিজ্ঞতা, ঢাকায় সরাসরি দেখা করার মতো একটি দল",
    "Decades in Tanzania": "তানজানিয়ায় কয়েক দশকের অভিজ্ঞতা",
    "Our experience in Tanzania goes back to UN development projects, so we know how things work on the ground.": "তানজানিয়ায় আমাদের অভিজ্ঞতা জাতিসংঘের উন্নয়ন প্রকল্প থেকে শুরু, তাই মাঠপর্যায়ে কীভাবে কাজ হয় তা আমরা জানি।",
    "A trusted network": "বিশ্বস্ত যোগাযোগ নেটওয়ার্ক",
    "Contacts built over many years with businesses, organisations and officials in Tanzania.": "তানজানিয়ার ব্যবসায়ী, প্রতিষ্ঠান ও কর্মকর্তাদের সঙ্গে বহু বছরে গড়ে ওঠা যোগাযোগ।",
    "End-to-end support": "শুরু থেকে শেষ পর্যন্ত সহায়তা",
    "One team for visas, travel, meetings and investment, from the first call to arrival and beyond.": "ভিসা, ভ্রমণ, মিটিং ও বিনিয়োগের জন্য একটি দল — প্রথম ফোনকল থেকে পৌঁছানো এবং তার পরেও।",
    "Based in Dhaka": "ঢাকাভিত্তিক",
    "Talk to us in Bangla, at our Siddheswari office, by phone or on WhatsApp.": "বাংলায় কথা বলুন — সিদ্ধেশ্বরী অফিসে, ফোনে বা হোয়াটসঅ্যাপে।",
    "Led by": "নেতৃত্বে",
    "Honorary Ambassador (former), United Republic of Tanzania": "সম্মানীয় রাষ্ট্রদূত (প্রাক্তন), গণপ্রজাতন্ত্রী তানজানিয়া",
    "Engineer and project manager with the UN ILO/UNDP programme in Tanzania.": "তানজানিয়ায় জাতিসংঘের ILO/UNDP কর্মসূচির প্রকৌশলী ও প্রজেক্ট ম্যানেজার।",
    "Read profile": "প্রোফাইল পড়ুন",
    "Do you issue visas?": "আপনারা কি ভিসা দেন?",
    "No. Visas are issued only by the government of each country. We help you choose the right visa, prepare your documents and apply correctly, so your application is complete and clear.": "না। ভিসা দেয় কেবল সংশ্লিষ্ট দেশের সরকার। আমরা সঠিক ভিসা বেছে নিতে, কাগজপত্র প্রস্তুত করতে এবং সঠিকভাবে আবেদন করতে সহায়তা করি, যাতে আপনার আবেদন সম্পূর্ণ ও স্পষ্ট হয়।",
    "How long does a Tanzania visa take?": "তানজানিয়ার ভিসা পেতে কত সময় লাগে?",
    "It depends on the visa type and the immigration office. We give you a realistic timeline at your consultation, so apply well before your travel date.": "এটি ভিসার ধরন ও ইমিগ্রেশন অফিসের ওপর নির্ভর করে। পরামর্শের সময় আমরা একটি বাস্তবসম্মত সময়সূচি জানাই, তাই ভ্রমণের তারিখের যথেষ্ট আগে আবেদন করুন।",
    "Can you help with countries other than Tanzania?": "তানজানিয়া ছাড়া অন্য দেশের জন্যও কি সহায়তা করেন?",
    "Yes. We help with visas, travel and business contacts for other African countries too. Ask us about your destination.": "হ্যাঁ। আফ্রিকার অন্যান্য দেশের ভিসা, ভ্রমণ ও ব্যবসায়িক যোগাযোগেও আমরা সহায়তা করি। আপনার গন্তব্য সম্পর্কে জিজ্ঞেস করুন।",
    "Can you arrange business meetings in Tanzania?": "তানজানিয়ায় ব্যবসায়িক মিটিংয়ের ব্যবস্থা করতে পারেন?",
    "Yes. We plan business visits, introduce you to local partners and suppliers, and set up meetings and site visits.": "হ্যাঁ। আমরা ব্যবসায়িক সফরের পরিকল্পনা করি, স্থানীয় অংশীদার ও সরবরাহকারীর সঙ্গে পরিচয় করিয়ে দিই এবং মিটিং ও সাইট পরিদর্শনের ব্যবস্থা করি।",
    "Is the Consulate of Tanzania in Dhaka open?": "ঢাকায় তানজানিয়া কনস্যুলেট কি খোলা?",
    "The consulate is currently closed. You can still contact our Dhaka office for visa guidance, travel and business support.": "কনস্যুলেট বর্তমানে বন্ধ। ভিসা নির্দেশনা, ভ্রমণ ও ব্যবসায়িক সহায়তার জন্য আপনি আমাদের ঢাকা অফিসে যোগাযোগ করতে পারেন।",
    "How do I get started?": "কীভাবে শুরু করব?",
    "Call 01713-202221, message us on WhatsApp or send an enquiry through the contact form. Tell us where you want to go and what you need.": "01713-202221 নম্বরে কল করুন, হোয়াটসঅ্যাপে মেসেজ দিন অথবা যোগাযোগ ফর্মে অনুসন্ধান পাঠান। কোথায় যেতে চান এবং কী প্রয়োজন, তা আমাদের জানান।",
    "Leadership": "নেতৃত্ব",
    "Tour photos via Wikimedia Commons:": "ট্যুরের ছবি: উইকিমিডিয়া কমন্স —",
    "About us": "আমাদের সম্পর্কে",
    "A Dhaka-based consultancy for visas, travel, investment and development between Bangladesh and Africa": "বাংলাদেশ ও আফ্রিকার মধ্যে ভিসা, ভ্রমণ, বিনিয়োগ ও উন্নয়নবিষয়ক ঢাকাভিত্তিক একটি পরামর্শ প্রতিষ্ঠান",
    "Who we are": "আমরা কারা",
    "Tanzania: The Gateway to Africa is a consultancy based in Dhaka. We help people, companies and institutions in Bangladesh travel, study, trade and invest in Tanzania and across Africa.": "তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা ঢাকাভিত্তিক একটি পরামর্শ প্রতিষ্ঠান। বাংলাদেশের মানুষ, কোম্পানি ও প্রতিষ্ঠানকে আমরা তানজানিয়া ও আফ্রিকাজুড়ে ভ্রমণ, পড়াশোনা, বাণিজ্য ও বিনিয়োগে সহায়তা করি।",
    "Our work is built on decades of experience on the ground in Tanzania, from UN development projects to introducing Bangladeshi organisations such as BRAC and TK Group to Africa.": "আমাদের কাজের ভিত্তি তানজানিয়ায় মাঠপর্যায়ের কয়েক দশকের অভিজ্ঞতা — জাতিসংঘের উন্নয়ন প্রকল্প থেকে শুরু করে ব্র্যাক ও টিকে গ্রুপের মতো বাংলাদেশি প্রতিষ্ঠানকে আফ্রিকায় পরিচয় করিয়ে দেওয়া পর্যন্ত।",
    "Talk to our team": "আমাদের দলের সঙ্গে কথা বলুন",
    "Dhaka": "ঢাকা",
    "Our mission": "আমাদের লক্ষ্য",
    "To make Africa accessible to people and businesses in Bangladesh, with honest advice and practical, step-by-step support.": "সৎ পরামর্শ এবং ধাপে ধাপে বাস্তবসম্মত সহায়তার মাধ্যমে বাংলাদেশের মানুষ ও ব্যবসার জন্য আফ্রিকাকে সহজলভ্য করা।",
    "Our vision": "আমাদের রূপকল্প",
    "Stronger trade, investment and people-to-people ties between Bangladesh and Africa.": "বাংলাদেশ ও আফ্রিকার মধ্যে আরও শক্তিশালী বাণিজ্য, বিনিয়োগ ও মানুষে-মানুষে সম্পর্ক।",
    "Our values": "আমাদের মূল্যবোধ",
    "Honesty, clear communication and long-term relationships with every client.": "সততা, স্পষ্ট যোগাযোগ এবং প্রতিটি ক্লায়েন্টের সঙ্গে দীর্ঘমেয়াদি সম্পর্ক।",
    "Dr. Eng. Rafiqul Islam joined the UN's ILO/UNDP development programme in Tanzania at 27. As an engineer and later project manager he led road, water supply and bridge projects, then worked at the headquarters in Dar es Salaam.": "ড. ইঞ্জিঃ রফিকুল ইসলাম ২৭ বছর বয়সে তানজানিয়ায় জাতিসংঘের ILO/UNDP উন্নয়ন কর্মসূচিতে যোগ দেন। প্রকৌশলী এবং পরে প্রজেক্ট ম্যানেজার হিসেবে তিনি সড়ক, পানি সরবরাহ ও সেতু প্রকল্পের নেতৃত্ব দেন এবং পরে দার এস সালামের সদর দপ্তরে কাজ করেন।",
    "Since returning to Bangladesh he has introduced businesses and organisations such as TK Group and BRAC to opportunities in Africa.": "বাংলাদেশে ফিরে আসার পর তিনি টিকে গ্রুপ ও ব্র্যাকের মতো ব্যবসা ও প্রতিষ্ঠানকে আফ্রিকার সম্ভাবনার সঙ্গে পরিচয় করিয়ে দিয়েছেন।",
    'Tanzania: The Gateway to Africa — Visa, Travel & Investment Support from Dhaka': 'তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা — ঢাকা থেকে ভিসা, ভ্রমণ ও বিনিয়োগ সহায়তা',
    'Skip to content': 'মূল বিষয়ে যান',
    'Need help? Chat on WhatsApp': 'সাহায্য লাগবে? হোয়াটসঅ্যাপে কথা বলুন',
    'Follow us': 'আমাদের ফলো করুন',
    'Social media': 'সোশ্যাল মিডিয়া',
    'WhatsApp': 'হোয়াটসঅ্যাপ',
    'About — Tanzania: The Gateway to Africa': 'পরিচিতি — তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা',
    'Services — Tanzania: The Gateway to Africa': 'সেবাসমূহ — তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা',
    'Gallery — Tanzania: The Gateway to Africa': 'গ্যালারি — তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা',
    'Videos — Tanzania: The Gateway to Africa': 'ভিডিও — তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা',
    'Contact — Tanzania: The Gateway to Africa': 'যোগাযোগ — তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা',
    'Breadcrumb': 'অবস্থান',
    'Tanzania': 'তানজানিয়া',
    'The gateway to Africa': 'আফ্রিকার প্রবেশদ্বার',
    'Home': 'হোম',
    'About': 'পরিচিতি',
    'Services': 'সেবাসমূহ',
    'Gallery': 'গ্যালারি',
    'Videos': 'ভিডিও',
    'Contact': 'যোগাযোগ',
    'Get a quote': 'কোটেশন নিন',

    /* hero */
    'Consulate of Tanzania, Dhaka': 'তানজানিয়া কনস্যুলেট, ঢাকা',
    '(currently closed)': '(বর্তমানে বন্ধ)',
    'Visa support, tour packages and investment advice for people and businesses in Bangladesh heading to Tanzania and across Africa.': 'বাংলাদেশ থেকে তানজানিয়া ও আফ্রিকার অন্যান্য দেশে যেতে আগ্রহী ব্যক্তি ও প্রতিষ্ঠানের জন্য ভিসা সহায়তা, ট্যুর প্যাকেজ ও বিনিয়োগ পরামর্শ।',
    'Book a consultation': 'পরামর্শের সময় নিন',
    'Know more': 'আরও জানুন',
    'Karibu! Welcome to': 'কারিবু! স্বাগতম',
    'Tanzania Desk, Dhaka': 'তানজানিয়া ডেস্ক, ঢাকা',
    'Tanzania visa': 'তানজানিয়া ভিসা',
    'Documents & guidance': 'কাগজপত্র ও দিকনির্দেশনা',
    'Our services': 'আমাদের সেবা',
    'Consultancy': 'পরামর্শ',
    'Tanzania Visa': 'তানজানিয়া ভিসা',
    'Africa Visas': 'আফ্রিকার ভিসা',
    'Tour Packages': 'ট্যুর প্যাকেজ',
    'Investment': 'বিনিয়োগ',
    'Education': 'শিক্ষা',
    'Engineering': 'প্রকৌশল',
    'Destinations': 'গন্তব্য',
    'From Dhaka': 'ঢাকা থেকে',
    'Dar es Salaam': 'দার এস সালাম',
    'Business': 'ব্যবসা',
    'Zanzibar': 'জাঞ্জিবার',
    'Tours': 'ট্যুর',
    'Bissau': 'বিসাউ',
    'Guinea-Bissau': 'গিনি-বিসাউ',
    'Travel': 'ভ্রমণ',
    'Application support': 'আবেদন সহায়তা',
    'Need help with a visa?': 'ভিসা নিয়ে সাহায্য দরকার?',
    'Call 01713-202221': 'কল করুন 01713-202221',

    /* experience strip */
    'Experience with': 'কাজের অভিজ্ঞতা',
    'United Nations': 'জাতিসংঘ',
    'BRAC': 'ব্র্যাক',
    'TK Group': 'টিকে গ্রুপ',
    'Govt. of Tanzania': 'তানজানিয়া সরকার',

    /* about mosaic */
    '27': '২৭',
    'Age he joined the UN ILO/UNDP project': 'যে বয়সে জাতিসংঘের ILO/UNDP প্রকল্পে যোগ দেন',
    'Engineer, Project Manager and bridge between Bangladesh and Africa': 'প্রকৌশলী, প্রজেক্ট ম্যানেজার এবং বাংলাদেশ ও আফ্রিকার মধ্যে সেতুবন্ধন',
    '3 months': '৩ মাস',
    'to restart a water project stalled for two years': 'দুই বছর থেমে থাকা পানি প্রকল্প আবার চালু করতে',
    'To restart a water project stalled for two years': 'দুই বছর থেমে থাকা পানি প্রকল্প আবার চালু করতে',

    /* services */
    'Practical help for travellers, students, entrepreneurs and institutions going to Tanzania and the rest of Africa': 'তানজানিয়া ও আফ্রিকার অন্যান্য দেশে যেতে ইচ্ছুক ভ্রমণকারী, শিক্ষার্থী, উদ্যোক্তা ও প্রতিষ্ঠানের জন্য বাস্তব সহায়তা',
    'Tanzania Visa Support': 'তানজানিয়া ভিসা সহায়তা',
    'Help with choosing the right visa, preparing documents and applying for travel, business or work.': 'ভ্রমণ, ব্যবসা বা কাজের জন্য সঠিক ভিসা বাছাই, কাগজপত্র প্রস্তুত ও আবেদনে সহায়তা।',
    "Africa's Other Country Visa Support": 'আফ্রিকার অন্যান্য দেশের ভিসা সহায়তা',
    'Visa guidance and application help for other countries in Africa.': 'আফ্রিকার অন্যান্য দেশের ভিসা নির্দেশনা ও আবেদনে সহায়তা।',
    'Africa Tourism Package': 'আফ্রিকা ট্যুরিজম প্যাকেজ',
    'Coat of arms of Tanzania': 'তানজানিয়ার জাতীয় প্রতীক',
    'Tanzania Visa support': 'তানজানিয়া ভিসা সহায়তা',
    'Africa’s other country Visa Support': 'আফ্রিকার অন্যান্য দেশের ভিসা সহায়তা',
    'Tour packages for Tanzania and other African countries, planned around your dates and budget.': 'আপনার সময় ও বাজেট অনুযায়ী সাজানো তানজানিয়া ও আফ্রিকার অন্যান্য দেশের ট্যুর প্যাকেজ।',
    'Africa Investment & Business Support': 'আফ্রিকায় বিনিয়োগ ও ব্যবসা সহায়তা',
    'Introductions, market information and practical help for businesses moving into Africa.': 'আফ্রিকায় ব্যবসা সম্প্রসারণে আগ্রহী প্রতিষ্ঠানের জন্য যোগাযোগ, বাজার-তথ্য ও বাস্তব সহায়তা।',
    'Advice for companies, institutions and development projects in Bangladesh and Africa': 'বাংলাদেশ ও আফ্রিকার কোম্পানি, প্রতিষ্ঠান ও উন্নয়ন প্রকল্পের জন্য পরামর্শ',
    'Digital Skills & Artificial Intelligence (AI) Development': 'ডিজিটাল দক্ষতা ও কৃত্রিম বুদ্ধিমত্তা (AI) উন্নয়ন',
    'African Development Consultancy': 'আফ্রিকান উন্নয়ন পরামর্শ',
    'Human Resources Development': 'মানবসম্পদ উন্নয়ন',
    'Education & Visa Services': 'শিক্ষা ও ভিসা সেবা',
    'Finance Consultancy': 'আর্থিক পরামর্শ',
    'Engineering & Industrial Consultancy': 'প্রকৌশল ও শিল্প পরামর্শ',

    /* bio */
    'United Nations · Tanzania': 'জাতিসংঘ · তানজানিয়া',
    'Picture taken when he started working with the United Nations in Tanzania': 'তানজানিয়ায় জাতিসংঘে কাজ শুরুর সময় তোলা ছবি',
    'Archive photo · joined the ILO/UNDP programme at 27': 'আর্কাইভ ছবি · ২৭ বছর বয়সে ILO/UNDP প্রকল্পে যোগদান',
    'Age 27': '২৭ বছর বয়সে',
    'Joins UN ILO/UNDP development programme': 'জাতিসংঘের ILO/UNDP উন্নয়ন প্রকল্পে যোগদান',
    'Engineer': 'প্রকৌশলী',
    'Rural Water Supply Project; later Roads & Highways': 'রুরাল ওয়াটার সাপ্লাই প্রজেক্ট; পরে Roads & Highways',
    'Project Manager': 'প্রজেক্ট ম্যানেজার',
    'Regional roads, water supply and bridge projects': 'আঞ্চলিক সড়ক, পানি সরবরাহ ও সেতু প্রকল্প',
    'Headquarters role, then returns to Bangladesh': 'সদর দপ্তরে দায়িত্ব, তারপর বাংলাদেশে ফেরা',
    'Partnerships': 'অংশীদারত্ব',
    'Introduces TK Group, BRAC and others to Africa': 'টিকে গ্রুপ, ব্র্যাকসহ অন্যদের আফ্রিকার সঙ্গে পরিচয় করান',

    /* journey */
    'This picture was taken when he started working with the United Nations in Tanzania.': 'তানজানিয়ায় জাতিসংঘে কাজ শুরু করার সময় এই ছবিটি তোলা হয়।',
    "He joined the UN's ILO/UNDP development programme at just 27, first as an engineer on the Rural Water Supply Project, and went on to manage road, water supply and bridge projects before working at the headquarters in Dar es Salaam.": 'মাত্র ২৭ বছর বয়সে তিনি জাতিসংঘের ILO/UNDP উন্নয়ন প্রকল্পে যোগ দেন — প্রথমে রুরাল ওয়াটার সাপ্লাই প্রজেক্টের প্রকৌশলী হিসেবে। পরে সড়ক, পানি সরবরাহ ও সেতু প্রকল্প পরিচালনা করেন এবং দার এস সালামের সদর দপ্তরে কাজ করেন।',
    'Age when he joined the UN ILO/UNDP programme': 'জাতিসংঘের ILO/UNDP প্রকল্পে যোগদানের বয়স',

    /* why africa */
    '54 countries': '৫৪টি দেশ',
    'One continent of fast-growing markets for trade, travel and work.': 'বাণিজ্য, ভ্রমণ ও কাজের জন্য দ্রুত বর্ধনশীল বাজারের এক মহাদেশ।',
    '1.4 billion people': '১৪০ কোটি মানুষ',
    'A young population and a growing middle class looking for goods and services.': 'তরুণ জনগোষ্ঠী ও ক্রমবর্ধমান মধ্যবিত্ত শ্রেণি — পণ্য ও সেবার বড় চাহিদা।',
    'One single market': 'একক বাজার',
    'The African Continental Free Trade Area links the continent into one trading bloc.': 'আফ্রিকান কন্টিনেন্টাল ফ্রি ট্রেড এরিয়া পুরো মহাদেশকে একটি বাণিজ্য অঞ্চলে যুক্ত করেছে।',
    'Gateway port': 'প্রবেশদ্বার বন্দর',
    'Dar es Salaam serves Tanzania and its landlocked neighbours in East and Central Africa.': 'দার এস সালাম বন্দর তানজানিয়া এবং পূর্ব ও মধ্য আফ্রিকার স্থলবেষ্টিত প্রতিবেশী দেশগুলোকে সেবা দেয়।',
    'Africa': 'আফ্রিকা',
    'Discover the vibrant cities of Africa, where new ports, roads and business districts are opening doors for Bangladesh': 'আফ্রিকার প্রাণবন্ত শহরগুলো দেখুন — যেখানে নতুন বন্দর, সড়ক ও বাণিজ্যিক এলাকা বাংলাদেশের জন্য খুলে দিচ্ছে সম্ভাবনার দুয়ার',

    /* gallery */
    'Travel in Tanzania and West Africa, and meetings with entrepreneurs in Bangladesh': 'তানজানিয়া ও পশ্চিম আফ্রিকায় ভ্রমণ এবং বাংলাদেশে উদ্যোক্তাদের সঙ্গে বৈঠক',
    'Show all photos': 'সব ছবি দেখুন',
    'Tanzania, Africa Travel Gallery': 'তানজানিয়া, আফ্রিকা ভ্রমণ গ্যালারি',
    'Travel photos from Tanzania and Zanzibar.': 'তানজানিয়া ও জাঞ্জিবার ভ্রমণের ছবি।',
    'Bogura Eco Industrial Park meeting': 'বগুড়া ইকো ইন্ডাস্ট্রিয়াল পার্ক সভা',
    'Guinea-Bissau & Senegal Travel Album': 'গিনি-বিসাউ ও সেনেগাল ভ্রমণ অ্যালবাম',
    'A journey through Guinea-Bissau and Senegal in West Africa.': 'পশ্চিম আফ্রিকার গিনি-বিসাউ ও সেনেগাল ভ্রমণ।',

    /* stories */
    'Videos about life, business and travel across the continent': 'মহাদেশজুড়ে জীবন, ব্যবসা ও ভ্রমণ নিয়ে ভিডিও',
    "A Bangladeshi entrepreneur's journey to success in Malawi.": 'মালাউইতে এক বাংলাদেশি উদ্যোক্তার সাফল্যের পথচলা।',
    'Watch video': 'ভিডিও দেখুন',
    'Watch & read': 'দেখুন ও পড়ুন',
    "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania.": 'তানজানিয়ায় আফ্রিকার সর্বোচ্চ পর্বতশৃঙ্গ মাউন্ট কিলিমানজারো জয়।',
    "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania (in Bangla).": 'তানজানিয়ায় আফ্রিকার সর্বোচ্চ পর্বতশৃঙ্গ মাউন্ট কিলিমানজারো জয় (বাংলায়)।',
    'More videos and updates every week on our Facebook page.': 'প্রতি সপ্তাহে আরও ভিডিও ও খবর পাবেন আমাদের ফেসবুক পেজে।',
    'Follow us on Facebook': 'ফেসবুকে ফলো করুন',
    'Featured': 'বিশেষ ব্যক্তিত্ব',
    'Bangladesh': 'বাংলাদেশ',
    'Rafiq Khan CIP': 'রফিক খান সিআইপি',
    'Vice President, NRB World · President, AVS Group USA, Inc. · Managing Director, AVS Real Estate': 'ভাইস প্রেসিডেন্ট, এনআরবি ওয়ার্ল্ড · প্রেসিডেন্ট, AVS Group USA, Inc. · ব্যবস্থাপনা পরিচালক, AVS Real Estate',

    /* contact */
    'Get in touch': 'যোগাযোগ করুন',
    'Call, email or visit the Dhaka office. Tell us where you want to go and what you need.': 'ফোন, ইমেইল বা ঢাকা অফিসে আসুন। কোথায় যেতে চান এবং কী প্রয়োজন, আমাদের জানান।',
    '56 Siddheswari Road, Dhaka, Bangladesh': '৫৬ সিদ্ধেশ্বরী রোড, ঢাকা, বাংলাদেশ',
    'Send an enquiry': 'বার্তা পাঠান',
    'Fill in the form and it will open as an email to us, ready to send.': 'ফর্মটি পূরণ করুন — এটি পাঠানোর জন্য প্রস্তুত একটি ইমেইল হিসেবে খুলবে।',
    'Your name': 'আপনার নাম',
    'Phone': 'ফোন',
    'Email': 'ইমেইল',
    'What do you need help with?': 'কোন বিষয়ে সাহায্য প্রয়োজন?',
    'Visa for another African country': 'আফ্রিকার অন্য দেশের ভিসা',
    'Africa tour package': 'আফ্রিকা ট্যুর প্যাকেজ',
    'Investment & business support': 'বিনিয়োগ ও ব্যবসা সহায়তা',
    'Consultancy for an organisation': 'প্রতিষ্ঠানের জন্য পরামর্শ',
    'Education & study abroad': 'শিক্ষা ও বিদেশে পড়াশোনা',
    'Request a quote': 'কোটেশন চাই',
    'Something else': 'অন্য কিছু',
    'Message': 'বার্তা',
    'Send enquiry': 'বার্তা পাঠান',
    'Please add your name, a valid email address and a short message.': 'অনুগ্রহ করে আপনার নাম, সঠিক ইমেইল ঠিকানা ও একটি ছোট বার্তা লিখুন।',
    'Your email app should open with the message ready. If it does not, email raf55555@gmail.com directly.': 'আপনার ইমেইল অ্যাপে বার্তাটি প্রস্তুত অবস্থায় খুলবে। না খুললে সরাসরি raf55555@gmail.com-এ ইমেইল করুন।',

    /* footer */
    'GO AFRICA. Your trusted partner to assist in Africa travel and investment.': 'GO AFRICA. আফ্রিকায় ভ্রমণ ও বিনিয়োগে আপনার বিশ্বস্ত সহযোগী।',
    'Subscribe to our newsletter': 'নিউজলেটার সাবস্ক্রাইব করুন',
    'Email address': 'ইমেইল ঠিকানা',
    'News about visas, tours and investment in Africa. No spam.': 'আফ্রিকার ভিসা, ভ্রমণ ও বিনিয়োগের খবর। কোনো স্প্যাম নয়।',
    'Please enter a valid email address.': 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।',
    'Thank you. Your email app will open to confirm the subscription.': 'ধন্যবাদ। সাবস্ক্রিপশন নিশ্চিত করতে আপনার ইমেইল অ্যাপ খুলবে।',
    'Useful Links': 'প্রয়োজনীয় লিংক',
    'Our Journey': 'আমাদের যাত্রা',
    'Our Services': 'আমাদের সেবা',
    'Tanzania visa support': 'তানজানিয়া ভিসা সহায়তা',
    'Other African visas': 'আফ্রিকার অন্যান্য ভিসা',
    'Africa tourism package': 'আফ্রিকা ট্যুরিজম প্যাকেজ',
    'Investment & business': 'বিনিয়োগ ও ব্যবসা',
    'Digital Skills & AI Development': 'ডিজিটাল দক্ষতা ও AI উন্নয়ন',
    'African Development': 'আফ্রিকান উন্নয়ন',
    'Human Resources': 'মানবসম্পদ',
    'Education & Visa': 'শিক্ষা ও ভিসা',
    'Finance': 'আর্থিক পরামর্শ',
    'Engineering & Industrial': 'প্রকৌশল ও শিল্প',
    'Need Help?': 'সাহায্য প্রয়োজন?',
    'Our Office': 'আমাদের অফিস',
    '56 Siddheswari Road,': '৫৬ সিদ্ধেশ্বরী রোড,',
    'Dhaka, Bangladesh': 'ঢাকা, বাংলাদেশ',
    'Open in Maps →': 'ম্যাপে দেখুন →',
    'Email Us': 'ইমেইল করুন',
    'Tanzania: The Gateway to Africa. All Rights Reserved.': 'তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা। সর্বস্বত্ব সংরক্ষিত।',
    'Back to top': 'উপরে যান',
    'Need help?': 'সাহায্য লাগবে?',

    /* labels for screen readers and image descriptions */
    'Tanzania: The Gateway to Africa — home': 'তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা — হোম',
    'Main': 'প্রধান মেনু',
    'Open menu': 'মেনু খুলুন',
    'Close menu': 'মেনু বন্ধ করুন',
    'Experience': 'অভিজ্ঞতা',
    'Play video: interview with Dr. Eng. Rafiqul Islam': 'ভিডিও চালান: ড. ইঞ্জিঃ রফিকুল ইসলামের সাক্ষাৎকার',
    'Dr. Eng. Rafiqul Islam with colleagues on the ferry, Dar es Salaam': 'দার এস সালামে ফেরিতে সহকর্মীদের সঙ্গে ড. ইঞ্জিঃ রফিকুল ইসলাম',
    'Aerial view of the Dar es Salaam coastline': 'আকাশ থেকে দার এস সালামের উপকূল',
    'Stone Town, Zanzibar': 'স্টোন টাউন, জাঞ্জিবার',
    'Dr. Eng. Rafiqul Islam': 'ড. ইঞ্জিঃ রফিকুল ইসলাম',
    'Dr. Eng. Rafiqul Islam in Dar es Salaam harbour': 'দার এস সালাম বন্দরে ড. ইঞ্জিঃ রফিকুল ইসলাম',
    'Flag of Tanzania': 'তানজানিয়ার পতাকা',
    'Flag of Bangladesh': 'বাংলাদেশের পতাকা',
    'Dr. Eng. Rafiqul Islam on Facebook': 'ফেসবুকে ড. ইঞ্জিঃ রফিকুল ইসলাম',
    'Young Rafiqul Islam, around the time he joined the United Nations in Tanzania': 'তানজানিয়ায় জাতিসংঘে যোগদানের সময়ের তরুণ রফিকুল ইসলাম',
    "Rafiqul Islam's portrait from when he started working with the United Nations in Tanzania, over a map of Africa made of national flags": 'জাতীয় পতাকায় আঁকা আফ্রিকার মানচিত্রের ওপর তানজানিয়ায় জাতিসংঘে কাজ শুরুর সময়ের রফিকুল ইসলামের ছবি',
    'African cities': 'আফ্রিকার শহর',
    'Sea bridge leading to the Dar es Salaam skyline at dusk': 'সন্ধ্যায় দার এস সালামের দিকে চলে যাওয়া সমুদ্রসেতু',
    'Aerial view of the Dar es Salaam harbour front': 'আকাশ থেকে দার এস সালামের বন্দর এলাকা',
    'Aerial view of a wide city avenue': 'আকাশ থেকে শহরের চওড়া সড়ক',
    'A highway and a modern glass tower in an African city': 'আফ্রিকার এক শহরে মহাসড়ক ও আধুনিক কাচের ভবন',
    'Office towers lit up at night': 'রাতে আলোকিত অফিস ভবন',
    'High-rise towers in central Dar es Salaam': 'দার এস সালামের কেন্দ্রে উঁচু ভবন',
    'Choose slide': 'স্লাইড বেছে নিন',
    'Previous slide': 'আগের স্লাইড',
    'Next slide': 'পরের স্লাইড',
    'Photo albums': 'ছবির অ্যালবাম',
    'Map: 56 Siddheswari Road, Dhaka': 'ম্যাপ: ৫৬ সিদ্ধেশ্বরী রোড, ঢাকা',
    'Where would you like to go, when, and how can we help?': 'কোথায় যেতে চান, কখন, এবং আমরা কীভাবে সাহায্য করতে পারি?',
    'Your email address': 'আপনার ইমেইল ঠিকানা',
    'Subscribe': 'সাবস্ক্রাইব',
    'Facebook': 'ফেসবুক',
    'Footer': 'ফুটার',
    'Need help? Call 01713-202221': 'সাহায্য লাগবে? কল করুন 01713-202221',
    'Close': 'বন্ধ করুন',
    'Photo viewer': 'ছবি দেখুন',
    'Previous photo': 'আগের ছবি',
    'Next photo': 'পরের ছবি'
  };

  /* ---------- Bangla parts of the page → English ---------- */
  var EN = {
    'সাক্ষাৎকার · সততা, নৈতিকতা ও দুর্নীতির বিরুদ্ধে অবস্থান': 'Interview · Honesty, ethics and a stand against corruption',
    'ব্যক্তি ও প্রতিষ্ঠানের জন্য ব্যবহারিক ডিজিটাল দক্ষতা, AI প্রযুক্তি সম্পর্কে সচেতনতা এবং পেশাগত সক্ষমতা উন্নয়ন।': 'Practical digital skills, awareness of AI technology and professional development for individuals and organisations.',
    'আফ্রিকান উন্নয়ন প্রকল্প, বাংলাদেশ-আফ্রিকা অংশীদারত্ব, বিনিয়োগ এবং টেকসই উন্নয়নমূলক উদ্যোগে পরামর্শ ও সহযোগিতা।': 'Advice and support for African development projects, Bangladesh–Africa partnerships, investment and sustainable development initiatives.',
    'মানবসম্পদ উন্নয়ন, দক্ষতা বৃদ্ধি, কর্মশক্তি উন্নয়ন এবং প্রাতিষ্ঠানিক সক্ষমতা বৃদ্ধিতে পরামর্শ প্রদান।': 'Advice on human resource development, skills building, workforce development and institutional capacity.',
    'আন্তর্জাতিক শিক্ষার সুযোগ, শিক্ষাপ্রতিষ্ঠান নির্বাচন এবং শিক্ষা ও ভিসা-সংক্রান্ত প্রয়োজনীয় তথ্য ও পরামর্শ প্রদান।': 'Information and advice on international study opportunities, choosing an institution, and education and visa requirements.',
    'আর্থিক পরিকল্পনা, বিনিয়োগ মূল্যায়ন এবং ব্যবসায়িক ও উন্নয়নমূলক প্রকল্পের আর্থিক পরামর্শ প্রদান।': 'Financial planning, investment appraisal and financial advice for business and development projects.',
    'বিভিন্ন উন্নয়নমূলক ও বাণিজ্যিক প্রকল্পের পরিকল্পনা, প্রকল্প মূল্যায়ন, উন্নয়ন কৌশল এবং বাস্তবায়নসংক্রান্ত পরামর্শ প্রদান।': 'Advice on planning, appraisal, development strategy and implementation for development and commercial projects.',
    'আফ্রিকাকে শুধু সম্ভাবনার মহাদেশ হিসেবে দেখা নয়; বরং সেই সম্ভাবনাকে কাজে লাগিয়ে মানুষের জীবনমান উন্নয়ন, কর্মসংস্থান এবং আন্তর্জাতিক অর্থনৈতিক সহযোগিতার নতুন দিগন্ত সৃষ্টি করা।': "Not only to see Africa as a continent of potential, but to put that potential to work: improving people's lives, creating jobs and opening new horizons for international economic cooperation.",
    'ড. ইঞ্জিঃ রফিকুল ইসলাম': 'Dr. Eng. Rafiqul Islam',
    'সম্মানীয় রাষ্ট্রদূত (প্রাক্তন), গণপ্রজাতন্ত্রী তানজানিয়া': 'Honorary Ambassador (former), United Republic of Tanzania',
    'সম্মানীয় রাষ্ট্রদূত (প্রাক্তন), গণপ্রজাতন্ত্রী তানজানিয়া সরকার': 'Honorary Ambassador (former), Government of the United Republic of Tanzania',
    'আন্তর্জাতিক উন্নয়ন ও আফ্রিকা বিষয়ক অভিজ্ঞতা': 'Experience in international development and Africa',
    'ড. ইঞ্জিঃ রফিকুল ইসলাম মাত্র ২৭ বছর বয়সে জাতিসংঘের ILO/UNDP উন্নয়ন প্রকল্পে যোগদান করেন। কর্মজীবনের শুরুতেই তিনি তাঁর দক্ষতা, নেতৃত্বগুণ ও কর্মনিষ্ঠার পরিচয় দেন।': "Dr. Eng. Rafiqul Islam joined the United Nations' ILO/UNDP development programme at just 27. From the very start of his career he showed skill, leadership and dedication.",
    'প্রথমে তিনি রুরাল ওয়াটার সাপ্লাই প্রজেক্টের প্রকৌশলী হিসেবে দায়িত্ব পালন করেন। দীর্ঘ দুই বছর ধরে কার্যত অগ্রসর না হওয়া প্রকল্পটি তাঁর দক্ষ ব্যবস্থাপনায় মাত্র তিন মাসের মধ্যে চালু হয়। তাঁর কাজের স্বীকৃতিস্বরূপ জাতিসংঘ তাঁকে অন্যান্য জেলার Roads & Highways প্রকল্পের দায়িত্ব প্রদান করে।': 'He first served as an engineer on the Rural Water Supply Project. A project that had made almost no progress for two years was up and running within just three months under his management. In recognition of his work, the UN gave him charge of Roads & Highways projects in other districts.',
    'পরবর্তীকালে তিনি একটি বৃহৎ অঞ্চলের উন্নয়ন প্রকল্পের দায়িত্ব গ্রহণ করেন। তাঁর নেতৃত্বে ফ্রান্স, নরওয়েসহ বিভিন্ন দেশের বিশেষজ্ঞরা কাজ করেন। তিনি Project Manager হিসেবে সড়ক নির্মাণ, পানি সরবরাহ এবং সেতু প্রকল্প বাস্তবায়নের দায়িত্ব পালন করেন। পরবর্তীকালে তিনি দার এস সালামের সদর দপ্তরেও কাজ করেন।': 'He later took charge of development projects across a large region, leading experts from France, Norway and other countries. As Project Manager he was responsible for road construction, water supply and bridge projects. He later also worked at the headquarters in Dar es Salaam.',
    'নিজের অভিজ্ঞতা ও উদ্যোগকে বৃহত্তর পরিসরে কাজে লাগানোর লক্ষ্যে তিনি চাকরি থেকে অব্যাহতি নিয়ে বাংলাদেশে ফিরে আসেন। তানজানিয়া সরকারের সঙ্গে তাঁর কাজ ও সম্পর্কের অভিজ্ঞতা তাঁকে বাংলাদেশ ও আফ্রিকার মধ্যে একটি গুরুত্বপূর্ণ যোগাযোগ-সেতু হিসেবে ভূমিকা রাখার সুযোগ করে দেয়।': 'To put his experience and drive to use on a larger scale, he left the post and returned to Bangladesh. His work and relationships with the Government of Tanzania allowed him to become an important bridge between Bangladesh and Africa.',
    'তিনি বাংলাদেশসহ বিভিন্ন দেশের ব্যবসায়ী, উদ্যোক্তা ও প্রতিষ্ঠানকে আফ্রিকার সম্ভাবনার সঙ্গে পরিচয় করিয়ে দেন এবং বিনিয়োগ, ব্যবসা ও কর্মসংস্থানের সুযোগ আহ্বানে উৎসাহিত করেন। উল্লেখযোগ্য প্রতিষ্ঠানগুলোর মধ্যে রয়েছে টিকে গ্রুপ ও ব্র্যাক বাংলাদেশ। তানজানিয়ায় ব্র্যাকের কার্যক্রম প্রতিষ্ঠা ও সম্প্রসারণে তাঁর সহযোগিতার বিষয়টি তাঁর আফ্রিকাবিষয়ক অভিজ্ঞতার একটি উল্লেখযোগ্য দিক।': "He has introduced business people, entrepreneurs and organisations from Bangladesh and other countries to Africa's potential, encouraging them to pursue investment, business and employment opportunities. Notable among them are TK Group and BRAC Bangladesh. His support in establishing and expanding BRAC's work in Tanzania is a significant part of his experience in Africa.",
    'আফ্রিকায় বাংলাদেশি উদ্যোক্তার গল্প': "A Bangladeshi entrepreneur's story in Africa",
    'কিগালি, রুয়ান্ডা — আফ্রিকার হৃদয়ে এক অনন্য নগর': 'Kigali, Rwanda — a unique city in the heart of Africa',
    'পাহাড়ঘেরা প্রাকৃতিক সৌন্দর্য, পরিকল্পিত নগরায়ণ ও আধুনিক অবকাঠামোর সমন্বয়ে কিগালি আফ্রিকার অন্যতম বিকাশমান নগরী।': "With its green hills, planned growth and modern infrastructure, Kigali is one of Africa's fastest-developing cities.",
    'কিলিমানজারো জয় — বাংলায়': 'Conquering Kilimanjaro — in Bangla',
    'সততা, নৈতিকতা ও দুর্নীতির বিরুদ্ধে অবস্থান': 'Honesty, ethics and a stand against corruption',
    'আফ্রিকা মহাদেশের পূর্ব-মধ্যাঞ্চলে অবস্থিত রুয়ান্ডার রাজধানী কিগালি (Kigali) দেশটির রাজনৈতিক, অর্থনৈতিক ও সাংস্কৃতিক কর্মকাণ্ডের অন্যতম প্রধান কেন্দ্র। পাহাড়ঘেরা প্রাকৃতিক সৌন্দর্য, পরিকল্পিত নগরায়ণ, পরিচ্ছন্ন পরিবেশ এবং আধুনিক অবকাঠামোর সমন্বয়ে কিগালি আফ্রিকার অন্যতম পরিচিত ও বিকাশমান নগরী হিসেবে পরিচিতি অর্জন করেছে।': "Kigali, the capital of Rwanda in east-central Africa, is the heart of the country's political, economic and cultural life. With its green hills, planned growth, clean streets and modern infrastructure, it has become one of Africa's best-known and fastest-developing cities.",
    'এই ভ্লগে তুলে ধরা হয়েছে কিগালি শহরের নান্দনিক পরিবেশ, নগরজীবন, রাস্তাঘাট, স্থাপত্য, স্থানীয় মানুষের জীবনযাত্রা এবং শহরটির সামগ্রিক সৌন্দর্য ও বৈশিষ্ট্য।': "This vlog shows Kigali's setting, city life, streets, architecture, the daily life of local people, and the city's overall beauty and character.",
    'কিগালির ইতিহাসের সঙ্গে জড়িয়ে রয়েছে রুয়ান্ডার ১৯৯৪ সালের ভয়াবহ গণহত্যার স্মৃতি। সেই কঠিন অতীত অতিক্রম করে দেশটির পুনর্গঠন, সামাজিক পুনর্মিলন এবং উন্নয়নের যাত্রা আজ বিশ্বজুড়ে আলোচিত। শহরটির বিভিন্ন স্থাপনা ও স্মৃতিচিহ্ন সেই ইতিহাসের সাক্ষ্য বহন করে।': "Kigali's history carries the memory of Rwanda's terrible genocide of 1994. The country's journey of rebuilding, reconciliation and development since that dark time is talked about around the world, and many of the city's buildings and memorials bear witness to it.",
    'বর্তমানে কিগালি পরিচ্ছন্নতা, পরিবেশ সচেতনতা, নগর ব্যবস্থাপনা এবং প্রযুক্তিনির্ভর উন্নয়নের মাধ্যমে আফ্রিকার নগর উন্নয়নের একটি উল্লেখযোগ্য উদাহরণ হয়ে উঠেছে।': 'Today Kigali is a leading example of urban development in Africa, known for its cleanliness, environmental care, city management and technology-led growth.',
    'এই ভ্রমণচিত্রের মাধ্যমে কিগালিকে শুধু একটি শহর হিসেবে নয়, বরং ইতিহাস, সংস্কৃতি, সম্ভাবনা এবং পরিবর্তনের এক অনন্য প্রতিচ্ছবি হিসেবে জানার সুযোগ তৈরি হবে।': 'This travel film is a chance to know Kigali not just as a city, but as a unique picture of history, culture, potential and change.',
    'এই সাক্ষাৎকারে ড. ইঞ্জি. রফিকুল ইসলাম তাঁর ব্যক্তিগত ও কর্মজীবনের অভিজ্ঞতার আলোকে সততা, নৈতিকতা এবং দুর্নীতির বিরুদ্ধে নিজের দৃঢ় অবস্থানের কথা তুলে ধরেছেন।': 'In this interview, Dr. Eng. Rafiqul Islam draws on his personal and working life to talk about honesty, ethics and his firm stand against corruption.',
    'তিনি উল্লেখ করেছেন, কর্মজীবনে বিভিন্ন সময়ে অনৈতিক সুযোগ ও প্রস্তাবের সম্মুখীন হলেও ব্যক্তিগত স্বার্থ কিংবা আর্থিক লাভের জন্য কখনো নিজের নৈতিক আদর্শের সঙ্গে আপস করেননি। তাঁর এই অবস্থানের পেছনে রয়েছে পারিবারিক শিক্ষা, মূল্যবোধ ও সততার দীর্ঘদিনের চর্চা।': 'He explains that although he faced unethical offers and opportunities at different points in his career, he never compromised his principles for personal interest or financial gain. Behind this stand are his family upbringing, his values and a lifelong practice of honesty.',
    'তাঁর মতে, সততা কেবল ব্যক্তিগত গুণ নয়; এটি একটি পারিবারিক ও সামাজিক দায়িত্ব, যা প্রজন্ম থেকে প্রজন্মে ধারণ ও চর্চা করা প্রয়োজন। কারণ, প্রকৃত সাফল্য শুধু অর্জনে নয়, বরং সেই অর্জনের পথে নিজের নৈতিকতা ও আদর্শ অক্ষুণ্ণ রাখার মধ্যেই নিহিত।': 'In his view, honesty is not only a personal virtue; it is a family and social duty that must be passed on and practised from one generation to the next. True success lies not just in what we achieve, but in keeping our ethics and ideals intact along the way.',
    'বগুড়া ইকো ইন্ডাস্ট্রিয়াল পার্ক, আফ্রিকা এর উদ্যোক্তাদের সঙ্গে ডঃ ইঞ্জি. রফিকুল ইসলাম এর আলোচনা সভা।': "Dr. Eng. Rafiqul Islam's meeting with entrepreneurs from Africa at Bogura Eco Industrial Park.",
    'আরও পড়ুন': 'Read more',
    'সংক্ষেপে দেখুন': 'Show less'
  };

  /* ---------- Headings with coloured words (data-i18n="key") ---------- */
  var HTML = {
    "vg-about-title": "নির্ভরযোগ্য <span>ভিসা ও ভ্রমণ সহায়তা</span>",
    "visa-title": "ভিসার <span>ধরন</span>",
    "reviews-title": "ক্লায়েন্টরা <span>যা বলেন</span>",
    // ---- business section titles ----
    "steps-title": "কীভাবে <span>কাজ করি</span>",
    "invest-title": "<span>তানজানিয়ায়</span> বিনিয়োগ",
    "pkg-title": "ট্যুর <span>প্যাকেজ</span>",
    "choose-title": "কেন <span>আমাদের সঙ্গে</span> কাজ করবেন",
    "faq-title": "সাধারণ <span>জিজ্ঞাসা</span>",
    "who-title": "আফ্রিকায় আপনার <span>অংশীদার</span>",
    'hero-title': 'ভিসা, ভ্রমণ, ব্যবসা —<br>আফ্রিকায় আপনার প্রবেশদ্বার',
    'statement': 'তানজানিয়া: দ্য গেটওয়ে টু আফ্রিকা বাংলাদেশের মানুষ ও প্রতিষ্ঠানকে আফ্রিকায় <span>ভ্রমণ, পড়াশোনা ও বিনিয়োগে</span> সহায়তা করে — তানজানিয়ায় কয়েক দশকের <span>মাঠপর্যায়ের অভিজ্ঞতা</span> নিয়ে।',
    'services-title': 'আমাদের <span>সেবাসমূহ</span>',
    'consult-title': 'প্রতিষ্ঠানের জন্য <span>পরামর্শ</span>',
    'journey-title': 'যেখান থেকে <span>যাত্রা</span> শুরু',
    'why-title': 'কেন <span>আফ্রিকা?</span>',
    'gallery-title': 'ছবির <span>গ্যালারি</span>',
    'stories-title': 'আফ্রিকার <span>গল্প</span>',
    'contact-title': 'আপনার <span>পরিকল্পনা</span> নিয়ে কথা বলুন'
  };

  /* ---------- English → 中文 (Simplified Chinese) ----------
     Keyed by the English wording. The page's Bangla parts are looked up
     through their English translation in EN above, so they need no entry
     of their own here. */
  var ZH = {
    "A giraffe on the savanna": "草原上的长颈鹿",
    "Currently closed": "目前关闭",
    "Speakers at a business seminar": "商务研讨会上的发言嘉宾",
    "What we do": "我们的业务",
    "Opportunities": "发展机遇",
    "For organisations": "面向机构",
    "FAQ": "常见问题",
    "Have a question?": "有疑问吗？",
    "Need help with your visa?": "签证需要帮助吗？",
    "Business meeting in Tanzania": "在坦桑尼亚的商务会议",
    "Meeting with business partners": "与商业伙伴会谈",
    "Visa support": "签证支持",
    "Our process": "服务流程",
    "Testimonials": "客户评价",
    "Ready to plan your trip to Africa?": "准备好规划您的非洲之行了吗？",
    // ---- visa consultancy ----
    "Visa & travel consultancy": "签证与旅行咨询",
    "· Dhaka": "· 达卡",
    "Visa types": "签证类型",
    "Tourist visa": "旅游签证",
    "Business visa": "商务签证",
    "Work permit": "工作许可",
    "Student visa": "学生签证",
    "Sat–Thu, 10:00 am – 6:00 pm": "周六至周四，上午10:00–下午6:00",
    "56 Siddheswari Road, Dhaka": "达卡 Siddheswari 路 56 号",
    "Free visa assessment": "免费签证评估",
    "Tell us where you are going. We will call you back within one working day.": "告诉我们您的目的地，我们将在一个工作日内回电。",
    "Destination": "目的地",
    "Kenya": "肯尼亚",
    "Uganda": "乌干达",
    "Rwanda": "卢旺达",
    "Other African country": "其他非洲国家",
    "Visa type": "签证类型",
    "Your phone": "您的电话",
    "Get free assessment": "获取免费评估",
    "Or call": "或致电",
    "Key figures": "关键数据",
    "Years of experience in Tanzania": "在坦桑尼亚的经验年数",
    "Visa applications supported": "协助的签证申请",
    "African countries covered": "覆盖的非洲国家",
    "24 h": "24 小时",
    "Typical response time": "通常回复时间",
    "Trade licence no. TRAD/DNCC/000000/2026": "营业执照号 TRAD/DNCC/000000/2026",
    "Choose your visa to see what you will need. We check every document before you apply.": "选择您的签证，查看所需材料。提交申请前，我们会核对每一份文件。",
    "Holidays, safaris and family visits": "度假、野生动物之旅和探亲",
    "Meetings, trade fairs and site visits": "会议、贸易展会和实地考察",
    "Employment with a company in Tanzania": "在坦桑尼亚公司就业",
    "Study at a university or college": "在大学或学院学习",
    "Typical processing": "通常办理时间",
    "About 10 working days": "约 10 个工作日",
    "Validity": "有效期",
    "Up to 90 days": "最长 90 天",
    "Service fee": "服务费",
    "On request": "请咨询",
    "Documents you will usually need": "通常所需材料",
    "Passport valid for at least 6 months": "有效期至少 6 个月的护照",
    "Recent passport-size photo": "近期护照尺寸照片",
    "Return air ticket": "往返机票",
    "Hotel booking or invitation letter": "酒店预订或邀请函",
    "Bank statement for the last 6 months": "最近 6 个月的银行流水",
    "Yellow fever certificate, if required": "黄热病疫苗证书（如需要）",
    "Start my application": "开始申请",
    "Invitation letter from a company in Tanzania": "坦桑尼亚公司的邀请函",
    "Introduction letter from your company": "贵公司的介绍信",
    "Copy of your trade licence": "营业执照复印件",
    "4–8 weeks": "4–8 周",
    "Up to 2 years": "最长 2 年",
    "Employment contract": "劳动合同",
    "Educational and professional certificates": "学历和职业证书",
    "Police clearance certificate": "无犯罪记录证明",
    "Medical report": "体检报告",
    "Your employer's application in Tanzania": "您在坦桑尼亚的雇主提交的申请",
    "3–6 weeks": "3–6 周",
    "Length of your course": "与课程时长相同",
    "Admission letter": "录取通知书",
    "Proof of tuition payment or scholarship": "学费缴纳或奖学金证明",
    "Academic certificates and transcripts": "学历证书和成绩单",
    "Bank statement or sponsor letter": "银行流水或担保信",
    "Times and requirements are indicative and can change. We confirm the latest rules at your consultation.": "时间和要求仅供参考，可能会有变化。我们会在咨询时确认最新规定。",
    "See all services": "查看全部服务",
    "Feedback from people and businesses we have helped": "我们帮助过的个人和企业的反馈",
    "Sample": "示例",
    "They explained exactly which documents I needed and checked everything before I applied. My business visa came through without problems.": "他们清楚地说明了我需要哪些材料，并在申请前全部核对。我的商务签证顺利获批。",
    "Client name": "客户姓名",
    "Business owner, Dhaka": "企业主，达卡",
    "Our family safari was planned around our dates and budget. Hotels, transfers and guides were all arranged for us.": "我们的家庭野生动物之旅根据我们的日期和预算安排，酒店、接送和导游全部为我们安排妥当。",
    "Traveller, Chattogram": "旅行者，吉大港",
    "They introduced us to suppliers in Dar es Salaam and set up meetings for our first visit. Very practical support.": "他们为我们介绍了达累斯萨拉姆的供应商，并安排了首次考察的会议。非常实用的支持。",
    "Exporter, Dhaka": "出口商，达卡",
    "Tanzania's largest city and main port": "坦桑尼亚最大的城市和主要港口",
    // ---- business sections ----
    "Choosing the right visa type": "选择合适的签证类型",
    "Document checklist and review": "材料清单与审核",
    "Application support and follow-up": "申请协助与跟进",
    "Enquire now": "立即咨询",
    "Country-by-country requirements": "各国签证要求",
    "Document preparation": "材料准备",
    "Help with applications and appointments": "协助申请与预约",
    "Safari, beach and mountain trips": "野生动物观赏、海滩与登山之旅",
    "Hotels, transfers and local guides": "酒店、接送与当地导游",
    "Family, group and corporate tours": "家庭、团体与企业旅游",
    "Market and sector information": "市场与行业信息",
    "Partner and supplier introductions": "介绍合作伙伴与供应商",
    "Business visits and meetings": "商务考察与会议",
    "A clear process from your first call to your arrival in Africa": "从第一次通话到抵达非洲，流程清晰明了",
    "Consultation": "咨询",
    "Tell us your plans by phone, WhatsApp or at our Dhaka office.": "通过电话、WhatsApp 或到访我们的达卡办公室，告诉我们您的计划。",
    "Plan & documents": "规划与材料",
    "We recommend the right route and give you a clear checklist and timeline.": "我们为您推荐合适的方案，并提供清晰的材料清单和时间表。",
    "Applications & arrangements": "申请与安排",
    "We help with applications, bookings, meetings and local contacts.": "我们协助办理申请、预订、会议及当地联络。",
    "Travel & ongoing support": "出行与持续支持",
    "Our support continues after you arrive in Africa.": "抵达非洲后，我们的支持仍将继续。",
    "One of East Africa's largest economies, with a long coastline and a major port serving its landlocked neighbours": "东非最大的经济体之一，拥有漫长的海岸线和服务内陆邻国的重要港口",
    "Agriculture & agro-processing": "农业与农产品加工",
    "Cashews, coffee, tea, spices and fertile land for farming and food processing.": "腰果、咖啡、茶叶、香料，以及适合种植和食品加工的肥沃土地。",
    "Tourism & hospitality": "旅游与酒店业",
    "The Serengeti, Kilimanjaro and Zanzibar draw visitors from around the world.": "塞伦盖蒂、乞力马扎罗山和桑给巴尔吸引着世界各地的游客。",
    "Mining & minerals": "采矿与矿产",
    "Gold, gemstones including tanzanite, and other minerals.": "黄金、坦桑石等宝石及其他矿产。",
    "Manufacturing": "制造业",
    "Textiles, food, building materials and consumer goods for a growing regional market.": "面向不断增长的区域市场的纺织品、食品、建材和消费品。",
    "Energy": "能源",
    "Natural gas, hydropower and solar projects.": "天然气、水电和太阳能项目。",
    "Construction & infrastructure": "建筑与基础设施",
    "Roads, railways, ports and housing are expanding fast.": "公路、铁路、港口和住房建设正在快速发展。",
    "For investors": "面向投资者",
    "How we help investors": "我们如何帮助投资者",
    "Sector and market briefings": "行业与市场简报",
    "Introductions to local partners, suppliers and agents": "介绍当地合作伙伴、供应商和代理商",
    "Guidance on company registration and investment procedures": "公司注册与投资程序指导",
    "Business visits, site visits and meetings in Tanzania": "在坦桑尼亚的商务考察、实地参观和会议",
    "Support for Bangladeshi exporters entering African markets": "支持孟加拉国出口商进入非洲市场",
    "Discuss an investment": "洽谈投资",
    "Trips planned around your dates and budget, for families, groups and companies": "根据您的日期和预算定制行程，适合家庭、团体和企业",
    "Giraffe in the Serengeti National Park": "塞伦盖蒂国家公园的长颈鹿",
    "Safari": "野生动物之旅",
    "Serengeti & Ngorongoro safari": "塞伦盖蒂与恩戈罗恩戈罗野生动物之旅",
    "Game drives in Tanzania's most famous national parks.": "在坦桑尼亚最著名的国家公园乘车观赏野生动物。",
    "Ask for a quote": "询价",
    "Nungwi beach, Zanzibar": "桑给巴尔农圭海滩",
    "Beach": "海滩",
    "Zanzibar beach holiday": "桑给巴尔海滩度假",
    "White-sand beaches, Stone Town and spice tours.": "白沙海滩、石头城和香料之旅。",
    "Mount Kilimanjaro": "乞力马扎罗山",
    "Adventure": "探险",
    "Kilimanjaro trek": "乞力马扎罗山徒步",
    "Guided climbs of Africa's highest mountain.": "在向导带领下攀登非洲最高峰。",
    "Dar es Salaam business trip": "达累斯萨拉姆商务之旅",
    "Meetings, site visits and your city stay, arranged for you.": "为您安排会议、实地考察和城市住宿。",
    "Prices depend on the season, group size and hotels. Ask us for a quote.": "价格取决于季节、团队人数和酒店。欢迎向我们询价。",
    "Local knowledge in Africa, a team you can meet in Dhaka": "深耕非洲的本地经验，在达卡即可面谈的团队",
    "Decades in Tanzania": "在坦桑尼亚数十年",
    "Our experience in Tanzania goes back to UN development projects, so we know how things work on the ground.": "我们在坦桑尼亚的经验可追溯到联合国发展项目，因此我们了解当地的实际运作。",
    "A trusted network": "值得信赖的人脉网络",
    "Contacts built over many years with businesses, organisations and officials in Tanzania.": "多年来与坦桑尼亚企业、机构和官员建立的联系。",
    "End-to-end support": "全程支持",
    "One team for visas, travel, meetings and investment, from the first call to arrival and beyond.": "签证、旅行、会议和投资由同一团队负责，从第一次通话到抵达及之后。",
    "Based in Dhaka": "立足达卡",
    "Talk to us in Bangla, at our Siddheswari office, by phone or on WhatsApp.": "可用孟加拉语与我们沟通——到访 Siddheswari 办公室、致电或通过 WhatsApp。",
    "Led by": "负责人",
    "Engineer and project manager with the UN ILO/UNDP programme in Tanzania.": "曾任联合国 ILO/UNDP 坦桑尼亚项目工程师和项目经理。",
    "Read profile": "查看简介",
    "Do you issue visas?": "你们签发签证吗？",
    "No. Visas are issued only by the government of each country. We help you choose the right visa, prepare your documents and apply correctly, so your application is complete and clear.": "不。签证仅由各国政府签发。我们帮助您选择合适的签证、准备材料并正确提交申请，使您的申请完整清晰。",
    "How long does a Tanzania visa take?": "办理坦桑尼亚签证需要多长时间？",
    "It depends on the visa type and the immigration office. We give you a realistic timeline at your consultation, so apply well before your travel date.": "这取决于签证类型和移民局。我们会在咨询时给您一个切实的时间表，请在出行日期前尽早申请。",
    "Can you help with countries other than Tanzania?": "除坦桑尼亚外，你们能协助其他国家吗？",
    "Yes. We help with visas, travel and business contacts for other African countries too. Ask us about your destination.": "可以。我们也为其他非洲国家提供签证、旅行和商务联络协助。欢迎咨询您的目的地。",
    "Can you arrange business meetings in Tanzania?": "你们能在坦桑尼亚安排商务会议吗？",
    "Yes. We plan business visits, introduce you to local partners and suppliers, and set up meetings and site visits.": "可以。我们规划商务考察，介绍当地合作伙伴和供应商，并安排会议和实地参观。",
    "Is the Consulate of Tanzania in Dhaka open?": "坦桑尼亚驻达卡领事馆是否开放？",
    "The consulate is currently closed. You can still contact our Dhaka office for visa guidance, travel and business support.": "领事馆目前关闭。您仍可联系我们的达卡办公室，获取签证指导、旅行和商务支持。",
    "How do I get started?": "如何开始？",
    "Call 01713-202221, message us on WhatsApp or send an enquiry through the contact form. Tell us where you want to go and what you need.": "请拨打 01713-202221、通过 WhatsApp 留言，或通过联系表单发送咨询。告诉我们您想去哪里以及需要什么帮助。",
    "Leadership": "领导团队",
    "Tour photos via Wikimedia Commons:": "旅游照片来自维基共享资源：",
    "About us": "关于我们",
    "A Dhaka-based consultancy for visas, travel, investment and development between Bangladesh and Africa": "一家立足达卡的咨询机构，提供孟加拉国与非洲之间的签证、旅行、投资和发展服务",
    "Who we are": "我们是谁",
    "Tanzania: The Gateway to Africa is a consultancy based in Dhaka. We help people, companies and institutions in Bangladesh travel, study, trade and invest in Tanzania and across Africa.": "“坦桑尼亚：非洲门户”是一家位于达卡的咨询机构。我们帮助孟加拉国的个人、企业和机构前往坦桑尼亚及非洲各地旅行、学习、贸易和投资。",
    "Our work is built on decades of experience on the ground in Tanzania, from UN development projects to introducing Bangladeshi organisations such as BRAC and TK Group to Africa.": "我们的工作建立在坦桑尼亚数十年的实地经验之上——从联合国发展项目，到将 BRAC 和 TK Group 等孟加拉国机构引入非洲。",
    "Talk to our team": "联系我们的团队",
    "Dhaka": "达卡",
    "Our mission": "我们的使命",
    "To make Africa accessible to people and businesses in Bangladesh, with honest advice and practical, step-by-step support.": "以诚实的建议和切实的分步支持，让孟加拉国的个人和企业更容易走进非洲。",
    "Our vision": "我们的愿景",
    "Stronger trade, investment and people-to-people ties between Bangladesh and Africa.": "加强孟加拉国与非洲之间的贸易、投资和民间交流。",
    "Our values": "我们的价值观",
    "Honesty, clear communication and long-term relationships with every client.": "诚实、清晰的沟通，以及与每位客户的长期合作关系。",
    "Dr. Eng. Rafiqul Islam joined the UN's ILO/UNDP development programme in Tanzania at 27. As an engineer and later project manager he led road, water supply and bridge projects, then worked at the headquarters in Dar es Salaam.": "Rafiqul Islam 工程博士 27 岁加入联合国 ILO/UNDP 坦桑尼亚发展项目。他先后担任工程师和项目经理，负责道路、供水和桥梁项目，之后在达累斯萨拉姆总部工作。",
    "Since returning to Bangladesh he has introduced businesses and organisations such as TK Group and BRAC to opportunities in Africa.": "回到孟加拉国后，他将 TK Group 和 BRAC 等企业和机构引入非洲，把握当地机遇。",
    'Tanzania: The Gateway to Africa — Visa, Travel & Investment Support from Dhaka': '坦桑尼亚：通往非洲的门户 — 达卡签证、旅行与投资支持',
    'Skip to content': '跳到正文',
    'Need help? Chat on WhatsApp': '需要帮助？通过 WhatsApp 联系我们',
    'Follow us': '关注我们',
    'Social media': '社交媒体',
    'About — Tanzania: The Gateway to Africa': '关于 — 坦桑尼亚：通往非洲的门户',
    'Services — Tanzania: The Gateway to Africa': '服务 — 坦桑尼亚：通往非洲的门户',
    'Gallery — Tanzania: The Gateway to Africa': '图库 — 坦桑尼亚：通往非洲的门户',
    'Videos — Tanzania: The Gateway to Africa': '视频 — 坦桑尼亚：通往非洲的门户',
    'Contact — Tanzania: The Gateway to Africa': '联系 — 坦桑尼亚：通往非洲的门户',
    'Breadcrumb': '当前位置',
    'Tanzania': '坦桑尼亚',
    'The gateway to Africa': '通往非洲的门户',
    'Home': '首页',
    'About': '关于',
    'Services': '服务',
    'Gallery': '图库',
    'Videos': '视频',
    'Contact': '联系',
    'Get a quote': '获取报价',

    /* hero */
    'Consulate of Tanzania, Dhaka': '坦桑尼亚驻达卡领事馆',
    '(currently closed)': '（目前关闭）',
    'Visa support, tour packages and investment advice for people and businesses in Bangladesh heading to Tanzania and across Africa.': '为前往坦桑尼亚及非洲各地的孟加拉国个人和企业提供签证支持、旅游套餐和投资咨询。',
    'Book a consultation': '预约咨询',
    'Know more': '了解更多',
    'Karibu! Welcome to': 'Karibu！欢迎来到',
    'Tanzania Desk, Dhaka': '坦桑尼亚服务台，达卡',
    'Tanzania visa': '坦桑尼亚签证',
    'Documents & guidance': '材料与指导',
    'Our services': '我们的服务',
    'Consultancy': '咨询',
    'Tanzania Visa': '坦桑尼亚签证',
    'Africa Visas': '非洲签证',
    'Tour Packages': '旅游套餐',
    'Investment': '投资',
    'Education': '教育',
    'Engineering': '工程',
    'Destinations': '目的地',
    'From Dhaka': '从达卡出发',
    'Dar es Salaam': '达累斯萨拉姆',
    'Business': '商务',
    'Zanzibar': '桑给巴尔',
    'Tours': '旅游',
    'Bissau': '比绍',
    'Guinea-Bissau': '几内亚比绍',
    'Travel': '旅行',
    'Application support': '申请协助',
    'Need help with a visa?': '需要签证帮助？',
    'Call 01713-202221': '致电 01713-202221',

    /* experience strip */
    'Experience with': '合作经历',
    'United Nations': '联合国',
    'BRAC': 'BRAC',
    'TK Group': 'TK 集团',
    'Govt. of Tanzania': '坦桑尼亚政府',

    /* about mosaic */
    '27': '27',
    'Age he joined the UN ILO/UNDP project': '加入联合国 ILO/UNDP 项目时的年龄',
    'Engineer, Project Manager and bridge between Bangladesh and Africa': '工程师、项目经理，孟加拉国与非洲之间的桥梁',
    '3 months': '3 个月',
    'to restart a water project stalled for two years': '重启一个停滞两年的供水项目',
    'To restart a water project stalled for two years': '重启一个停滞两年的供水项目',

    /* services */
    'Practical help for travellers, students, entrepreneurs and institutions going to Tanzania and the rest of Africa': '为前往坦桑尼亚及非洲其他国家的旅行者、学生、企业家和机构提供实用帮助',
    'Tanzania Visa Support': '坦桑尼亚签证支持',
    'Help with choosing the right visa, preparing documents and applying for travel, business or work.': '协助选择合适的签证、准备材料，并办理旅游、商务或工作签证申请。',
    "Africa's Other Country Visa Support": '非洲其他国家签证支持',
    'Visa guidance and application help for other countries in Africa.': '非洲其他国家的签证指导与申请协助。',
    'Africa Tourism Package': '非洲旅游套餐',
    'Coat of arms of Tanzania': '坦桑尼亚国徽',
    'Tanzania Visa support': '坦桑尼亚签证支持',
    'Africa’s other country Visa Support': '非洲其他国家签证支持',
    'Tour packages for Tanzania and other African countries, planned around your dates and budget.': '根据您的日期和预算定制的坦桑尼亚及其他非洲国家旅游套餐。',
    'Africa Investment & Business Support': '非洲投资与商务支持',
    'Introductions, market information and practical help for businesses moving into Africa.': '为进入非洲市场的企业提供对接引荐、市场信息和实用帮助。',
    'Advice for companies, institutions and development projects in Bangladesh and Africa': '为孟加拉国和非洲的企业、机构及发展项目提供咨询',
    'Digital Skills & Artificial Intelligence (AI) Development': '数字技能与人工智能（AI）发展',
    'African Development Consultancy': '非洲发展咨询',
    'Human Resources Development': '人力资源开发',
    'Education & Visa Services': '教育与签证服务',
    'Finance Consultancy': '财务咨询',
    'Engineering & Industrial Consultancy': '工程与工业咨询',

    /* bio */
    'United Nations · Tanzania': '联合国 · 坦桑尼亚',
    'Picture taken when he started working with the United Nations in Tanzania': '他开始在坦桑尼亚为联合国工作时拍摄的照片',
    'Archive photo · joined the ILO/UNDP programme at 27': '档案照片 · 27 岁加入 ILO/UNDP 项目',
    'Age 27': '27 岁',
    'Joins UN ILO/UNDP development programme': '加入联合国 ILO/UNDP 发展项目',
    'Engineer': '工程师',
    'Rural Water Supply Project; later Roads & Highways': '农村供水项目；后负责道路与公路',
    'Project Manager': '项目经理',
    'Regional roads, water supply and bridge projects': '区域道路、供水和桥梁项目',
    'Headquarters role, then returns to Bangladesh': '任职总部，之后回到孟加拉国',
    'Partnerships': '合作伙伴关系',
    'Introduces TK Group, BRAC and others to Africa': '将 TK 集团、BRAC 等机构引入非洲',

    /* journey */
    'This picture was taken when he started working with the United Nations in Tanzania.': '这张照片拍摄于他开始在坦桑尼亚为联合国工作之时。',
    "He joined the UN's ILO/UNDP development programme at just 27, first as an engineer on the Rural Water Supply Project, and went on to manage road, water supply and bridge projects before working at the headquarters in Dar es Salaam.": '他年仅 27 岁便加入联合国 ILO/UNDP 发展项目，最初担任农村供水项目的工程师，随后负责管理道路、供水和桥梁项目，之后在达累斯萨拉姆总部工作。',
    'Age when he joined the UN ILO/UNDP programme': '加入联合国 ILO/UNDP 项目时的年龄',

    /* why africa */
    '54 countries': '54个国家',
    'One continent of fast-growing markets for trade, travel and work.': '一个在贸易、旅行和工作方面快速增长的大陆市场。',
    '1.4 billion people': '14亿人口',
    'A young population and a growing middle class looking for goods and services.': '年轻的人口和不断壮大的中产阶级，对商品和服务需求旺盛。',
    'One single market': '统一大市场',
    'The African Continental Free Trade Area links the continent into one trading bloc.': '非洲大陆自由贸易区将整个大陆连接成一个贸易区。',
    'Gateway port': '门户港口',
    'Dar es Salaam serves Tanzania and its landlocked neighbours in East and Central Africa.': '达累斯萨拉姆港服务于坦桑尼亚及其东非和中非的内陆邻国。',
    'Africa': '非洲',
    'Discover the vibrant cities of Africa, where new ports, roads and business districts are opening doors for Bangladesh': '探索充满活力的非洲城市——新的港口、道路和商业区正在为孟加拉国打开机遇之门',

    /* gallery */
    'Travel in Tanzania and West Africa, and meetings with entrepreneurs in Bangladesh': '坦桑尼亚与西非之旅，以及在孟加拉国与企业家的会面',
    'Show all photos': '查看全部照片',
    'Tanzania, Africa Travel Gallery': '坦桑尼亚·非洲旅行图集',
    'Travel photos from Tanzania and Zanzibar.': '坦桑尼亚和桑给巴尔的旅行照片。',
    'Bogura Eco Industrial Park meeting': '博格拉生态工业园会议',
    'Guinea-Bissau & Senegal Travel Album': '几内亚比绍与塞内加尔旅行相册',
    'A journey through Guinea-Bissau and Senegal in West Africa.': '穿越西非几内亚比绍和塞内加尔的旅程。',

    /* stories */
    'Videos about life, business and travel across the continent': '关于非洲大陆生活、商业和旅行的视频',
    "A Bangladeshi entrepreneur's journey to success in Malawi.": '一位孟加拉国企业家在马拉维的成功之路。',
    'Watch video': '观看视频',
    'Watch & read': '观看与阅读',
    "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania.": '在坦桑尼亚攀登非洲最高峰乞力马扎罗山。',
    "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania (in Bangla).": '在坦桑尼亚攀登非洲最高峰乞力马扎罗山（孟加拉语）。',
    'More videos and updates every week on our Facebook page.': '每周在我们的 Facebook 主页上发布更多视频和动态。',
    'Follow us on Facebook': '在 Facebook 上关注我们',
    'Featured': '特别推荐',
    'Bangladesh': '孟加拉国',
    'Rafiq Khan CIP': 'Rafiq Khan（CIP）',
    'Vice President, NRB World · President, AVS Group USA, Inc. · Managing Director, AVS Real Estate': 'NRB World 副主席 · AVS Group USA, Inc. 总裁 · AVS Real Estate 董事总经理',

    /* contact */
    'Get in touch': '联系我们',
    'Call, email or visit the Dhaka office. Tell us where you want to go and what you need.': '欢迎来电、发邮件或前往达卡办公室。告诉我们您想去哪里、需要什么帮助。',
    '56 Siddheswari Road, Dhaka, Bangladesh': '孟加拉国达卡 Siddheswari 路 56 号',
    'Send an enquiry': '发送咨询',
    'Fill in the form and it will open as an email to us, ready to send.': '填写表格后，将生成一封可直接发送给我们的电子邮件。',
    'Your name': '您的姓名',
    'Phone': '电话',
    'Email': '电子邮件',
    'What do you need help with?': '您需要哪方面的帮助？',
    'Visa for another African country': '其他非洲国家签证',
    'Africa tour package': '非洲旅游套餐',
    'Investment & business support': '投资与商务支持',
    'Consultancy for an organisation': '机构咨询',
    'Education & study abroad': '教育与留学',
    'Request a quote': '索取报价',
    'Something else': '其他',
    'Message': '留言',
    'Send enquiry': '发送咨询',
    'Please add your name, a valid email address and a short message.': '请填写您的姓名、有效的电子邮件地址和简短留言。',
    'Your email app should open with the message ready. If it does not, email raf55555@gmail.com directly.': '您的邮件应用将打开并预填好邮件。如未打开，请直接发送邮件至 raf55555@gmail.com。',

    /* footer */
    'GO AFRICA. Your trusted partner to assist in Africa travel and investment.': 'GO AFRICA。您在非洲旅行与投资方面值得信赖的伙伴。',
    'Subscribe to our newsletter': '订阅我们的简讯',
    'Email address': '电子邮件地址',
    'News about visas, tours and investment in Africa. No spam.': '非洲签证、旅游和投资资讯。绝无垃圾邮件。',
    'Please enter a valid email address.': '请输入有效的电子邮件地址。',
    'Thank you. Your email app will open to confirm the subscription.': '谢谢！您的邮件应用将打开以确认订阅。',
    'Useful Links': '常用链接',
    'Our Journey': '我们的历程',
    'Our Services': '我们的服务',
    'Tanzania visa support': '坦桑尼亚签证支持',
    'Other African visas': '其他非洲国家签证',
    'Africa tourism package': '非洲旅游套餐',
    'Investment & business': '投资与商务',
    'Digital Skills & AI Development': '数字技能与 AI 发展',
    'African Development': '非洲发展',
    'Human Resources': '人力资源',
    'Education & Visa': '教育与签证',
    'Finance': '财务',
    'Engineering & Industrial': '工程与工业',
    'Need Help?': '需要帮助？',
    'Our Office': '我们的办公室',
    '56 Siddheswari Road,': 'Siddheswari 路 56 号，',
    'Dhaka, Bangladesh': '孟加拉国达卡',
    'Open in Maps →': '在地图中打开 →',
    'Email Us': '给我们发邮件',
    'Tanzania: The Gateway to Africa. All Rights Reserved.': '坦桑尼亚：通往非洲的门户。版权所有。',
    'Back to top': '返回顶部',
    'Need help?': '需要帮助？',

    /* labels for screen readers and image descriptions */
    'Tanzania: The Gateway to Africa — home': '坦桑尼亚：通往非洲的门户 — 首页',
    'Main': '主菜单',
    'Open menu': '打开菜单',
    'Close menu': '关闭菜单',
    'Experience': '经历',
    'Play video: interview with Dr. Eng. Rafiqul Islam': '播放视频：Rafiqul Islam 工程博士访谈',
    'Dr. Eng. Rafiqul Islam with colleagues on the ferry, Dar es Salaam': 'Rafiqul Islam 工程博士与同事在达累斯萨拉姆的渡轮上',
    'Aerial view of the Dar es Salaam coastline': '达累斯萨拉姆海岸线鸟瞰',
    'Stone Town, Zanzibar': '桑给巴尔石头城',
    'Dr. Eng. Rafiqul Islam': 'Rafiqul Islam 工程博士',
    'Dr. Eng. Rafiqul Islam in Dar es Salaam harbour': 'Rafiqul Islam 工程博士在达累斯萨拉姆港',
    'Flag of Tanzania': '坦桑尼亚国旗',
    'Flag of Bangladesh': '孟加拉国国旗',
    'Dr. Eng. Rafiqul Islam on Facebook': 'Rafiqul Islam 工程博士的 Facebook',
    'Young Rafiqul Islam, around the time he joined the United Nations in Tanzania': '年轻时的 Rafiqul Islam，约在他于坦桑尼亚加入联合国之时',
    "Rafiqul Islam's portrait from when he started working with the United Nations in Tanzania, over a map of Africa made of national flags": 'Rafiqul Islam 在坦桑尼亚开始为联合国工作时的肖像，背景是由各国国旗组成的非洲地图',
    'African cities': '非洲城市',
    'Sea bridge leading to the Dar es Salaam skyline at dusk': '黄昏时通往达累斯萨拉姆天际线的跨海大桥',
    'Aerial view of the Dar es Salaam harbour front': '达累斯萨拉姆港口区鸟瞰',
    'Aerial view of a wide city avenue': '城市宽阔大道鸟瞰',
    'A highway and a modern glass tower in an African city': '非洲城市中的公路与现代玻璃大楼',
    'Office towers lit up at night': '夜间灯火通明的办公大楼',
    'High-rise towers in central Dar es Salaam': '达累斯萨拉姆市中心的高楼',
    'Choose slide': '选择幻灯片',
    'Previous slide': '上一张',
    'Next slide': '下一张',
    'Photo albums': '相册',
    'Map: 56 Siddheswari Road, Dhaka': '地图：达卡 Siddheswari 路 56 号',
    'Where would you like to go, when, and how can we help?': '您想去哪里、何时出发，我们能如何帮助您？',
    'Your email address': '您的电子邮件地址',
    'Subscribe': '订阅',
    'Facebook': 'Facebook',
    'Footer': '页脚',
    'Need help? Call 01713-202221': '需要帮助？致电 01713-202221',
    'Close': '关闭',
    'Photo viewer': '照片查看器',
    'Previous photo': '上一张照片',
    'Next photo': '下一张照片',

    /* the page's Bangla parts (keyed by their English translation) */
    'Interview · Honesty, ethics and a stand against corruption': '访谈 · 诚信、道德与反腐立场',
    'Practical digital skills, awareness of AI technology and professional development for individuals and organisations.': '为个人和机构提供实用数字技能、AI 技术认知及职业能力提升。',
    'Advice and support for African development projects, Bangladesh–Africa partnerships, investment and sustainable development initiatives.': '为非洲发展项目、孟加拉国—非洲合作、投资及可持续发展倡议提供咨询与支持。',
    'Advice on human resource development, skills building, workforce development and institutional capacity.': '在人力资源开发、技能提升、劳动力发展和机构能力建设方面提供咨询。',
    'Information and advice on international study opportunities, choosing an institution, and education and visa requirements.': '提供国际留学机会、院校选择以及教育和签证要求方面的信息与咨询。',
    'Financial planning, investment appraisal and financial advice for business and development projects.': '为商业和发展项目提供财务规划、投资评估和财务咨询。',
    'Advice on planning, appraisal, development strategy and implementation for development and commercial projects.': '为发展和商业项目提供规划、评估、发展战略及实施方面的咨询。',
    "Not only to see Africa as a continent of potential, but to put that potential to work: improving people's lives, creating jobs and opening new horizons for international economic cooperation.": '不只是把非洲视为充满潜力的大陆，更要让这份潜力发挥作用：改善人们的生活、创造就业，并开拓国际经济合作的新天地。',
    'Honorary Ambassador (former), United Republic of Tanzania': '坦桑尼亚联合共和国名誉大使（前任）',
    'Honorary Ambassador (former), Government of the United Republic of Tanzania': '坦桑尼亚联合共和国政府名誉大使（前任）',
    'Experience in international development and Africa': '国际发展与非洲事务经验',
    "Dr. Eng. Rafiqul Islam joined the United Nations' ILO/UNDP development programme at just 27. From the very start of his career he showed skill, leadership and dedication.": 'Rafiqul Islam 工程博士年仅 27 岁便加入联合国 ILO/UNDP 发展项目。从职业生涯之初，他就展现出过人的能力、领导力和敬业精神。',
    'He first served as an engineer on the Rural Water Supply Project. A project that had made almost no progress for two years was up and running within just three months under his management. In recognition of his work, the UN gave him charge of Roads & Highways projects in other districts.': '他最初担任农村供水项目的工程师。一个两年来几乎毫无进展的项目，在他的管理下仅用三个月便投入运行。为表彰他的工作，联合国委托他负责其他地区的道路与公路项目。',
    'He later took charge of development projects across a large region, leading experts from France, Norway and other countries. As Project Manager he was responsible for road construction, water supply and bridge projects. He later also worked at the headquarters in Dar es Salaam.': '此后，他负责一个大区域的发展项目，领导来自法国、挪威等国的专家。作为项目经理，他负责道路建设、供水和桥梁项目，之后还在达累斯萨拉姆总部任职。',
    'To put his experience and drive to use on a larger scale, he left the post and returned to Bangladesh. His work and relationships with the Government of Tanzania allowed him to become an important bridge between Bangladesh and Africa.': '为了在更大范围内发挥自己的经验与抱负，他辞去职务回到孟加拉国。他与坦桑尼亚政府的合作与关系，使他成为孟加拉国与非洲之间的重要桥梁。',
    "He has introduced business people, entrepreneurs and organisations from Bangladesh and other countries to Africa's potential, encouraging them to pursue investment, business and employment opportunities. Notable among them are TK Group and BRAC Bangladesh. His support in establishing and expanding BRAC's work in Tanzania is a significant part of his experience in Africa.": '他向来自孟加拉国及其他国家的商人、企业家和机构介绍非洲的潜力，鼓励他们把握投资、商业和就业机会，其中包括 TK 集团和孟加拉国 BRAC。他协助 BRAC 在坦桑尼亚建立并扩展业务，是他非洲经历中的重要一页。',
    "A Bangladeshi entrepreneur's story in Africa": '一位孟加拉国企业家的非洲故事',
    'Kigali, Rwanda — a unique city in the heart of Africa': '卢旺达基加利——非洲心脏地带的独特城市',
    "With its green hills, planned growth and modern infrastructure, Kigali is one of Africa's fastest-developing cities.": '基加利群山环绕、规划有序、基础设施现代，是非洲发展最快的城市之一。',
    'Conquering Kilimanjaro — in Bangla': '征服乞力马扎罗——孟加拉语',
    'Honesty, ethics and a stand against corruption': '诚信、道德与反腐立场',
    "Kigali, the capital of Rwanda in east-central Africa, is the heart of the country's political, economic and cultural life. With its green hills, planned growth, clean streets and modern infrastructure, it has become one of Africa's best-known and fastest-developing cities.": '基加利是位于非洲中东部的卢旺达首都，也是该国政治、经济和文化生活的中心。凭借青翠的山丘、有序的规划、整洁的街道和现代化的基础设施，它已成为非洲最知名、发展最快的城市之一。',
    "This vlog shows Kigali's setting, city life, streets, architecture, the daily life of local people, and the city's overall beauty and character.": '这部视频日志展示了基加利的环境、城市生活、街道、建筑、当地人的日常生活，以及这座城市的整体美感与特色。',
    "Kigali's history carries the memory of Rwanda's terrible genocide of 1994. The country's journey of rebuilding, reconciliation and development since that dark time is talked about around the world, and many of the city's buildings and memorials bear witness to it.": '基加利的历史承载着 1994 年卢旺达种族大屠杀的惨痛记忆。自那段黑暗岁月以来，这个国家的重建、和解与发展之路举世瞩目，城中许多建筑和纪念地都见证了这段历史。',
    'Today Kigali is a leading example of urban development in Africa, known for its cleanliness, environmental care, city management and technology-led growth.': '如今，基加利以整洁、环保、城市管理和科技驱动的发展而闻名，是非洲城市发展的典范。',
    'This travel film is a chance to know Kigali not just as a city, but as a unique picture of history, culture, potential and change.': '通过这部旅行影片，您将认识的不只是一座城市，更是一幅融合历史、文化、潜力与变革的独特画卷。',
    'In this interview, Dr. Eng. Rafiqul Islam draws on his personal and working life to talk about honesty, ethics and his firm stand against corruption.': '在这次访谈中，Rafiqul Islam 工程博士结合个人和职业经历，讲述了诚信、道德以及他坚定的反腐立场。',
    'He explains that although he faced unethical offers and opportunities at different points in his career, he never compromised his principles for personal interest or financial gain. Behind this stand are his family upbringing, his values and a lifelong practice of honesty.': '他表示，尽管职业生涯中曾多次面对不道德的提议和机会，但他从未为个人利益或金钱而放弃原则。这份坚守源于他的家庭教养、价值观和一生对诚信的践行。',
    'In his view, honesty is not only a personal virtue; it is a family and social duty that must be passed on and practised from one generation to the next. True success lies not just in what we achieve, but in keeping our ethics and ideals intact along the way.': '在他看来，诚信不仅是个人美德，更是一种家庭和社会责任，需要代代相传、身体力行。真正的成功不只在于取得了什么，更在于在追求的过程中始终坚守道德与理想。',
    "Dr. Eng. Rafiqul Islam's meeting with entrepreneurs from Africa at Bogura Eco Industrial Park.": 'Rafiqul Islam 工程博士在博格拉生态工业园与非洲企业家会谈。',
    'Read more': '阅读更多',
    'Show less': '收起'
  };

  var HTML_ZH = {
    "vg-about-title": "值得信赖的<span>签证与旅行服务</span>",
    "visa-title": "签证<span>类型</span>",
    "reviews-title": "客户<span>评价</span>",
    // ---- business section titles ----
    "steps-title": "服务<span>流程</span>",
    "invest-title": "投资<span>坦桑尼亚</span>",
    "pkg-title": "旅游<span>套餐</span>",
    "choose-title": "为什么<span>选择我们</span>",
    "faq-title": "常见<span>问题</span>",
    "who-title": "您在<span>非洲</span>的合作伙伴",
    'hero-title': '签证、旅行、商务 —<br>您通往非洲的门户',
    'statement': '坦桑尼亚：通往非洲的门户，凭借在坦桑尼亚数十年的<span>实地经验</span>，帮助孟加拉国的个人和企业前往非洲<span>旅行、求学和投资</span>。',
    'services-title': '我们的<span>服务</span>',
    'consult-title': '面向<span>机构</span>的咨询',
    'journey-title': '<span>旅程</span>的起点',
    'why-title': '为什么选择<span>非洲？</span>',
    'gallery-title': '照片<span>图库</span>',
    'stories-title': '来自<span>非洲</span>的故事',
    'contact-title': '和我们聊聊<span>您的计划</span>'
  };

  var ZH_PATTERNS = [
    [/^(.+), photo (\d+)$/, function (m) { return (zhOf(m[1]) || m[1]) + '，照片 ' + m[2]; }],
    [/^Show all (\d+) photos$/, function (m) { return '查看全部 ' + m[1] + ' 张照片'; }],
    [/^Open photo (\d+) of (\d+)$/, function (m) { return '打开第 ' + m[1] + ' 张照片（共 ' + m[2] + ' 张）'; }],
    [/^Show slide (\d+)$/, function (m) { return '第 ' + m[1] + ' 张幻灯片'; }],
    [/^(.+) — (\d+) \/ (\d+)$/, function (m) { return (zhOf(m[1]) || m[1]) + ' — ' + m[2] + ' / ' + m[3]; }]
  ];
  function zhOf(key) { return ZH[key] || (EN[key] && ZH[EN[key]]) || null; }

  /* ---------- Text built by the page's script (counts etc.) ---------- */
  var DIGITS = '০১২৩৪৫৬৭৮৯';
  function bnNum(s) { return String(s).replace(/\d/g, function (d) { return DIGITS[d]; }); }
  var PATTERNS = [
    [/^\d+$/, function (m) { return bnNum(m[0]); }],
    [/^(.+), photo (\d+)$/, function (m) { return (BN[m[1]] || m[1]) + ', ছবি ' + bnNum(m[2]); }],
    [/^(\d+) \/ (\d+)$/, function (m) { return bnNum(m[1]) + ' / ' + bnNum(m[2]); }],
    [/^Show all (\d+) photos$/, function (m) { return 'সব ছবি দেখুন'; }],   // count is on the album tab already
    [/^Open photo (\d+) of (\d+)$/, function (m) { return 'ছবি ' + bnNum(m[1]) + ' / ' + bnNum(m[2]); }],
    [/^Show slide (\d+)$/, function (m) { return 'স্লাইড ' + bnNum(m[1]); }],
    [/^(.+) — (\d+) \/ (\d+)$/, function (m) { return (BN[m[1]] || m[1]) + ' — ' + bnNum(m[2]) + ' / ' + bnNum(m[3]); }]
  ];

  function translate(text, lang) {
    var key = text.replace(/\s+/g, ' ').trim();
    if (!key) return null;
    if (lang === 'en') return EN[key] || null;
    if (lang === 'zh') {
      var z = zhOf(key);
      if (z) return z;
      for (var j = 0; j < ZH_PATTERNS.length; j++) {
        var mz = key.match(ZH_PATTERNS[j][0]);
        if (mz) return ZH_PATTERNS[j][1](mz);
      }
      return null;
    }
    if (BN[key]) return BN[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = key.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  /* ---------- Applying it to the page ---------- */
  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  var textOrig = new WeakMap();   // text node -> original text
  var textDone = new WeakMap();   // text node -> text we wrote
  var attrOrig = new WeakMap();   // element -> {attr: original}
  var current = 'en';
  var busy = false;

  function skip(el) {
    return !el || el.closest('script, style, template, [data-i18n], [data-i18n-skip]');
  }

  function doText(node) {
    if (skip(node.parentElement)) return;
    var now = node.nodeValue;
    if (!textOrig.has(node) || textDone.get(node) !== now) textOrig.set(node, now);
    var orig = textOrig.get(node);
    var t = translate(orig, current);
    var out = t ? orig.match(/^\s*/)[0] + t + orig.match(/\s*$/)[0] : orig;
    if (out !== now) node.nodeValue = out;
    textDone.set(node, out);
  }

  function doAttrs(el) {
    if (el.closest('[data-i18n-skip]')) return;
    var store = attrOrig.get(el) || {};
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var now = el.getAttribute(a);
      if (!(a in store) || store['_' + a] !== now) store[a] = now;
      var t = translate(store[a], current);
      var out = t || store[a];
      if (out !== now) el.setAttribute(a, out);
      store['_' + a] = out;
    });
    attrOrig.set(el, store);
    if (el.hasAttribute('lang') && el !== document.documentElement) {
      if (!el.hasAttribute('data-lang-orig')) el.setAttribute('data-lang-orig', el.getAttribute('lang'));
      if (el.getAttribute('lang') !== current) el.setAttribute('lang', current);
    }
    if (el.hasAttribute('data-i18n')) {
      if (el.__i18nOrig == null) el.__i18nOrig = el.innerHTML;
      if (el.__i18nLang !== current) {
        var html = (current === 'bn' ? HTML : current === 'zh' ? HTML_ZH : {})[el.getAttribute('data-i18n')];
        el.innerHTML = html || el.__i18nOrig;
        el.__i18nLang = current;
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.matches('script, style, template')) return;
    doAttrs(root);
    var els = root.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) if (!els[i].closest('template')) doAttrs(els[i]);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = tw.nextNode())) doText(n);
  }

  function apply(lang) {
    current = lang;
    busy = true;
    document.documentElement.lang = lang;
    walk(document.body);
    if (!document.__titleOrig) document.__titleOrig = document.title;
    document.title = translate(document.__titleOrig, lang) || document.__titleOrig;
    updateToggle();
    mo.takeRecords();
    busy = false;
  }

  /* Keep translating text the page adds later (gallery, video pop-ups, messages). */
  var mo = new MutationObserver(function (list) {
    if (busy) return;
    busy = true;
    list.forEach(function (m) {
      if (m.type === 'childList') {
        m.addedNodes.forEach(walk);
        if (m.target.nodeType === 1 && m.target.hasAttribute('lang')) doAttrs(m.target);
      } else if (m.type === 'characterData') {
        doText(m.target);
      } else if (m.type === 'attributes') {
        doAttrs(m.target);
      }
    });
    busy = false;
  });

  /* ---------- The language menu ---------- */
  var LANGS = {
    en: { long: 'English', short: 'EN', label: 'Language' },
    bn: { long: 'বাংলা', short: 'বাং', label: 'ভাষা' },
    zh: { long: '中文', short: '中', label: '语言' }
  };
  var switches = [];
  function updateToggle() {
    var L = LANGS[current];
    switches.forEach(function (w) {
      var b = w.querySelector('.lang-toggle');
      b.querySelector('.lt-long').textContent = L.long;
      b.querySelector('.lt-short').textContent = L.short;
      b.setAttribute('lang', current);
      b.setAttribute('aria-label', L.label + ': ' + L.long);
      w.querySelectorAll('[data-lang]').forEach(function (o) {
        o.setAttribute('aria-current', String(o.getAttribute('data-lang') === current));
      });
    });
  }
  function closeMenus(except) {
    switches.forEach(function (w) {
      if (w === except) return;
      w.querySelector('.lang-menu').hidden = true;
      w.querySelector('.lang-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  function init() {
    switches = Array.prototype.slice.call(document.querySelectorAll('[data-lang-switch]'));
    switches.forEach(function (w) {
      var b = w.querySelector('.lang-toggle');
      var menu = w.querySelector('.lang-menu');
      b.addEventListener('click', function () {
        var open = menu.hidden;
        closeMenus(w);
        menu.hidden = !open;
        b.setAttribute('aria-expanded', String(open));
        if (open) (menu.querySelector('[aria-current="true"]') || menu.querySelector('button')).focus();
      });
      menu.addEventListener('click', function (e) {
        var o = e.target.closest('[data-lang]');
        if (!o) return;
        apply(o.getAttribute('data-lang'));
        // remember only a language the visitor chose; everyone else starts in Bangla
        try { localStorage.setItem('site-lang-pick', o.getAttribute('data-lang')); localStorage.removeItem('site-lang'); } catch (err) {}
        closeMenus();
        if (e.detail === 0) b.focus();   // keyboard choice: return focus to the button
      });
      w.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !menu.hidden) { closeMenus(); b.focus(); }
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !menu.hidden) {
          var items = Array.prototype.slice.call(menu.querySelectorAll('button'));
          var i = items.indexOf(document.activeElement);
          items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus();
          e.preventDefault();
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-lang-switch]')) closeMenus();
    });
    var saved = null;
    try { saved = localStorage.getItem('site-lang-pick'); } catch (e) {}
    apply(LANGS[saved] ? saved : 'bn');   // Bangla is the default language
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat('lang') });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
