<?php
/**
 * Built-in content. Used as Customizer defaults, as the fallback when a content type is still empty,
 * and by the demo importer (Appearance → Tanzania Setup).
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

/** Text and image defaults for the Customizer (keys without the tg_ prefix). */
function tg_defaults() {
	static $d = null;
	if ( null !== $d ) {
		return $d;
	}
	$d = array(
		// Header & contact details.
		'brand_name'        => 'Tanzania',
		'brand_sub'         => 'The gateway to Africa',
		'phone'             => '01713-202221',
		'country_code'      => '88',
		'whatsapp'          => '8801713202221',
		'email'             => 'raf55555@gmail.com',
		'address'           => '56 Siddheswari Road, Dhaka, Bangladesh',
		'quote_label'       => 'Get a quote',
		'quote_link'        => 'contact?topic=quote',
		'show_lang'         => 1,
		'show_header_phone' => 1,

		// Social.
		'social_facebook'   => 'https://web.facebook.com/profile.php?id=61596997886287',
		'social_youtube'    => '',
		'social_linkedin'   => '',
		'social_instagram'  => '',
		'social_x'          => '',

		// Top strip & envoy band.
		'show_strip'        => 1,
		'show_envoy'        => 1,
		'envoy_portrait'    => 'rafiqul-islam-hero.webp',
		'envoy_kicker'      => 'Bangladesh <i aria-hidden="true">✦</i> Tanzania',
		'envoy_name'        => 'ড. ইঞ্জিঃ রফিকুল ইসলাম',
		'envoy_title'       => 'সম্মানীয় রাষ্ট্রদূত (প্রাক্তন), গণপ্রজাতন্ত্রী তানজানিয়া',
		'envoy_logo'        => 'coat-of-arms.png',
		'flag_left'         => 'bangladesh-flag.svg',
		'flag_left_alt'     => 'Flag of Bangladesh',
		'flag_right'        => 'tanzania-flag.gif',
		'flag_right_alt'    => 'Flag of Tanzania',

		// Hero.
		'hero_note'         => 'Consulate of Tanzania, Dhaka <span>(currently closed)</span>',
		'hero_title'        => 'Visa, Travel,<br>Business —<br><span class="nw">Your Gateway to Africa</span>',
		'hero_lead'         => 'Visa support, tour packages and investment advice for people and businesses in Bangladesh heading to Tanzania and across Africa.',
		'hero_btn1_label'   => 'Book a consultation',
		'hero_btn1_link'    => 'contact',
		'hero_btn2_label'   => 'Know more',
		'hero_btn2_link'    => 'services',
		'show_phones'       => 1,
		'ph_hello'          => 'Karibu! Welcome to',
		'ph_name'           => 'Tanzania Desk, Dhaka',
		'ph_card_title'     => 'Tanzania visa',
		'ph_card_text'      => 'Documents & guidance',
		'ph_tab1'           => 'Our services',
		'ph_tab2'           => 'Consultancy',
		'ph_tiles'          => "passport|Tanzania Visa\nglobe|Africa Visas\nmountain|Tour Packages\nchart|Investment\ngraduation|Education\nbuilding|Engineering",
		'ph_dest_title'     => 'Destinations',
		'ph_dest_sub'       => 'From Dhaka',
		'ph_dests'          => "Dar es Salaam|Tanzania|Business|city/pexels-droneafrica-15434536.jpg\nZanzibar|Tanzania|Tours|gallery/zanzibar-tour-2-sm.jpg\nBissau|Guinea-Bissau|Travel|gallery/img_20220501_182330_434-sm.jpg",
		'chip_a_title'      => 'Tanzania visa',
		'chip_a_text'       => 'Application support',
		'chip_b_title'      => 'Need help with a visa?',
		'chip_b_text'       => 'Call 01713-202221',

		// Trust strip.
		'trust_label'       => 'Experience with',

		// Why Africa.
		'why_title'         => 'Why <span>Africa?</span>',
		'why_intro'         => 'Discover the vibrant cities of Africa, where new ports, roads and business districts are opening doors for Bangladesh',

		// Statement & mosaic.
		'statement'         => 'Tanzania: The Gateway to Africa helps people and businesses in Bangladesh <span>travel, study and invest</span> in Africa, guided by decades of <span>work on the ground</span> in Tanzania.',
		'mosaic_1'          => 'gallery/zanzibar-tor-1.jpg',
		'mosaic_1_alt'      => 'Dr. Eng. Rafiqul Islam with colleagues on the ferry, Dar es Salaam',
		'stat_1_num'        => '27',
		'stat_1_text'       => 'Age he joined the UN ILO/UNDP project',
		'mosaic_note_img'   => 'rafiqul-islam-archive.jpg',
		'mosaic_note'       => 'Engineer, Project Manager and bridge between Bangladesh and Africa',
		'mosaic_2'          => 'city/pexels-droneafrica-15434536.jpg',
		'mosaic_2_alt'      => 'Aerial view of the Dar es Salaam coastline',
		'mosaic_3'          => 'gallery/dsc00143.jpg',
		'mosaic_3_alt'      => 'Stone Town, Zanzibar',
		'stat_2_num'        => '3 months',
		'stat_2_text'       => 'to restart a water project stalled for two years',

		// Services.
		'services_title'    => 'Our <span>Services</span>',
		'services_intro'    => 'Practical help for travellers, students, entrepreneurs and institutions going to Tanzania and the rest of Africa',
		'consult_title'     => 'Consultancy for <span>Organisations</span>',
		'consult_intro'     => 'Advice for companies, institutions and development projects in Bangladesh and Africa',

		// Quote.
		'quote_text'        => 'আফ্রিকাকে শুধু সম্ভাবনার মহাদেশ হিসেবে দেখা নয়; বরং সেই সম্ভাবনাকে কাজে লাগিয়ে মানুষের জীবনমান উন্নয়ন, কর্মসংস্থান এবং আন্তর্জাতিক অর্থনৈতিক সহযোগিতার নতুন দিগন্ত সৃষ্টি করা।',
		'quote_name'        => 'ড. ইঞ্জিঃ রফিকুল ইসলাম',
		'quote_role'        => 'সম্মানীয় রাষ্ট্রদূত (প্রাক্তন), গণপ্রজাতন্ত্রী তানজানিয়া সরকার',
		'quote_photo'       => 'rafiqul-islam.png',
		'quote_flag'        => 'tanzania-flag.gif',

		// Biography.
		'bio_tag'           => 'About',
		'bio_name'          => 'ড. ইঞ্জিঃ রফিকুল ইসলাম',
		'bio_sub'           => 'আন্তর্জাতিক উন্নয়ন ও আফ্রিকা বিষয়ক অভিজ্ঞতা',
		'bio_photo'         => 'rafiqul-islam-archive.jpg',
		'bio_photo_link'    => 'https://web.facebook.com/profile.php?id=61596997886287',
		'bio_kicker'        => 'United Nations · Tanzania',
		'bio_caption'       => 'Picture taken when he started working with the United Nations in Tanzania',
		'bio_caption_small' => 'Archive photo · joined the ILO/UNDP programme at 27',
		'bio_text'          => "ড. ইঞ্জিঃ রফিকুল ইসলাম মাত্র ২৭ বছর বয়সে জাতিসংঘের ILO/UNDP উন্নয়ন প্রকল্পে যোগদান করেন। কর্মজীবনের শুরুতেই তিনি তাঁর দক্ষতা, নেতৃত্বগুণ ও কর্মনিষ্ঠার পরিচয় দেন।\n\nপ্রথমে তিনি রুরাল ওয়াটার সাপ্লাই প্রজেক্টের প্রকৌশলী হিসেবে দায়িত্ব পালন করেন। দীর্ঘ দুই বছর ধরে কার্যত অগ্রসর না হওয়া প্রকল্পটি তাঁর দক্ষ ব্যবস্থাপনায় মাত্র তিন মাসের মধ্যে চালু হয়। তাঁর কাজের স্বীকৃতিস্বরূপ জাতিসংঘ তাঁকে অন্যান্য জেলার Roads & Highways প্রকল্পের দায়িত্ব প্রদান করে।\n\nপরবর্তীকালে তিনি একটি বৃহৎ অঞ্চলের উন্নয়ন প্রকল্পের দায়িত্ব গ্রহণ করেন। তাঁর নেতৃত্বে ফ্রান্স, নরওয়েসহ বিভিন্ন দেশের বিশেষজ্ঞরা কাজ করেন। তিনি Project Manager হিসেবে সড়ক নির্মাণ, পানি সরবরাহ এবং সেতু প্রকল্প বাস্তবায়নের দায়িত্ব পালন করেন। পরবর্তীকালে তিনি দার এস সালামের সদর দপ্তরেও কাজ করেন।\n\nনিজের অভিজ্ঞতা ও উদ্যোগকে বৃহত্তর পরিসরে কাজে লাগানোর লক্ষ্যে তিনি চাকরি থেকে অব্যাহতি নিয়ে বাংলাদেশে ফিরে আসেন। তানজানিয়া সরকারের সঙ্গে তাঁর কাজ ও সম্পর্কের অভিজ্ঞতা তাঁকে বাংলাদেশ ও আফ্রিকার মধ্যে একটি গুরুত্বপূর্ণ যোগাযোগ-সেতু হিসেবে ভূমিকা রাখার সুযোগ করে দেয়।\n\nতিনি বাংলাদেশসহ বিভিন্ন দেশের ব্যবসায়ী, উদ্যোক্তা ও প্রতিষ্ঠানকে আফ্রিকার সম্ভাবনার সঙ্গে পরিচয় করিয়ে দেন এবং বিনিয়োগ, ব্যবসা ও কর্মসংস্থানের সুযোগ আহ্বানে উৎসাহিত করেন। উল্লেখযোগ্য প্রতিষ্ঠানগুলোর মধ্যে রয়েছে টিকে গ্রুপ ও ব্র্যাক বাংলাদেশ। তানজানিয়ায় ব্র্যাকের কার্যক্রম প্রতিষ্ঠা ও সম্প্রসারণে তাঁর সহযোগিতার বিষয়টি তাঁর আফ্রিকাবিষয়ক অভিজ্ঞতার একটি উল্লেখযোগ্য দিক।",

		// Where the journey began.
		'journey_img'       => 'un-tanzania-africa-map.webp',
		'journey_img_alt'   => "Rafiqul Islam's portrait from when he started working with the United Nations in Tanzania, over a map of Africa made of national flags",
		'journey_kicker'    => 'United Nations · Tanzania',
		'journey_title'     => 'Where the <span>journey</span> began',
		'journey_lead'      => 'This picture was taken when he started working with the United Nations in Tanzania.',
		'journey_text'      => "He joined the UN's ILO/UNDP development programme at just 27, first as an engineer on the Rural Water Supply Project, and went on to manage road, water supply and bridge projects before working at the headquarters in Dar es Salaam.",
		'journey_facts'     => "27|Age when he joined the UN ILO/UNDP programme\n3 months|To restart a water project stalled for two years",

		// Gallery.
		'gallery_title'     => 'Photo <span>Gallery</span>',
		'gallery_intro'     => 'Travel in Tanzania and West Africa, and meetings with entrepreneurs in Bangladesh',
		'gallery_limit'     => 9,

		// Videos.
		'videos_title'      => 'Stories from <span>Africa</span>',
		'videos_intro'      => 'Videos about life, business and travel across the continent',
		'videos_follow'     => 'More videos and updates every week on our Facebook page.',
		'videos_follow_btn' => 'Follow us on Facebook',
		'videos_follow_url' => 'https://web.facebook.com/profile.php?id=61596997886287',
		'person_show'       => 1,
		'person_img'        => 'rafiq-khan.jpg',
		'person_tag'        => 'Featured',
		'person_name'       => 'Rafiq Khan CIP',
		'person_text'       => 'Vice President, NRB World · President, AVS Group USA, Inc. · Managing Director, AVS Real Estate',

		// Interview (big video).
		'interview_yt'      => 'SwMWsfy5WLE',
		'interview_caption' => 'সাক্ষাৎকার · সততা, নৈতিকতা ও দুর্নীতির বিরুদ্ধে অবস্থান',
		'interview_title'   => 'সততা, নৈতিকতা ও দুর্নীতির বিরুদ্ধে অবস্থান',
		'interview_text'    => "এই সাক্ষাৎকারে ড. ইঞ্জি. রফিকুল ইসলাম তাঁর ব্যক্তিগত ও কর্মজীবনের অভিজ্ঞতার আলোকে সততা, নৈতিকতা এবং দুর্নীতির বিরুদ্ধে নিজের দৃঢ় অবস্থানের কথা তুলে ধরেছেন।\n\nতিনি উল্লেখ করেছেন, কর্মজীবনে বিভিন্ন সময়ে অনৈতিক সুযোগ ও প্রস্তাবের সম্মুখীন হলেও ব্যক্তিগত স্বার্থ কিংবা আর্থিক লাভের জন্য কখনো নিজের নৈতিক আদর্শের সঙ্গে আপস করেননি। তাঁর এই অবস্থানের পেছনে রয়েছে পারিবারিক শিক্ষা, মূল্যবোধ ও সততার দীর্ঘদিনের চর্চা।\n\nতাঁর মতে, সততা কেবল ব্যক্তিগত গুণ নয়; এটি একটি পারিবারিক ও সামাজিক দায়িত্ব, যা প্রজন্ম থেকে প্রজন্মে ধারণ ও চর্চা করা প্রয়োজন। কারণ, প্রকৃত সাফল্য শুধু অর্জনে নয়, বরং সেই অর্জনের পথে নিজের নৈতিকতা ও আদর্শ অক্ষুণ্ণ রাখার মধ্যেই নিহিত।",

		// Contact.
		'contact_tag'       => 'Get in touch',
		'contact_title'     => 'Talk to us about <span>your plans</span>',
		'contact_text'      => 'Call, email or visit the Dhaka office. Tell us where you want to go and what you need.',
		'map_query'         => '56 Siddheswari Road, Dhaka, Bangladesh',
		'form_title'        => 'Send an enquiry',
		'form_text'         => 'Fill in the form and we will get back to you by email or phone.',
		'form_topics'       => "Tanzania visa\nVisa for another African country\nAfrica tour package\nInvestment & business support\nConsultancy for an organisation\nEducation & study abroad\nQuote request\nSomething else",
		'form_shortcode'    => '',
		'form_success'      => 'Thank you. Your enquiry has been sent and we will reply soon.',

		// Footer.
		'footer_go'         => 'GO AFRICA. Your trusted partner to assist in Africa travel and investment.',
		'newsletter_label'  => 'Subscribe to our newsletter',
		'newsletter_note'   => 'News about visas, tours and investment in Africa. No spam.',
		'copyright'         => '© {year} Tanzania: The Gateway to Africa. All Rights Reserved.',

		// Floating button.
		'fab_show'          => 1,
		'fab_label'         => 'Need help?',
		'fab_link'          => '',

		// Home page.
		'home_sections'     => 'trust,why,statement,services,quote,bio,journey,gallery,videos,interview,content,contact',
	);
	return $d;
}

