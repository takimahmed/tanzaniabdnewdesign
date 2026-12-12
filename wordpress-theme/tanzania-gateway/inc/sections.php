<?php
/**
 * Sections: one template part per section (template-parts/sections/NAME.php).
 * Used by the home page, by the [tg_section] shortcode and by the block patterns.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

/** Prints one section. $args['first'] = true hides its heading (used right under a page header). */
function tg_section( $name, $args = array() ) {
	$name = sanitize_key( $name );
	if ( 'content' === $name ) {
		return;
	}
	if ( ! file_exists( get_template_directory() . '/template-parts/sections/' . $name . '.php' ) ) {
		return;
	}
	get_template_part( 'template-parts/sections/' . $name, null, $args );
}

/** Home page sections in the order set in the Customizer. */
function tg_home_sections() {
	$list = array_filter( array_map( 'trim', explode( ',', strtolower( (string) tg_mod( 'home_sections' ) ) ) ) );
	return array_values( array_intersect( $list, array_keys( tg_section_names() ) ) );
}

/** Class for the first section on an inner page. */
function tg_first_class( $args ) {
	return ! empty( $args['first'] ) ? ' page-first' : '';
}

/**
 * [tg_section name="services"] — any section on any page or post.
 * [tg_section name="gallery" first="yes"] — hides the section heading (when the page title already says it).
 */
add_shortcode(
	'tg_section',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'name' => '', 'first' => '' ), $atts, 'tg_section' );
		ob_start();
		tg_section( $atts['name'], array( 'first' => in_array( strtolower( $atts['first'] ), array( 'yes', '1', 'true' ), true ) ) );
		return ob_get_clean();
	}
);

/** Section shortcodes must not get <p> tags around them. */
add_filter(
	'the_content',
	function ( $html ) {
		return preg_replace( '#<p>\s*(<section[\s\S]*?</section>)\s*</p>#', '$1', $html );
	},
	20
);

/** Block patterns: "Tanzania sections" in the block inserter. */
add_action(
	'init',
	function () {
		if ( ! function_exists( 'register_block_pattern_category' ) ) {
			return;
		}
		register_block_pattern_category( 'tanzania', array( 'label' => 'Tanzania sections' ) );
		foreach ( tg_section_names() as $key => $label ) {
			if ( 'content' === $key ) {
				continue;
			}
			register_block_pattern(
				'tanzania-gateway/' . $key,
				array(
					'title'       => $label,
					'description' => 'The ' . $label . ' section. Edit its text in Appearance → Customize → Tanzania Theme.',
					'categories'  => array( 'tanzania' ),
					'content'     => '<!-- wp:shortcode -->[tg_section name="' . $key . '"]<!-- /wp:shortcode -->',
				)
			);
		}
	}
);

/** The services strip items: services with a strip label (or the built-in ones). */
function tg_strip_items() {
	$out = array();
	$all = tg_items( 'tg_service' );
	if ( $all ) {
		foreach ( $all as $s ) {
			$label = get_post_meta( $s->ID, '_tg_strip', true );
			if ( '' === $label ) {
				continue;
			}
			$link  = get_post_meta( $s->ID, '_tg_link', true );
			$out[] = array( $label, get_post_meta( $s->ID, '_tg_icon', true ), $link ? tg_link( $link ) : tg_page_url( 'services' ) );
		}
		return $out;
	}
	foreach ( tg_default_services() as $s ) {
		if ( $s[4] ) {
			$out[] = array( $s[4], $s[2], tg_page_url( 'services' ) );
		}
	}
	return $out;
}

/** Service cards of one group: array of [title, text(html), icon, image url, link]. */
function tg_service_cards( $group ) {
	$out = array();
	$all = tg_items( 'tg_service' );
	if ( $all ) {
		foreach ( $all as $s ) {
			$g = get_post_meta( $s->ID, '_tg_group', true );
			if ( ( $g ? $g : 'main' ) !== $group ) {
				continue;
			}
			$link  = get_post_meta( $s->ID, '_tg_link', true );
			$out[] = array(
				tg_title( $s ),
				tg_lang_attr( $s->post_content ) ? str_replace( '<p>', '<p lang="bn">', wpautop( do_shortcode( $s->post_content ) ) ) : wpautop( do_shortcode( $s->post_content ) ),
				get_post_meta( $s->ID, '_tg_icon', true ),
				get_the_post_thumbnail_url( $s, 'tg-thumb' ),
				$link ? tg_link( $link ) : '',
			);
		}
		return $out;
	}
	foreach ( tg_default_services() as $s ) {
		if ( $s[3] === $group ) {
			$out[] = array( $s[0], '<p' . tg_lang_attr( $s[1] ) . '>' . esc_html( $s[1] ) . '</p>', $s[2], '', '' );
		}
	}
	return $out;
}

/** Paragraphs from a textarea (blank line = new paragraph). */
function tg_paragraphs( $text ) {
	$out = '';
	foreach ( preg_split( '/\n\s*\n/', trim( (string) $text ) ) as $p ) {
		if ( '' !== trim( $p ) ) {
			$out .= '<p>' . nl2br( tg_kses( trim( $p ) ) ) . '</p>';
		}
	}
	return $out;
}

/** True when a page's content begins with a section shortcode (then the page needs no extra top space). */
function tg_starts_with_section( $content ) {
	$c = ltrim( preg_replace( '/<!--[\s\S]*?-->/', '', (string) $content ) );
	$c = ltrim( preg_replace( '#^<p>\s*#', '', $c ) );
	return 0 === strpos( $c, '[tg_section' );
}
