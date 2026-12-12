<?php
/**
 * Menus: the stylesheet expects .is-current on the active link, and the footer
 * turns items that have sub-items into the small open/close lists.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

/** Active link gets .is-current + aria-current (main menu only). */
add_filter(
	'nav_menu_link_attributes',
	function ( $atts, $item, $args ) {
		if ( isset( $args->theme_location ) && 'primary' === $args->theme_location ) {
			$classes = (array) $item->classes;
			if ( in_array( 'current-menu-item', $classes, true ) || in_array( 'current_page_item', $classes, true ) ) {
				$atts['class']        = trim( ( $atts['class'] ?? '' ) . ' is-current' );
				$atts['aria-current'] = 'page';
			}
		}
		if ( ! empty( $item->url ) && false !== strpos( $item->url, 'topic=quote' ) ) {
			$atts['data-topic'] = 'quote';
		}
		return $atts;
	},
	10,
	3
);

/** Main menu, or the theme pages while no menu is assigned. */
function tg_primary_menu() {
	if ( has_nav_menu( 'primary' ) ) {
		wp_nav_menu(
			array(
				'theme_location' => 'primary',
				'container'      => false,
				'items_wrap'     => '<ul>%3$s</ul>',
				'depth'          => 2,
			)
		);
		return;
	}
	echo '<ul>';
	$cur = get_queried_object_id();
	printf( '<li><a href="%s"%s>Home</a></li>', esc_url( home_url( '/' ) ), is_front_page() ? ' class="is-current" aria-current="page"' : '' );
	foreach ( array( 'about' => 'About', 'services' => 'Services', 'gallery' => 'Gallery', 'videos' => 'Videos', 'contact' => 'Contact' ) as $slug => $label ) {
		$p = get_page_by_path( $slug );
		if ( ! $p ) {
			continue;
		}
		printf( '<li><a href="%s"%s>%s</a></li>', esc_url( get_permalink( $p ) ), $cur === $p->ID ? ' class="is-current" aria-current="page"' : '', esc_html( $label ) );
	}
	echo '</ul>';
}

/**
 * Footer menus: plain list; an item with sub-items becomes <details> (like "Consultancy").
 */
class TG_Footer_Walker extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '<ul>';
	}
	public function end_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '</ul>';
	}
	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$has_kids = in_array( 'menu-item-has-children', (array) $item->classes, true );
		$title    = apply_filters( 'the_title', $item->title, $item->ID );
		$output  .= '<li>';
		if ( $has_kids && 0 === $depth ) {
			$output .= '<details class="f-acc"><summary>' . esc_html( $title ) . ' ' . str_replace( '<svg ', '<svg class="chev" ', tg_icon( 'chevron', '2' ) ) . '</summary>';
			return;
		}
		$attrs = '';
		if ( $item->target ) {
			$attrs .= ' target="' . esc_attr( $item->target ) . '" rel="noopener"';
		}
		if ( false !== strpos( (string) $item->url, 'topic=quote' ) ) {
			$attrs .= ' data-topic="quote"';
		}
		$output .= '<a href="' . esc_url( $item->url ) . '"' . $attrs . '>' . esc_html( $title ) . '</a>';
	}
	public function end_el( &$output, $item, $depth = 0, $args = null ) {
		$has_kids = in_array( 'menu-item-has-children', (array) $item->classes, true );
		$output  .= ( $has_kids && 0 === $depth ? '</details>' : '' ) . '</li>';
	}
}

/** Prints a footer menu or the built-in links. */
function tg_footer_menu( $location ) {
	if ( has_nav_menu( $location ) ) {
		wp_nav_menu(
			array(
				'theme_location' => $location,
				'container'      => false,
				'items_wrap'     => '<ul>%3$s</ul>',
				'depth'          => 2,
				'walker'         => new TG_Footer_Walker(),
			)
		);
		return;
	}
	$svc = tg_page_url( 'services' );
	if ( 'footer_links' === $location ) {
		echo '<ul>';
		foreach ( array(
			array( tg_page_url( 'about' ), 'About' ),
			array( tg_page_url( 'about' ) . '#journey', 'Our Journey' ),
			array( $svc, 'Services' ),
			array( tg_page_url( 'gallery' ), 'Gallery' ),
			array( tg_page_url( 'videos' ), 'Videos' ),
		) as $l ) {
			echo '<li><a href="' . esc_url( $l[0] ) . '">' . esc_html( $l[1] ) . '</a></li>';
		}
		echo '<li><a href="' . esc_url( tg_link( tg_mod( 'quote_link' ) ) ) . '" data-topic="quote">' . esc_html( tg_mod( 'quote_label' ) ? tg_mod( 'quote_label' ) : 'Get a quote' ) . '</a></li>';
		echo '</ul>';
		return;
	}
	// footer_services: main services, then consultancy as an open/close list.
	echo '<ul>';
	foreach ( tg_service_cards( 'main' ) as $c ) {
		echo '<li><a href="' . esc_url( $c[4] ? $c[4] : $svc ) . '">' . esc_html( $c[0] ) . '</a></li>';
	}
	$consult = tg_service_cards( 'consultancy' );
	if ( $consult ) {
		echo '<li><details class="f-acc"><summary>Consultancy ' . str_replace( '<svg ', '<svg class="chev" ', tg_icon( 'chevron', '2' ) ) . '</summary><ul>'; // phpcs:ignore
		foreach ( $consult as $c ) {
			echo '<li><a href="' . esc_url( $c[4] ? $c[4] : $svc ) . '">' . esc_html( $c[0] ) . '</a></li>';
		}
		echo '</ul></details></li>';
	}
	echo '</ul>';
}