/** Services. group: main (big cards) or consultancy (small cards). strip: label in the top strip (empty = not shown). */
function tg_default_services() {
	return array(
		array( 'Tanzania Visa Support', 'Help with choosing the right visa, preparing documents and applying for travel, business or work.', 'passport', 'main', 'Tanzania Visa support' ),
		array( "Africa's Other Country Visa Support", 'Visa guidance and application help for other countries in Africa.', 'globe', 'main', 'Africa’s other country Visa Support' ),
		array( 'Africa Tourism Package', 'Tour packages for Tanzania and other African countries, planned around your dates and budget.', 'mountain', 'main', 'Africa Tourism Package' ),
		array( 'Africa Investment & Business Support', 'Introductions, market information and practical help for businesses moving into Africa.', 'chart-up', 'main', 'Africa Investment & Business Support' ),
		array( 'Digital Skills & Artificial Intelligence (AI) Development', 'ব্যক্তি ও প্রতিষ্ঠানের জন্য ব্যবহারিক ডিজিটাল দক্ষতা, AI প্রযুক্তি সম্পর্কে সচেতনতা এবং পেশাগত সক্ষমতা উন্নয়ন।', 'screen', 'consultancy', '' ),
		array( 'African Development Consultancy', 'আফ্রিকান উন্নয়ন প্রকল্প, বাংলাদেশ-আফ্রিকা অংশীদারত্ব, বিনিয়োগ এবং টেকসই উন্নয়নমূলক উদ্যোগে পরামর্শ ও সহযোগিতা।', 'shield', 'consultancy', '' ),
		array( 'Human Resources Development', 'মানবসম্পদ উন্নয়ন, দক্ষতা বৃদ্ধি, কর্মশক্তি উন্নয়ন এবং প্রাতিষ্ঠানিক সক্ষমতা বৃদ্ধিতে পরামর্শ প্রদান।', 'people', 'consultancy', '' ),
		array( 'Education & Visa Services', 'আন্তর্জাতিক শিক্ষার সুযোগ, শিক্ষাপ্রতিষ্ঠান নির্বাচন এবং শিক্ষা ও ভিসা-সংক্রান্ত প্রয়োজনীয় তথ্য ও পরামর্শ প্রদান।', 'graduation', 'consultancy', '' ),
		array( 'Finance Consultancy', 'আর্থিক পরিকল্পনা, বিনিয়োগ মূল্যায়ন এবং ব্যবসায়িক ও উন্নয়নমূলক প্রকল্পের আর্থিক পরামর্শ প্রদান।', 'card', 'consultancy', '' ),
		array( 'Engineering & Industrial Consultancy', 'বিভিন্ন উন্নয়নমূলক ও বাণিজ্যিক প্রকল্পের পরিকল্পনা, প্রকল্প মূল্যায়ন, উন্নয়ন কৌশল এবং বাস্তবায়নসংক্রান্ত পরামর্শ প্রদান।', 'building', 'consultancy', '' ),
	);
}

