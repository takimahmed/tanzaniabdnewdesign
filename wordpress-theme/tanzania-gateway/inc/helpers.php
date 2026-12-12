<?php
/**
 * Small helpers used by every template.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

/** URL of a file inside the theme's assets/img folder. */
function tg_asset( $path ) {
	return get_template_directory_uri() . '/assets/img/' . ltrim( $path, '/' );
}

/**
 * Customizer value with the theme default as fallback.
 * Defaults are kept in tg_defaults() so the importer and the Customizer use the same text.
 */
function tg_mod( $key ) {
	$d = tg_defaults();
	return get_theme_mod( 'tg_' . $key, isset( $d[ $key ] ) ? $d[ $key ] : '' );
}

/** True when the customizer value is still the theme default (used to keep the built-in translations). */
function tg_is_default( $key ) {
	$d = tg_defaults();
	if ( ! isset( $d[ $key ] ) ) {
		return false;
	}
	$norm = function ( $v ) {
		return preg_replace( '/\s+/', ' ', trim( html_entity_decode( str_replace( array( '<br />', '<br/>' ), '<br>', (string) $v ), ENT_QUOTES, 'UTF-8' ) ) );
	};
	return $norm( tg_mod( $key ) ) === $norm( $d[ $key ] );
}

/** Prints data-i18n="…" only while the text is unchanged, so an edited heading is never overwritten by an old translation. */
function tg_i18n_attr( $key, $i18n ) {
	if ( tg_is_default( $key ) ) {
		echo ' data-i18n="' . esc_attr( $i18n ) . '"';
	}
}

/** Allowed inline HTML for headings and short texts (highlight span, line break, emphasis). */
function tg_kses( $html ) {
	return wp_kses(
		$html,
		array(
			'span'   => array( 'class' => true, 'lang' => true, 'aria-hidden' => true ),
			'br'     => array(),
			'em'     => array(),
			'strong' => array(),
			'b'      => array(),
			'i'      => array( 'aria-hidden' => true ),
			'a'      => array( 'href' => true, 'target' => true, 'rel' => true ),
		)
	);
}

/** Echo text that may contain the inline HTML above. */
function tg_e( $key ) {
	echo tg_kses( tg_mod( $key ) ); // phpcs:ignore WordPress.Security.EscapeOutput
}

/** Adds lang="bn" when the text is mainly Bangla, for the right font. */
function tg_lang_attr( $text ) {
	return preg_match( '/[\x{0980}-\x{09FF}]/u', (string) $text ) ? ' lang="bn"' : '';
}

/** Image URL from a Customizer image setting (attachment URL or a theme asset path). */
function tg_img( $key ) {
	$v = tg_mod( $key );
	if ( is_numeric( $v ) ) {
		$u = wp_get_attachment_image_url( (int) $v, 'full' );
		return $u ? $u : '';
	}
	if ( '' === $v ) {
		return '';
	}
	return preg_match( '#^(https?:)?//#', $v ) ? $v : tg_asset( $v );
}

/** Link to one of the theme pages by slug, falling back to /slug/. */
function tg_page_url( $slug ) {
	$p = get_page_by_path( $slug );
	return $p ? get_permalink( $p ) : home_url( '/' . $slug . '/' );
}

/** Internal link fields may hold a page slug ("contact"), a path or a full URL. */
function tg_link( $v ) {
	$v = trim( (string) $v );
	if ( '' === $v ) {
		return '';
	}
	if ( preg_match( '#^(https?:|mailto:|tel:|\#|/)#', $v ) ) {
		return '/' === $v[0] && '/' !== substr( $v, 1, 1 ) ? home_url( $v ) : $v;
	}
	if ( false !== strpos( $v, '?' ) ) {
		list( $slug, $q ) = explode( '?', $v, 2 );
		return add_query_arg( wp_parse_args( $q ), tg_page_url( $slug ) );
	}
	return tg_page_url( $v );
}

/** tel: link from a phone number as typed (01713-202221 → +8801713202221). */
function tg_tel( $phone = null ) {
	$phone = null === $phone ? tg_mod( 'phone' ) : $phone;
	$digits = preg_replace( '/[^0-9+]/', '', $phone );
	if ( '' === $digits ) {
		return '';
	}
	if ( '+' !== $digits[0] ) {
		// Local number: put the dialling prefix in front (Bangladesh: 88 + 01713202221 → +8801713202221).
		$digits = '+' . preg_replace( '/\D/', '', tg_mod( 'country_code' ) ) . $digits;
	}
	return 'tel:' . $digits;
}

/** wa.me link for the WhatsApp number. */
function tg_whatsapp_url() {
	$n = preg_replace( '/\D/', '', tg_mod( 'whatsapp' ) );
	return $n ? 'https://wa.me/' . $n : '';
}

