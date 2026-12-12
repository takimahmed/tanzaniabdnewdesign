<?php
/**
 * Blog, archives and search results.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
get_header();
get_template_part( 'template-parts/top-stage', null, array( 'hero' => 'page' ) );
?>
<section class="section page-first">
	<div class="wrap">
		<?php if ( have_posts() ) : ?>
		<div class="post-grid">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/post-card' );
			endwhile;
			?>
		</div>
		<div class="post-pagination">
			<?php
			the_posts_pagination(
				array(
					'mid_size'  => 1,
					'prev_text' => '←',
					'next_text' => '→',
				)
			);
			?>
		</div>
		<?php else : ?>
		<div class="entry-narrow empty-state">
			<p><?php esc_html_e( 'Nothing found. Try another search:', 'tanzania-gateway' ); ?></p>
			<?php get_search_form(); ?>
		</div>
		<?php endif; ?>
	</div>
</section>
<?php
get_footer();
