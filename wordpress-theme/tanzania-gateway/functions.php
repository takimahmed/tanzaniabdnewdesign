<?php
/**
 * Tanzania Gateway theme.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

define( 'TG_VERSION', '1.0.0' );

require get_template_directory() . '/inc/defaults.php';
require get_template_directory() . '/inc/helpers.php';
require get_template_directory() . '/inc/post-types.php';
require get_template_directory() . '/inc/customizer.php';
require get_template_directory() . '/inc/sections.php';
require get_template_directory() . '/inc/forms.php';
require get_template_directory() . '/inc/menus.php';
require get_template_directory() . '/inc/setup-page.php';

/* --------------------------------------------------------------------------
 * Theme support
 * ----------------------------------------------------------------------- */
add_action( 'after_setup_theme', 'tg_setup' );
function tg_setup() {
	load_theme_textdomain( 'tanzania-gateway', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 160, 'width' => 160, 'flex-width' => true, 'flex-height' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_editor_style( array( 'assets/css/editor.css', str_replace( ',', '%2C', 'https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&family=Hind+Siliguri:wght@300;400;500;600&display=swap' ) ) );
	add_post_type_support( 'page', 'excerpt' );

	register_nav_menus(
		array(
			'primary'         => 'Main menu (top bar)',
			'footer_links'    => 'Footer: Useful Links',
			'footer_services' => 'Footer: Our Services',
			'footer_bottom'   => 'Footer: bottom line',
		)
	);
	add_image_size( 'tg-thumb', 600, 600, true );
}

/** Content width for embeds. */
add_action(
	'after_setup_theme',
	function () {
		$GLOBALS['content_width'] = 760;
	},
	0
);

/** Pretty links for services after the theme is switched on. */
add_action(
	'after_switch_theme',
	function () {
		tg_register_types();
		flush_rewrite_rules();
	}
);

/* --------------------------------------------------------------------------
 * Styles & scripts
 * ----------------------------------------------------------------------- */
add_action( 'wp_enqueue_scripts', 'tg_assets' );
function tg_assets() {
	$uri = get_template_directory_uri();
	wp_enqueue_style( 'tg-fonts', 'https://fonts.googleapis.com/css2?family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap', array(), null );
	wp_enqueue_style( 'tg-style', $uri . '/assets/css/style.css', array(), TG_VERSION );
	wp_enqueue_style( 'tg-wp', $uri . '/assets/css/wp.css', array( 'tg-style' ), TG_VERSION );

	if ( tg_mod( 'show_lang' ) ) {
		wp_enqueue_script( 'tg-i18n', $uri . '/assets/js/i18n.js', array(), TG_VERSION, array( 'strategy' => 'defer', 'in_footer' => false ) );
	}
	wp_enqueue_script( 'tg-main', $uri . '/assets/js/main.js', array(), TG_VERSION, array( 'strategy' => 'defer', 'in_footer' => false ) );
	wp_localize_script(
		'tg-main',
		'TG',
		array(
			'albums' => tg_album_data(),
			'limit'  => max( 1, (int) tg_mod( 'gallery_limit' ) ),
		)
	);
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}

add_action(
	'wp_head',
	function () {
		// Same as the HTML version: mark JS as on and restore the saved language before paint.
		echo "<script>document.documentElement.classList.replace('no-js','js');try{var l=localStorage.getItem('site-lang');if(l==='bn'||l==='zh')document.documentElement.lang=l}catch(e){}</script>\n";
		echo '<meta name="theme-color" content="#0b6e3a">' . "\n";
		if ( ! has_site_icon() ) {
			echo '<link rel="icon" type="image/png" href="' . esc_url( tg_asset( 'favicon.png' ) ) . '">' . "\n";
		}
		if ( is_front_page() && ! defined( 'WPSEO_VERSION' ) && ! defined( 'RANK_MATH_VERSION' ) ) {
			$desc = get_bloginfo( 'description' );
			if ( $desc ) {
				echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
			}
			echo '<meta property="og:title" content="' . esc_attr( get_bloginfo( 'name' ) ) . '">' . "\n";
			echo '<meta property="og:image" content="' . esc_url( tg_asset( 'og-image.jpg' ) ) . '">' . "\n";
			echo '<meta property="og:type" content="website">' . "\n";
		}
	},
	1
);

add_filter(
	'language_attributes',
	function ( $out ) {
		return is_admin() ? $out : $out . ' class="no-js"';
	}
);

/** Body classes used by the stylesheet. */
add_filter(
	'body_class',
	function ( $classes ) {
		if ( ! is_front_page() ) {
			$classes[] = 'tg-inner';
		}
		return $classes;
	}
);

/**
 * Album data for the gallery script: [{title, desc, lang, photos:[{sm, lg, alt}]}].
 * Uses the Photo Albums list, or the built-in albums while that list is empty.
 */
function tg_album_data() {
	$out    = array();
	$albums = tg_items( 'tg_album' );
	if ( $albums ) {
		foreach ( $albums as $a ) {
			$photos = array();
			foreach ( array_filter( array_map( 'absint', explode( ',', (string) get_post_meta( $a->ID, '_tg_photos', true ) ) ) ) as $id ) {
				$sm = wp_get_attachment_image_url( $id, 'tg-thumb' );
				$lg = wp_get_attachment_image_url( $id, 'large' );
				if ( ! $sm ) {
					continue;
				}
				$photos[] = array(
					'sm'  => $sm,
					'lg'  => $lg ? $lg : $sm,
					'alt' => (string) get_post_meta( $id, '_wp_attachment_image_alt', true ),
				);
			}
			if ( ! $photos ) {
				continue;
			}
			$desc  = (string) get_post_meta( $a->ID, '_tg_desc', true );
			$out[] = array(
				'title'  => tg_title( $a ),
				'desc'   => $desc,
				'lang'   => tg_lang_attr( $desc ) ? 'bn' : '',
				'photos' => $photos,
			);
		}
		if ( $out ) {
			return $out;
		}
	}
	foreach ( tg_default_albums() as $a ) {
		$photos = array();
		foreach ( $a['photos'] as $p ) {
			$photos[] = array(
				'sm'  => tg_asset( 'gallery/' . $p . '-sm.jpg' ),
				'lg'  => tg_asset( 'gallery/' . $p . '.jpg' ),
				'alt' => '',
			);
		}
		$out[] = array(
			'title'  => $a['title'],
			'desc'   => $a['desc'],
			'lang'   => tg_lang_attr( $a['desc'] ) ? 'bn' : '',
			'photos' => $photos,
		);
	}
	return $out;
}

/** Excerpt length for news/search cards. */
add_filter(
	'excerpt_length',
	function () {
		return 26;
	}
);
add_filter(
	'excerpt_more',
	function () {
		return '…';
	}
);

/** Widgets: a sidebar for blog pages and one extra footer area. */
add_action(
	'widgets_init',
	function () {
		register_sidebar(
			array(
				'name'          => 'Blog sidebar',
				'id'            => 'blog',
				'description'   => 'Shown next to blog posts and archives.',
				'before_widget' => '<section id="%1$s" class="widget %2$s">',
				'after_widget'  => '</section>',
				'before_title'  => '<h3 class="widget-title">',
				'after_title'   => '</h3>',
			)
		);
	}
);