/** Inline SVG icon library. */
function tg_icon( $name, $sw = '1.8' ) {
	$stroke = array(
		'passport'   => '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
		'globe'      => '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z"/>',
		'mountain'   => '<path d="M2 20l7-11 4 6 3-4 6 9z"/><circle cx="17" cy="6" r="2"/>',
		'chart'      => '<path d="M4 20h16M7 20v-7M12 20V8M17 20v-5"/>',
		'chart-up'   => '<path d="M4 20h16M7 20v-7M12 20V8M17 20v-5"/><path d="M5 9l5-4 4 3 5-4"/>',
		'graduation' => '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
		'building'   => '<path d="M3 20h18M5 20V10l7-5 7 5v10"/><path d="M9 20v-6h6v6"/>',
		'screen'     => '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M8 10l2 2 4-4"/>',
		'shield'     => '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
		'people'     => '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5"/>',
		'card'       => '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
		'plane'      => '<path d="M10.5 13.5L3 11l1.5-1.5 8 1 4-4.5c1-1 2.8-1.5 3.5-.8.7.7.2 2.5-.8 3.5l-4.5 4 1 8L14 22l-2.5-7.5"/>',
		'briefcase'  => '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
		'heart'      => '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
		'phone'      => '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
		'mail'       => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
		'pin'        => '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
		'arrow'      => '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'check'      => '<path d="M5 12l5 5 9-10"/>',
		'search'     => '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
		'bell'       => '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>',
		'chevron'    => '<path d="M6 9l6 6 6-6"/>',
		'prev'       => '<path d="M15 5l-7 7 7 7"/>',
		'next'       => '<path d="M9 5l7 7-7 7"/>',
		'close'      => '<path d="M6 6l12 12M18 6L6 18"/>',
	);
	$fill = array(
		'facebook'  => '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z"/>',
		'whatsapp'  => '<path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/>',
		'youtube'   => '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>',
		'linkedin'  => '<path d="M6.5 8.5h-3V20h3zM5 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.5 13.3c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.8 1.4V8.5h-3V20h3v-6c0-1.5.7-2.6 2-2.6s1.9 1 1.9 2.6v6h3.1z"/>',
		'instagram' => '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM21 7.4c-.1-1.6-.4-3-1.6-4.1S16.9 1.8 15.3 1.7C13.7 1.6 10.3 1.6 8.7 1.7 7.1 1.8 5.7 2.1 4.6 3.3S3.1 5.8 3 7.4c-.1 1.6-.1 5.6 0 7.2.1 1.6.4 3 1.6 4.1s2.5 1.5 4.1 1.6c1.6.1 5 .1 6.6 0 1.6-.1 3-.4 4.1-1.6s1.5-2.5 1.6-4.1c.1-1.6.1-5.6 0-7.2zm-2 9a2.7 2.7 0 0 1-1.5 1.5c-1.1.4-3.6.3-4.8.3s-3.7.1-4.8-.3A2.7 2.7 0 0 1 6.4 16.4c-.4-1.1-.3-3.6-.3-4.8s-.1-3.7.3-4.8A2.7 2.7 0 0 1 7.9 5.3c1.1-.4 3.6-.3 4.8-.3s3.7-.1 4.8.3A2.7 2.7 0 0 1 19 6.8c.4 1.1.3 3.6.3 4.8s.1 3.7-.3 4.8z"/>',
		'x'         => '<path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>',
		'play'      => '<path d="M5 3v10l8-5z"/>',
	);
	if ( isset( $fill[ $name ] ) ) {
		$vb = 'play' === $name ? '0 0 16 16' : '0 0 24 24';
		return '<svg viewBox="' . $vb . '" fill="currentColor" aria-hidden="true">' . $fill[ $name ] . '</svg>';
	}
	if ( ! isset( $stroke[ $name ] ) ) {
		$name = 'check';
	}
	return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' . esc_attr( $sw ) . '" aria-hidden="true">' . $stroke[ $name ] . '</svg>';
}

/** Icon choices offered in the admin. */
function tg_icon_choices() {
	return array(
		'passport'   => 'Passport / visa',
		'globe'      => 'Globe',
		'mountain'   => 'Mountain / tour',
		'chart'      => 'Bar chart',
		'chart-up'   => 'Growth chart',
		'graduation' => 'Education',
		'building'   => 'Building / engineering',
		'screen'     => 'Screen / digital',
		'shield'     => 'Shield',
		'people'     => 'People',
		'card'       => 'Card / finance',
		'plane'      => 'Plane',
		'briefcase'  => 'Briefcase',
		'heart'      => 'Heart',
		'phone'      => 'Phone',
		'mail'       => 'Mail',
		'pin'        => 'Map pin',
	);
}

