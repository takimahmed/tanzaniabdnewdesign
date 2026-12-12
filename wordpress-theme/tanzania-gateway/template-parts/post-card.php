<?php
/**
 * Post card for the blog, archives and search.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?>
<article <?php post_class( 'post-card' ); ?>>
	<a class="post-card-img" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
		<?php
		if ( has_post_thumbnail() ) {
			the_post_thumbnail( 'tg-thumb', array( 'loading' => 'lazy' ) );
		} else {
			echo '<img src="' . esc_url( tg_asset( 'city/pexels-droneafrica-15434536.jpg' ) ) . '" alt="" loading="lazy">';
		}
		?>
	</a>
	<div class="post-card-body">
		<?php if ( 'post' === get_post_type() ) : ?><span class="post-card-date"><?php echo esc_html( get_the_date() ); ?></span><?php endif; ?>
		<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
		<p><?php echo esc_html( wp_strip_all_tags( get_the_excerpt() ) ); ?></p>
	</div>
</article>