/** "Experience with" names. */
function tg_default_partners() {
	return array( 'United Nations', 'ILO', 'UNDP', 'BRAC', 'TK Group', 'Govt. of Tanzania' );
}

/** Why Africa slides: image (theme path), caption/alt. */
function tg_default_slides() {
	return array(
		array( 'city/pexels-droneafrica-15434536.jpg', 'Aerial view of the Dar es Salaam coastline' ),
		array( 'city/pexels-droneafrica-18218728.jpg', 'Sea bridge leading to the Dar es Salaam skyline at dusk' ),
		array( 'city/pexels-droneafrica-15434535.jpg', 'Aerial view of the Dar es Salaam harbour front' ),
		array( 'city/pexels-droneafrica-30380875.jpg', 'Aerial view of a wide city avenue' ),
		array( 'city/pexels-droneafrica-18806089.jpg', 'A highway and a modern glass tower in an African city' ),
		array( 'city/pexels-keeganjchecks-2802903.jpg', 'Office towers lit up at night' ),
		array( 'city/pexels-amani-allan.jpg', 'High-rise towers in central Dar es Salaam' ),
	);
}

/** Biography timeline. */
function tg_default_milestones() {
	return array(
		array( 'Age 27', 'Joins UN ILO/UNDP development programme' ),
		array( 'Engineer', 'Rural Water Supply Project; later Roads & Highways' ),
		array( 'Project Manager', 'Regional roads, water supply and bridge projects' ),
		array( 'Dar es Salaam', 'Headquarters role, then returns to Bangladesh' ),
		array( 'Partnerships', 'Introduces TK Group, BRAC and others to Africa' ),
	);
}