/** Social links, in display order. Empty ones are skipped. */
function tg_socials() {
	$email = tg_mod( 'email' );
	$list  = array(
		array( 's-fb', tg_mod( 'social_facebook' ), 'Facebook', 'facebook', true ),
		array( 's-wa', tg_whatsapp_url(), 'WhatsApp', 'whatsapp', true ),
		array( 's-yt', tg_mod( 'social_youtube' ), 'YouTube', 'youtube', true ),
		array( 's-in', tg_mod( 'social_linkedin' ), 'LinkedIn', 'linkedin', true ),
		array( 's-ig', tg_mod( 'social_instagram' ), 'Instagram', 'instagram', true ),
		array( 's-x', tg_mod( 'social_x' ), 'X', 'x', true ),
		array( 's-mail', $email ? 'mailto:' . $email : '', 'Email', 'mail', false ),
		array( 's-tel', tg_tel(), 'Phone', 'phone', false ),
	);
	return array_filter(
		$list,
		function ( $s ) {
			return '' !== $s[1];
		}
	);
}

/** Prints the round social icons. */
function tg_social_icons( $extra_class = '' ) {
	echo '<div class="socials' . ( $extra_class ? ' ' . esc_attr( $extra_class ) : '' ) . '" aria-label="Social media">';
	foreach ( tg_socials() as $s ) {
		$ext = $s[4] ? ' target="_blank" rel="noopener"' : '';
		printf( '<a class="%1$s" href="%2$s"%3$s aria-label="%4$s">%5$s</a>', esc_attr( $s[0] ), esc_url( $s[1], array( 'http', 'https', 'mailto', 'tel' ) ), $ext, esc_attr( $s[2] ), tg_icon( $s[3] ) ); // phpcs:ignore
	}
	echo '</div>';
}

/** Pill-shaped link with the arrow circle. */
function tg_pill_arrow( $url, $label, $class = 'pill-white', $attrs = '' ) {
	printf(
		'<a class="pill %1$s pill-arrow" href="%2$s"%3$s>%4$s <span class="arrow">%5$s</span></a>',
		esc_attr( $class ),
		esc_url( $url ),
		$attrs, // phpcs:ignore
		esc_html( $label ),
		tg_icon( 'arrow', '2' ) // phpcs:ignore
	);
}

/**
 * Posts of one of the theme's content types, ordered by "Order".
 * Returns an empty array when there are none, so sections fall back to the built-in content.
 */
function tg_items( $type, $args = array() ) {
	return get_posts(
		array_merge(
			array(
				'post_type'        => $type,
				'posts_per_page'   => -1,
				'orderby'          => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
				'post_status'      => 'publish',
				'suppress_filters' => false,
			),
			$args
		)
	);
}

/** YouTube id from an id or any YouTube URL. */
function tg_yt_id( $v ) {
	$v = trim( (string) $v );
	if ( preg_match( '~(?:youtu\.be/|v=|embed/|shorts/)([A-Za-z0-9_-]{11})~', $v, $m ) ) {
		return $m[1];
	}
	return preg_match( '~^[A-Za-z0-9_-]{11}$~', $v ) ? $v : '';
}

/**
 * Video pop-ups: sections register a video here and the footer prints one <template> per video.
 * $body is HTML (already escaped/filtered).
 */
function tg_register_modal( $id, $yt, $title, $body ) {
	global $tg_modals;
	if ( ! is_array( $tg_modals ) ) {
		$tg_modals = array();
	}
	$tg_modals[ $id ] = array( $yt, $title, $body );
	return $id;
}

/** Section heading block (h2 with a highlighted span + intro line). */
function tg_sec_title( $title_key, $intro_key, $i18n = '', $extra = '' ) {
	echo '<div class="sec-title' . ( $extra ? ' ' . esc_attr( $extra ) : '' ) . ' reveal">';
	echo '<h2';
	if ( $i18n ) {
		tg_i18n_attr( $title_key, $i18n );
	}
	echo '>';
	tg_e( $title_key );
	echo '</h2>';
	$intro = tg_mod( $intro_key );
	if ( '' !== $intro ) {
		echo '<p' . tg_lang_attr( $intro ) . '>' . tg_kses( $intro ) . '</p>'; // phpcs:ignore
	}
	echo '</div>';
}

/** Splits a "one per line" textarea into trimmed non-empty lines. */
function tg_lines( $text ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) $text ) ), 'strlen' ) );
}

/**
 * Plain title of a list item, without WordPress's curly-quote formatting,
 * so the built-in English / বাংলা / 中文 translations still recognise it.
 */
function tg_title( $post ) {
	$post = get_post( $post );
	return $post ? wp_specialchars_decode( wp_strip_all_tags( $post->post_title ), ENT_QUOTES ) : '';
}
