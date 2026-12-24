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
