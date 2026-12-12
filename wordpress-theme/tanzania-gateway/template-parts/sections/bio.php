<?php
/**
 * Biography with archive photo and timeline.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$steps = array();
foreach ( tg_items( 'tg_milestone' ) as $m ) {
	$steps[] = array( tg_title( $m ), wp_strip_all_tags( $m->post_content ) );
}
if ( ! $steps ) {
	$steps = tg_default_milestones();
}
$link = tg_mod( 'bio_photo_link' );
?>
<section class="section bio-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>">
	<div class="wrap bio-grid">
		<div class="bio-head reveal">
			<?php if ( tg_mod( 'bio_tag' ) ) : ?><span class="tag"><?php echo esc_html( tg_mod( 'bio_tag' ) ); ?></span><?php endif; ?>
			<h2<?php echo tg_lang_attr( tg_mod( 'bio_name' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'bio_name' ) ); ?></h2>
			<?php if ( tg_mod( 'bio_sub' ) ) : ?><p class="bio-sub"<?php echo tg_lang_attr( tg_mod( 'bio_sub' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'bio_sub' ) ); ?></p><?php endif; ?>
			<?php if ( tg_img( 'bio_photo' ) ) : ?>
			<figure class="un-card">
				<?php if ( $link ) : ?><a class="un-flag" href="<?php echo esc_url( $link ); ?>" target="_blank" rel="noopener"><?php else : ?><span class="un-flag"><?php endif; ?>
					<img src="<?php echo esc_url( tg_img( 'bio_photo' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'bio_caption' ) ); ?>" width="546" height="600" loading="lazy">
				<?php echo $link ? '</a>' : '</span>'; ?>
				<figcaption>
					<?php if ( tg_mod( 'bio_kicker' ) ) : ?><span class="un-kicker"><?php echo esc_html( tg_mod( 'bio_kicker' ) ); ?></span><?php endif; ?>
					<?php if ( tg_mod( 'bio_caption' ) ) : ?><b><?php echo esc_html( tg_mod( 'bio_caption' ) ); ?></b><?php endif; ?>
					<?php if ( tg_mod( 'bio_caption_small' ) ) : ?><small><?php echo esc_html( tg_mod( 'bio_caption_small' ) ); ?></small><?php endif; ?>
				</figcaption>
			</figure>
			<?php endif; ?>
		</div>
		<div class="bio-body reveal">
			<div class="bio-text"<?php echo tg_lang_attr( tg_mod( 'bio_text' ) ); // phpcs:ignore ?>><?php echo tg_paragraphs( tg_mod( 'bio_text' ) ); // phpcs:ignore ?></div>
			<?php if ( $steps ) : ?>
			<ol class="timeline">
				<?php foreach ( $steps as $s ) : ?>
				<li><b><?php echo esc_html( $s[0] ); ?></b><span><?php echo esc_html( $s[1] ); ?></span></li>
				<?php endforeach; ?>
			</ol>
			<?php endif; ?>
		</div>
	</div>
</section>
