<?php
/**
 * Home page: top area + the sections chosen in Customize → Tanzania Theme → Home page sections.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

get_header();
get_template_part( 'template-parts/top-stage', null, array( 'hero' => 'home' ) );

foreach ( tg_home_sections() as $tg_name ) {
	if ( 'content' === $tg_name ) {
		if ( 'page' === get_option( 'show_on_front' ) ) {
			while ( have_posts() ) {
				the_post();
				if ( '' !== trim( get_the_content() ) ) {
					echo '<div class="page-flow">';
					the_content();
					echo '</div>';
				}
			}
		}
		continue;
	}
	tg_section( $tg_name );
}

get_footer();
