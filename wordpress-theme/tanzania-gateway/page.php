<?php
/**
 * Pages: green page header, then the page content.
 * Put sections on a page with the "Tanzania sections" block patterns or [tg_section name="…"].
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
get_header();
$tg_hide = get_post_meta( get_queried_object_id(), '_tg_hide_hero', true );
get_template_part( 'template-parts/top-stage', null, array( 'hero' => $tg_hide ? 'none' : 'page' ) );

while ( have_posts() ) :
	the_post();
	?>
	<div class="page-flow<?php echo tg_starts_with_section( get_the_content() ) ? ' starts-with-section' : ''; ?>">
		<?php the_content(); ?>
		<?php wp_link_pages(); ?>
	</div>
	<?php
	if ( comments_open() || get_comments_number() ) {
		echo '<div class="wrap entry-narrow">';
		comments_template();
		echo '</div>';
	}
endwhile;

get_footer();