/** Photo albums: photos are file names in assets/img/gallery (name.jpg large, name-sm.jpg thumbnail). */
function tg_default_albums() {
	return array(
		array(
			'title'  => 'Tanzania, Africa Travel Gallery',
			'desc'   => 'Travel photos from Tanzania and Zanzibar.',
			'photos' => array( 'zanzibar-tor-1', 'dsc00143', 'dsc00105', 'zanzibar-tour-2', 'dsc00130', 'dsc00134', 'dsc00140', 'dsc00171', 'dsc00200', 'zanziber-tour3' ),
		),
		array(
			'title'  => 'Bogura Eco Industrial Park meeting',
			'desc'   => 'বগুড়া ইকো ইন্ডাস্ট্রিয়াল পার্ক, আফ্রিকা এর উদ্যোক্তাদের সঙ্গে ডঃ ইঞ্জি. রফিকুল ইসলাম এর আলোচনা সভা।',
			'photos' => array( 'whatsapp-image-2026-11-28-at-3.49.14-pm', 'whatsapp-image-2026-11-28-at-3.49.25-pm', 'whatsapp-image-2026-11-28-at-3.49.25-pm-2', 'whatsapp-image-2026-11-28-at-3.49.25-pm-1' ),
		),
		array(
			'title'  => 'Guinea-Bissau & Senegal Travel Album',
			'desc'   => 'A journey through Guinea-Bissau and Senegal in West Africa.',
			'photos' => array(
				'img_20220501_182330_434', 'img_20220502_122143_958', 'img_20220502_125847_623', 'img_20220502_185616_700',
				'img_20220503_192017_273', 'img_20220502_200127_692', 'img_20220502_200149_339', 'img_20220502_200156_752',
				'img_20220502_191604_621', 'img_20220502_185440_824', 'img_20220502_184959_478', 'img_20220502_161010_332',
				'img_20220502_161001_156', 'img_20220502_160319_518', 'img_20220502_113018_155', 'img_20220501_183824_828',
				'img_20220501_182307_294', 'img_20220501_182322_462', 'img_20220501_061435_779', 'img_20220430_212530_045',
				'img_20220502_182227_423', 'img_20220502_182319_311',
			),
		),
	);
}

