<?php
/**
 * Single post (and any other single item).
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
get_header();
get_template_part( 'template-parts/top-stage', null, array( 'hero' => 'page' ) );

while ( have_posts() ) :
	the_post();
	?>
	<article <?php post_class( 'section single-entry' ); ?>>
		<div class="wrap entry-narrow">
			<?php if ( has_post_thumbnail() ) : ?>
			<figure class="entry-cover"><?php the_post_thumbnail( 'large' ); ?></figure>
			<?php endif; ?>
			<div class="entry-content">
				<?php the_content(); ?>
				<?php wp_link_pages(); ?>
			</div>
			<?php if ( 'post' === get_post_type() ) : ?>
			<footer class="entry-meta">
				<?php the_category( ', ' ); ?> <?php the_tags( ' · ', ', ' ); ?>
			</footer>
			<nav class="post-nav">
				<?php previous_post_link( '<span class="prev">%link</span>', '← %title' ); ?>
				<?php next_post_link( '<span class="next">%link</span>', '%title →' ); ?>
			</nav>
			<?php endif; ?>
			<?php
			if ( comments_open() || get_comments_number() ) {
				comments_template();
			}
			?>
		</div>
	</article>
	<?php
endwhile;

get_footer();
