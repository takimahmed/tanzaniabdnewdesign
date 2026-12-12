<?php
/**
 * Statement + photo mosaic.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="section statement-wrap<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="about">
	<div class="wrap">
		<p class="statement reveal"<?php tg_i18n_attr( 'statement', 'statement' ); ?><?php echo tg_lang_attr( tg_mod( 'statement' ) ); // phpcs:ignore ?>><?php tg_e( 'statement' ); ?></p>

		<div class="mosaic reveal">
			<figure class="m-card m-tall">
				<?php if ( tg_img( 'mosaic_1' ) ) : ?><img src="<?php echo esc_url( tg_img( 'mosaic_1' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'mosaic_1_alt' ) ); ?>" loading="lazy" width="800" height="600"><?php endif; ?>
				<?php if ( tg_mod( 'stat_1_num' ) ) : ?><figcaption class="stat-badge"><b><?php echo esc_html( tg_mod( 'stat_1_num' ) ); ?></b><span><?php echo esc_html( tg_mod( 'stat_1_text' ) ); ?></span></figcaption><?php endif; ?>
			</figure>
			<div class="m-col">
				<?php if ( tg_mod( 'mosaic_note' ) ) : ?>
				<p class="m-note"><?php if ( tg_img( 'mosaic_note_img' ) ) : ?><img src="<?php echo esc_url( tg_img( 'mosaic_note_img' ) ); ?>" alt="" width="40" height="40"><?php endif; ?><span><?php echo esc_html( tg_mod( 'mosaic_note' ) ); ?></span></p>
				<?php endif; ?>
				<figure class="m-card">
					<?php if ( tg_img( 'mosaic_2' ) ) : ?><img src="<?php echo esc_url( tg_img( 'mosaic_2' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'mosaic_2_alt' ) ); ?>" loading="lazy" width="1600" height="1068"><?php endif; ?>
				</figure>
			</div>
			<div class="m-col">
				<figure class="m-card m-short">
					<?php if ( tg_img( 'mosaic_3' ) ) : ?><img src="<?php echo esc_url( tg_img( 'mosaic_3' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'mosaic_3_alt' ) ); ?>" loading="lazy" width="800" height="600"><?php endif; ?>
				</figure>
				<?php if ( tg_mod( 'stat_2_num' ) ) : ?><p class="m-stat"><b><?php echo esc_html( tg_mod( 'stat_2_num' ) ); ?></b><span><?php echo esc_html( tg_mod( 'stat_2_text' ) ); ?></span></p><?php endif; ?>
			</div>
		</div>
	</div>
</section>
