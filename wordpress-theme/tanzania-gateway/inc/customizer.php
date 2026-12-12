<?php
/**
 * Appearance → Customize → Tanzania Theme: every text, picture, link and on/off switch of the sections.
 *
 * Field types: text, textarea, html (text that may hold <span>/<br>), image, check, url, number.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

function tg_customizer_fields() {
	$html_help  = 'Wrap words in &lt;span&gt;…&lt;/span&gt; to colour them; &lt;br&gt; breaks the line.';
	$lines_help = 'One item per line.';
	return array(
		'tg_header'    => array(
			'Header & contact details',
			array(
				array( 'brand_name', 'Site name next to the logo', 'text', 'Change the logo itself in Site Identity.' ),
				array( 'brand_sub', 'Line under the site name', 'text' ),
				array( 'phone', 'Phone number (as shown)', 'text' ),
				array( 'country_code', 'Dialling code added to local numbers', 'text', 'Bangladesh: 88 (01713-202221 becomes +8801713202221).' ),
				array( 'whatsapp', 'WhatsApp number (digits with country code)', 'text', 'Example: 8801713202221. Leave empty to hide WhatsApp.' ),
				array( 'email', 'Email address', 'text', 'Enquiries and newsletter sign-ups are sent here.' ),
				array( 'address', 'Office address', 'textarea' ),
				array( 'show_header_phone', 'Show phone number in the menu bar', 'check' ),
				array( 'quote_label', 'Menu bar button text', 'text', 'Leave empty to hide the button.' ),
				array( 'quote_link', 'Menu bar button link', 'text', 'A page slug such as contact?topic=quote, or a full URL.' ),
				array( 'show_lang', 'Show the language menu (English / বাংলা / 中文)', 'check' ),
			),
		),
		'tg_social'    => array(
			'Social media',
			array(
				array( 'social_facebook', 'Facebook URL', 'url' ),
				array( 'social_youtube', 'YouTube URL', 'url' ),
				array( 'social_linkedin', 'LinkedIn URL', 'url' ),
				array( 'social_instagram', 'Instagram URL', 'url' ),
				array( 'social_x', 'X (Twitter) URL', 'url' ),
			),
		),
		'tg_envoy'     => array(
			'Services strip & envoy band',
			array(
				array( 'show_strip', 'Show the services strip under the menu', 'check', 'The strip lists services that have a "Label in the top strip" (Tanzania Site → Services).' ),
				array( 'show_envoy', 'Show the envoy band', 'check' ),
				array( 'envoy_portrait', 'Portrait', 'image' ),
				array( 'envoy_kicker', 'Small line above the name (desktop)', 'html' ),
				array( 'envoy_name', 'Name', 'text' ),
				array( 'envoy_title', 'Title under the name', 'text' ),
				array( 'envoy_logo', 'Logo on the right of the name', 'image', 'Use the mission logo when you have it.' ),
				array( 'flag_left', 'Left flag', 'image' ),
				array( 'flag_left_alt', 'Left flag description', 'text' ),
				array( 'flag_right', 'Right flag', 'image' ),
				array( 'flag_right_alt', 'Right flag description', 'text' ),
			),
		),
		'tg_hero'      => array(
			'Hero (top of the home page)',
			array(
				array( 'hero_note', 'Small line above the title', 'html' ),
				array( 'hero_title', 'Title', 'html', $html_help ),
				array( 'hero_lead', 'Text under the title', 'textarea' ),
				array( 'hero_btn1_label', 'Main button text', 'text' ),
				array( 'hero_btn1_link', 'Main button link', 'text', 'Page slug (contact) or full URL.' ),
				array( 'hero_btn2_label', 'Second link text', 'text' ),
				array( 'hero_btn2_link', 'Second link', 'text' ),
				array( 'show_phones', 'Show the phone mock-up on the right', 'check' ),
				array( 'ph_hello', 'Phone: greeting', 'text' ),
				array( 'ph_name', 'Phone: name', 'text' ),
				array( 'ph_card_title', 'Phone: flag card title', 'text' ),
				array( 'ph_card_text', 'Phone: flag card text', 'text' ),
				array( 'ph_tab1', 'Phone: first tab', 'text' ),
				array( 'ph_tab2', 'Phone: second tab', 'text' ),
				array( 'ph_tiles', 'Phone: tiles', 'textarea', 'One per line: icon|label. Icons: ' . implode( ', ', array_keys( tg_icon_choices() ) ) . '.' ),
				array( 'ph_dest_title', 'Destinations card: title', 'text' ),
				array( 'ph_dest_sub', 'Destinations card: small text', 'text' ),
				array( 'ph_dests', 'Destinations', 'textarea', 'One per line: Place|Country|Tag|picture (theme path like city/name.jpg, or a full image URL from the Media Library).' ),
				array( 'chip_a_title', 'Green badge: title', 'text' ),
				array( 'chip_a_text', 'Green badge: text', 'text' ),
				array( 'chip_b_title', 'Phone badge: title', 'text' ),
				array( 'chip_b_text', 'Phone badge: text', 'text' ),
			),
		),
		'tg_home'      => array(
			'Home page sections',
			array(
				array( 'home_sections', 'Sections and their order', 'textarea', 'Comma-separated. Remove a name to hide that section, move it to change the order. Available: ' . implode( ', ', array_keys( tg_section_names() ) ) . '. "content" is whatever you write in the Home page editor.' ),
				array( 'trust_label', 'Experience strip: label', 'text', 'The names are in Tanzania Site → Experience Strip.' ),
				array( 'why_title', 'Why Africa: title', 'html', $html_help ),
				array( 'why_intro', 'Why Africa: intro', 'textarea', 'The photos are in Tanzania Site → City Slides.' ),
			),
		),
		'tg_statement' => array(
			'Statement & photo mosaic',
			array(
				array( 'statement', 'Statement', 'html', $html_help ),
				array( 'mosaic_1', 'Tall photo', 'image' ),
				array( 'mosaic_1_alt', 'Tall photo description', 'text' ),
				array( 'stat_1_num', 'Badge number', 'text' ),
				array( 'stat_1_text', 'Badge text', 'text' ),
				array( 'mosaic_note_img', 'Note avatar', 'image' ),
				array( 'mosaic_note', 'Note text', 'text' ),
				array( 'mosaic_2', 'Middle photo', 'image' ),
				array( 'mosaic_2_alt', 'Middle photo description', 'text' ),
				array( 'mosaic_3', 'Right photo', 'image' ),
				array( 'mosaic_3_alt', 'Right photo description', 'text' ),
				array( 'stat_2_num', 'Green box number', 'text' ),
				array( 'stat_2_text', 'Green box text', 'text' ),
			),
		),
		'tg_services'  => array(
			'Services',
			array(
				array( 'services_title', 'Title', 'html', $html_help . ' The cards are in Tanzania Site → Services.' ),
				array( 'services_intro', 'Intro', 'textarea' ),
				array( 'consult_title', 'Consultancy title', 'html' ),
				array( 'consult_intro', 'Consultancy intro', 'textarea' ),
			),
		),
		'tg_about'     => array(
			'Quote, biography & journey',
			array(
				array( 'quote_text', 'Quote', 'textarea' ),
				array( 'quote_name', 'Quote: name', 'text' ),
				array( 'quote_role', 'Quote: role', 'text' ),
				array( 'quote_photo', 'Quote: round photo', 'image' ),
				array( 'quote_flag', 'Quote: flag', 'image' ),
				array( 'bio_tag', 'Biography: tag', 'text' ),
				array( 'bio_name', 'Biography: name', 'text' ),
				array( 'bio_sub', 'Biography: subtitle', 'text' ),
				array( 'bio_photo', 'Biography: photo', 'image' ),
				array( 'bio_photo_link', 'Biography: photo link', 'url' ),
				array( 'bio_kicker', 'Biography: caption kicker', 'text' ),
				array( 'bio_caption', 'Biography: caption', 'text' ),
				array( 'bio_caption_small', 'Biography: small caption', 'text' ),
				array( 'bio_text', 'Biography: text', 'textarea', 'Leave an empty line between paragraphs. The timeline is in Tanzania Site → Timeline.' ),
				array( 'journey_img', 'Journey: picture', 'image' ),
				array( 'journey_img_alt', 'Journey: picture description', 'text' ),
				array( 'journey_kicker', 'Journey: kicker', 'text' ),
				array( 'journey_title', 'Journey: title', 'html', $html_help ),
				array( 'journey_lead', 'Journey: lead', 'textarea' ),
				array( 'journey_text', 'Journey: text', 'textarea' ),
				array( 'journey_facts', 'Journey: facts', 'textarea', 'One per line: big text|small text.' ),
			),
		),
		'tg_media'     => array(
			'Gallery & videos',
			array(
				array( 'gallery_title', 'Gallery: title', 'html', 'Albums are in Tanzania Site → Photo Albums.' ),
				array( 'gallery_intro', 'Gallery: intro', 'textarea' ),
				array( 'gallery_limit', 'Gallery: photos shown before "Show all"', 'number' ),
				array( 'videos_title', 'Videos: title', 'html', 'Video cards are in Tanzania Site → Videos.' ),
				array( 'videos_intro', 'Videos: intro', 'textarea' ),
				array( 'videos_follow', 'Videos: follow text', 'text' ),
				array( 'videos_follow_btn', 'Videos: follow button', 'text', 'Leave empty to hide the follow row.' ),
				array( 'videos_follow_url', 'Videos: follow link', 'url' ),
				array( 'person_show', 'Show the featured person card', 'check' ),
				array( 'person_img', 'Featured person: photo', 'image' ),
				array( 'person_tag', 'Featured person: tag', 'text' ),
				array( 'person_name', 'Featured person: name', 'text' ),
				array( 'person_text', 'Featured person: text', 'textarea' ),
				array( 'interview_yt', 'Interview: YouTube link or ID', 'text' ),
				array( 'interview_caption', 'Interview: caption on the video', 'text' ),
				array( 'interview_title', 'Interview: pop-up title', 'text' ),
				array( 'interview_text', 'Interview: pop-up text', 'textarea', 'Leave an empty line between paragraphs.' ),
			),
		),
		'tg_contact'   => array(
			'Contact section & form',
			array(
				array( 'contact_tag', 'Tag', 'text' ),
				array( 'contact_title', 'Title', 'html', $html_help ),
				array( 'contact_text', 'Text', 'textarea' ),
				array( 'map_query', 'Map: address to show', 'text', 'Leave empty to hide the map.' ),
				array( 'form_title', 'Form title', 'text' ),
				array( 'form_text', 'Form text', 'textarea' ),
				array( 'form_topics', 'Form: topics', 'textarea', $lines_help . ' Keep "Quote request" for the Get a quote button.' ),
				array( 'form_success', 'Form: thank-you message', 'textarea' ),
				array( 'form_shortcode', 'Use another form plugin instead (shortcode)', 'text', 'Example: [contact-form-7 id="123"]. Leave empty to use the built-in form.' ),
			),
		),
		'tg_footer'    => array(
			'Footer & floating button',
			array(
				array( 'footer_go', 'Text under the logo', 'textarea' ),
				array( 'newsletter_label', 'Newsletter label', 'text', 'Leave empty to hide the newsletter box. Sign-ups are listed in Appearance → Tanzania Setup.' ),
				array( 'newsletter_note', 'Newsletter note', 'text' ),
				array( 'copyright', 'Copyright line', 'text', '{year} becomes the current year.' ),
				array( 'fab_show', 'Show the floating "Need help?" button', 'check' ),
				array( 'fab_label', 'Floating button text', 'text' ),
				array( 'fab_link', 'Floating button link', 'text', 'Empty = WhatsApp chat.' ),
			),
		),
	);
}

function tg_sanitize_check( $v ) {
	return empty( $v ) ? 0 : 1;
}
function tg_sanitize_media( $v ) {
	if ( is_numeric( $v ) ) {
		return absint( $v );
	}
	return esc_url_raw( $v );
}
function tg_sanitize_html( $v ) {
	return tg_kses( $v );
}

add_action( 'customize_register', 'tg_customize_register' );
function tg_customize_register( $wp_customize ) {
	$defaults = tg_defaults();

	$wp_customize->add_panel(
		'tg_panel',
		array(
			'title'       => 'Tanzania Theme',
			'description' => 'Texts, pictures and switches for every section. Lists (services, albums, videos, slides, timeline) are in the dashboard under Tanzania Site.',
			'priority'    => 25,
		)
	);

	$prio = 1;
	foreach ( tg_customizer_fields() as $section_id => $section ) {
		$wp_customize->add_section( $section_id, array( 'title' => $section[0], 'panel' => 'tg_panel', 'priority' => $prio++ ) );
		foreach ( $section[1] as $f ) {
			list( $key, $label, $type ) = $f;
			$desc    = isset( $f[3] ) ? $f[3] : '';
			$id      = 'tg_' . $key;
			$default = isset( $defaults[ $key ] ) ? $defaults[ $key ] : '';
			$sanitize = array(
				'text'     => 'sanitize_text_field',
				'textarea' => 'tg_sanitize_html',
				'html'     => 'tg_sanitize_html',
				'image'    => 'tg_sanitize_media',
				'check'    => 'tg_sanitize_check',
				'url'      => 'esc_url_raw',
				'number'   => 'absint',
			);
			if ( 'image' === $type && $default && ! is_numeric( $default ) ) {
				$default = tg_asset( $default );
			}
			if ( 'text' === $type && $default !== wp_strip_all_tags( $default ) ) {
				$sanitize['text'] = 'tg_sanitize_html';
			}
			$wp_customize->add_setting(
				$id,
				array(
					'default'           => $default,
					'sanitize_callback' => $sanitize[ $type ],
				)
			);
			$args = array(
				'label'       => $label,
				'description' => $desc,
				'section'     => $section_id,
			);
			if ( 'image' === $type ) {
				$args['mime_type'] = 'image';
				$wp_customize->add_control( new WP_Customize_Media_Control( $wp_customize, $id, $args ) );
				continue;
			}
			$args['type'] = array(
				'text'     => 'text',
				'textarea' => 'textarea',
				'html'     => 'textarea',
				'check'    => 'checkbox',
				'url'      => 'url',
				'number'   => 'number',
			)[ $type ];
			$wp_customize->add_control( $id, $args );
		}
	}
}