/** Video cards: title, card text, YouTube id, highlighted (green card), button label, full text for the pop-up. */
function tg_default_videos() {
	return array(
		array( 'আফ্রিকায় বাংলাদেশি উদ্যোক্তার গল্প', "A Bangladeshi entrepreneur's journey to success in Malawi.", 'HH-2LYpaZwU', 0, 'Watch video', "A Bangladeshi entrepreneur's journey to success in Malawi." ),
		array(
			'কিগালি, রুয়ান্ডা — আফ্রিকার হৃদয়ে এক অনন্য নগর',
			'পাহাড়ঘেরা প্রাকৃতিক সৌন্দর্য, পরিকল্পিত নগরায়ণ ও আধুনিক অবকাঠামোর সমন্বয়ে কিগালি আফ্রিকার অন্যতম বিকাশমান নগরী।',
			'Opt0om_9v50',
			1,
			'Watch & read',
			"আফ্রিকা মহাদেশের পূর্ব-মধ্যাঞ্চলে অবস্থিত রুয়ান্ডার রাজধানী কিগালি (Kigali) দেশটির রাজনৈতিক, অর্থনৈতিক ও সাংস্কৃতিক কর্মকাণ্ডের অন্যতম প্রধান কেন্দ্র। পাহাড়ঘেরা প্রাকৃতিক সৌন্দর্য, পরিকল্পিত নগরায়ণ, পরিচ্ছন্ন পরিবেশ এবং আধুনিক অবকাঠামোর সমন্বয়ে কিগালি আফ্রিকার অন্যতম পরিচিত ও বিকাশমান নগরী হিসেবে পরিচিতি অর্জন করেছে।\n\nএই ভ্লগে তুলে ধরা হয়েছে কিগালি শহরের নান্দনিক পরিবেশ, নগরজীবন, রাস্তাঘাট, স্থাপত্য, স্থানীয় মানুষের জীবনযাত্রা এবং শহরটির সামগ্রিক সৌন্দর্য ও বৈশিষ্ট্য।\n\nকিগালির ইতিহাসের সঙ্গে জড়িয়ে রয়েছে রুয়ান্ডার ১৯৯৪ সালের ভয়াবহ গণহত্যার স্মৃতি। সেই কঠিন অতীত অতিক্রম করে দেশটির পুনর্গঠন, সামাজিক পুনর্মিলন এবং উন্নয়নের যাত্রা আজ বিশ্বজুড়ে আলোচিত। শহরটির বিভিন্ন স্থাপনা ও স্মৃতিচিহ্ন সেই ইতিহাসের সাক্ষ্য বহন করে।\n\nবর্তমানে কিগালি পরিচ্ছন্নতা, পরিবেশ সচেতনতা, নগর ব্যবস্থাপনা এবং প্রযুক্তিনির্ভর উন্নয়নের মাধ্যমে আফ্রিকার নগর উন্নয়নের একটি উল্লেখযোগ্য উদাহরণ হয়ে উঠেছে।\n\nএই ভ্রমণচিত্রের মাধ্যমে কিগালিকে শুধু একটি শহর হিসেবে নয়, বরং ইতিহাস, সংস্কৃতি, সম্ভাবনা এবং পরিবর্তনের এক অনন্য প্রতিচ্ছবি হিসেবে জানার সুযোগ তৈরি হবে।",
		),
		array( 'কিলিমানজারো জয় — বাংলায়', "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania.", '3h3GeXA6i8U', 0, 'Watch video', "Climbing Mount Kilimanjaro, Africa's highest peak, in Tanzania (in Bangla)." ),
	);
}

/** Front-page section keys and their admin names. */
function tg_section_names() {
	return array(
		'trust'       => 'Experience strip',
		'why'         => 'Why Africa (city slider)',
		'statement'   => 'Statement + photo mosaic',
		'services'    => 'Services + consultancy',
		'quote'       => 'Quote',
		'bio'         => 'Biography + timeline',
		'journey'     => 'Where the journey began',
		'gallery'     => 'Photo gallery',
		'videos'      => 'Video stories',
		'interview'   => 'Interview (big video)',
		'contact'     => 'Contact + enquiry form',
		'content'     => 'The Home page\'s own editor content',
	);
}
