<?php
/**
 * Home hero with the phone mock-up.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="hero">
	<div class="hero-shape" aria-hidden="true"></div>
	<div class="wrap hero-grid">
		<div class="hero-copy">
			<?php if ( tg_mod( 'hero_note' ) ) : ?><p class="hero-note"><?php tg_e( 'hero_note' ); ?></p><?php endif; ?>
			<h1<?php tg_i18n_attr( 'hero_title', 'hero-title' ); ?>><?php tg_e( 'hero_title' ); ?></h1>
			<?php if ( tg_mod( 'hero_lead' ) ) : ?><p class="hero-lead"<?php echo tg_lang_attr( tg_mod( 'hero_lead' ) ); // phpcs:ignore ?>><?php tg_e( 'hero_lead' ); ?></p><?php endif; ?>
			<div class="hero-actions">
				<?php
				if ( tg_mod( 'hero_btn1_label' ) ) {
					tg_pill_arrow( tg_link( tg_mod( 'hero_btn1_link' ) ), tg_mod( 'hero_btn1_label' ) );
				}
				if ( tg_mod( 'hero_btn2_label' ) ) :
					?>
				<a class="hero-link" href="<?php echo esc_url( tg_link( tg_mod( 'hero_btn2_link' ) ) ); ?>"><?php echo esc_html( tg_mod( 'hero_btn2_label' ) ); ?> <?php echo tg_icon( 'arrow', '2' ); // phpcs:ignore ?></a>
				<?php endif; ?>
			</div>
		</div>

		<?php if ( tg_mod( 'show_phones' ) ) : ?>
		<div class="hero-phones" aria-hidden="true">
			<div class="phone phone-a">
				<div class="phone-head">
					<div class="ph-row">
						<img class="ph-avatar" src="<?php echo esc_url( tg_img( 'envoy_logo' ) ? tg_img( 'envoy_logo' ) : tg_asset( 'coat-of-arms.png' ) ); ?>" alt="" width="40" height="40">
						<span class="ph-icons"><?php echo tg_icon( 'search' ) . tg_icon( 'bell' ); // phpcs:ignore ?></span>
					</div>
					<span class="ph-hello"><?php echo esc_html( tg_mod( 'ph_hello' ) ); ?></span>
					<span class="ph-name"><?php echo esc_html( tg_mod( 'ph_name' ) ); ?></span>
				</div>
				<div class="ph-card ph-flag">
					<img src="<?php echo esc_url( tg_img( 'flag_right' ) ? tg_img( 'flag_right' ) : tg_asset( 'tanzania-flag.gif' ) ); ?>" alt="" width="54" height="36">
					<div><b><?php echo esc_html( tg_mod( 'ph_card_title' ) ); ?></b><span><?php echo esc_html( tg_mod( 'ph_card_text' ) ); ?></span></div>
					<i class="ph-ok"><?php echo tg_icon( 'check', '3' ); // phpcs:ignore ?></i>
				</div>
				<div class="ph-card">
					<div class="ph-tabs"><span class="on"><?php echo esc_html( tg_mod( 'ph_tab1' ) ); ?></span><span><?php echo esc_html( tg_mod( 'ph_tab2' ) ); ?></span></div>
					<div class="ph-tiles">
						<?php
						foreach ( tg_lines( tg_mod( 'ph_tiles' ) ) as $line ) {
							$p = array_map( 'trim', explode( '|', $line, 2 ) );
							if ( count( $p ) < 2 ) {
								$p = array( 'check', $p[0] );
							}
							echo '<span><i>' . tg_icon( $p[0], '1.6' ) . '</i>' . esc_html( $p[1] ) . '</span>'; // phpcs:ignore
						}
						?>
					</div>
				</div>
			</div>

			<?php $dests = tg_lines( tg_mod( 'ph_dests' ) ); ?>
			<?php if ( $dests ) : ?>
			<div class="dest-card">
				<div class="dest-head"><b><?php echo esc_html( tg_mod( 'ph_dest_title' ) ); ?></b><span><?php echo esc_html( tg_mod( 'ph_dest_sub' ) ); ?></span></div>
				<ul class="pb-list">
					<?php
					foreach ( $dests as $line ) {
						$p   = array_pad( array_map( 'trim', explode( '|', $line ) ), 4, '' );
						$img = $p[3] ? ( preg_match( '#^(https?:)?//#', $p[3] ) ? $p[3] : tg_asset( $p[3] ) ) : '';
						echo '<li>';
						if ( $img ) {
							echo '<img src="' . esc_url( $img ) . '" alt="" width="40" height="40">';
						}
						echo '<span><b>' . esc_html( $p[0] ) . '</b><small>' . esc_html( $p[1] ) . '</small></span>';
						if ( $p[2] ) {
							echo '<em>' . esc_html( $p[2] ) . '</em>';
						}
						echo '</li>';
					}
					?>
				</ul>
			</div>
			<?php endif; ?>

			<div class="chip chip-a">
				<i class="ph-ok"><?php echo tg_icon( 'check', '3' ); // phpcs:ignore ?></i>
				<span><b><?php echo esc_html( tg_mod( 'chip_a_title' ) ); ?></b><small><?php echo esc_html( tg_mod( 'chip_a_text' ) ); ?></small></span>
			</div>
			<div class="chip chip-b">
				<i class="chip-ic"><?php echo tg_icon( 'phone' ); // phpcs:ignore ?></i>
				<span><b><?php echo esc_html( tg_mod( 'chip_b_title' ) ); ?></b><small><?php echo esc_html( tg_mod( 'chip_b_text' ) ); ?></small></span>
			</div>
		</div>
		<?php endif; ?>
	</div>
</section>
